import { supabase } from '../lib/supabase';

export const PRIMARY_ADMIN_EMAIL = 'admin@4tech.in';

export type AdminUserRole = 'Super Admin' | 'Editor' | 'Viewer';

export interface AdminSessionUser {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
}

export type SignInResult =
  | { ok: true; user: AdminSessionUser }
  | { ok: false; reason: 'invalid' | 'suspended'; message: string };

export async function signInWithSupabase(
  username: string,
  password: string
): Promise<SignInResult> {
  const email = username.trim().toLowerCase();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    const msg = error?.message?.toLowerCase() ?? '';
    if (msg.includes('ban') || msg.includes('suspend')) {
      return {
        ok: false,
        reason: 'suspended',
        message: 'This account is suspended. Contact the Super Admin.',
      };
    }
    return {
      ok: false,
      reason: 'invalid',
      message: 'Invalid admin username or password.',
    };
  }

  const { data: profile, error: profileErr } = await supabase
    .from('managed_users')
    .select('id, name, email, role, status, is_primary')
    .eq('id', data.user.id)
    .maybeSingle();

  if (profileErr || !profile) {
    await supabase.auth.signOut();
    return {
      ok: false,
      reason: 'invalid',
      message: 'Admin profile not found or unauthorized.',
    };
  }

  if (profile.status === 'Suspended' && !profile.is_primary) {
    await supabase.auth.signOut();
    return {
      ok: false,
      reason: 'suspended',
      message: 'This account is suspended. Contact the Super Admin.',
    };
  }

  // Record last_login_at via Edge Function (non-fatal if delayed)
  await supabase.functions.invoke('admin-users', {
    body: { action: 'touch_login' },
  });

  return {
    ok: true,
    user: {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      role: profile.role as AdminUserRole,
    },
  };
}

export async function getActiveAdminSession(): Promise<AdminSessionUser | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) return null;

  const { data: profile } = await supabase
    .from('managed_users')
    .select('id, name, email, role, status, is_primary')
    .eq('id', session.user.id)
    .maybeSingle();

  if (!profile) return null;
  if (profile.status === 'Suspended' && !profile.is_primary) {
    await supabase.auth.signOut();
    return null;
  }

  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    role: profile.role as AdminUserRole,
  };
}

export async function signOutAdmin(): Promise<void> {
  await supabase.auth.signOut();
}
