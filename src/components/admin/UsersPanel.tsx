import { useState, useId } from 'react';
import {
  Edit3,
  Loader2,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';
import {
  type ManagedUser,
  type UserRole,
  type UserStatus,
} from '../../data/siteStore';

export interface CreateUserInput {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  password: string;
}

export interface UpdateUserInput {
  id: string;
  name?: string;
  email?: string;
  role?: UserRole;
  status?: UserStatus;
  password?: string;
}

interface UsersPanelProps {
  users: ManagedUser[];
  currentUserId: string;
  canManageUsers: boolean;
  onAddUser: (input: CreateUserInput) => Promise<void>;
  onUpdateUser: (input: UpdateUserInput) => Promise<void>;
  onDeleteUser: (id: string) => Promise<void>;
}

const ROLE_FILTERS: ('All' | UserRole)[] = [
  'All',
  'Super Admin',
  'Editor',
  'Viewer',
];

export function UsersPanel({
  users,
  currentUserId,
  canManageUsers,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
}: UsersPanelProps) {
  const tableCaptionId = useId();
  const searchId = useId();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All');
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [savingForm, setSavingForm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Editor');
  const [status, setStatus] = useState<UserStatus>('Active');
  const [password, setPassword] = useState('');

  const resetForm = () => {
    setName('');
    setEmail('');
    setRole('Editor');
    setStatus('Active');
    setPassword('');
    setFormError(null);
  };

  const startCreate = () => {
    resetForm();
    setEditingId(null);
    setCreating(true);
  };

  const startEdit = (user: ManagedUser) => {
    setCreating(false);
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
    setStatus(user.status);
    setPassword('');
    setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail) {
      setFormError('Name and email are required.');
      return;
    }

    const duplicate = users.some(
      (u) =>
        u.email.trim().toLowerCase() === cleanEmail && u.id !== editingId
    );
    if (duplicate) {
      setFormError('A user with this email already exists.');
      return;
    }

    if (creating && password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }

    if (editingId && password.length > 0 && password.length < 8) {
      setFormError('New password must be at least 8 characters.');
      return;
    }

    setSavingForm(true);
    setFormError(null);
    try {
      if (creating) {
        await onAddUser({
          name: cleanName,
          email: cleanEmail,
          role,
          status,
          password,
        });
        setCreating(false);
        resetForm();
      } else if (editingId) {
        const target = users.find((u) => u.id === editingId);
        await onUpdateUser({
          id: editingId,
          name: cleanName,
          email: target?.isPrimary ? target.email : cleanEmail,
          role: target?.isPrimary ? 'Super Admin' : role,
          status: target?.isPrimary ? 'Active' : status,
          ...(password ? { password } : {}),
        });
        setEditingId(null);
        resetForm();
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save user.');
    } finally {
      setSavingForm(false);
    }
  };

  const handleToggleStatus = async (user: ManagedUser) => {
    setBusyId(user.id);
    setActionError(null);
    try {
      await onUpdateUser({
        id: user.id,
        status: user.status === 'Active' ? 'Suspended' : 'Active',
      });
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Unable to update user status.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setActionError(null);
    try {
      await onDeleteUser(id);
      setDeleteConfirmId(null);
      if (editingId === id) setEditingId(null);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Unable to remove user.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q);
    return matchesRole && matchesQuery;
  });

  const activeCount = users.filter((u) => u.status === 'Active').length;
  const suspendedCount = users.filter((u) => u.status === 'Suspended').length;

  const inputClass =
    'w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1638FF] focus:outline-none dark:border-neutral-700 dark:bg-[#090B10] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#4D6BFF]';

  const labelClass =
    'mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300';

  const editingTarget = users.find((u) => u.id === editingId);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">User Management</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Manage Supabase Auth admin and team accounts ({activeCount} active, {suspendedCount} suspended).
          </p>
        </div>

        {canManageUsers && (
          <button
            type="button"
            onClick={startCreate}
            className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
          >
            <Plus className="h-4 w-4" />
            Add User
          </button>
        )}
      </div>

      {!canManageUsers && (
        <div className="flex items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#EEF2FF] px-4 py-3 font-mono text-xs font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>
            Only Super Admin accounts can create, suspend, or delete users.
          </span>
        </div>
      )}

      {actionError && (
        <div
          role="alert"
          className="rounded-xl border-2 border-red-600 bg-red-50 px-4 py-3 font-mono text-xs font-bold text-red-700 dark:bg-red-950/30 dark:text-red-300"
        >
          {actionError}
        </div>
      )}

      {canManageUsers && (creating || editingId) && (
        <form
          onSubmit={handleSubmit}
          className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-6 dark:border-neutral-700 dark:bg-[#111520]"
        >
          <div className="mb-4 flex items-center justify-between border-b border-neutral-300 pb-3 dark:border-neutral-800">
            <h3 className="font-display text-lg font-bold">
              {creating ? 'Create Team / Admin User' : 'Edit User Account'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditingId(null);
                resetForm();
              }}
              aria-label="Cancel user form"
              className="cursor-pointer rounded-lg border border-neutral-950 p-1.5 dark:border-neutral-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className={labelClass}>Full Name *</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Priya Patel"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Email Username *</span>
              <input
                type="email"
                required
                disabled={Boolean(editingTarget?.isPrimary)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="member@4tech.in"
                className={`${inputClass} disabled:opacity-60`}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Role</span>
              <select
                value={role}
                disabled={Boolean(editingTarget?.isPrimary)}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className={`${inputClass} disabled:opacity-60`}
              >
                <option value="Super Admin">Super Admin (Full Control)</option>
                <option value="Editor">Editor (Content &amp; Enquiries)</option>
                <option value="Viewer">Viewer (Read Only)</option>
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>Account Status</span>
              <select
                value={status}
                disabled={Boolean(editingTarget?.isPrimary)}
                onChange={(e) => setStatus(e.target.value as UserStatus)}
                className={`${inputClass} disabled:opacity-60`}
              >
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className={labelClass}>
                {creating
                  ? 'Password * (min 8 chars)'
                  : 'Reset Password (leave blank to keep current)'}
              </span>
              <input
                type="password"
                required={creating}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={creating ? 'Set login password' : 'Optional new password'}
                className={inputClass}
              />
            </label>
          </div>

          {formError && (
            <div
              role="alert"
              className="mt-4 rounded-lg border-2 border-red-600 bg-red-50 px-3 py-2 font-mono text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={savingForm}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white disabled:opacity-70 dark:border-white/80"
            >
              {savingForm ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {creating ? 'Create User' : 'Save User'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Role Filter */}
      <search className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
          <label htmlFor={searchId} className="sr-only">
            Search users by name or email
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            id={searchId}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name or email..."
            className={`${inputClass} pl-9`}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ROLE_FILTERS.map((filter) => {
            const selected = roleFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setRoleFilter(filter)}
                className={`cursor-pointer rounded-lg border-2 px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all ${
                  selected
                    ? 'shadow-4tech border-neutral-950 bg-[#1638FF] text-white dark:border-white/80'
                    : 'border-neutral-950 bg-white text-neutral-800 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-200'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </search>

      {/* Responsive Users Table */}
      <ScrollReveal>
        <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
          <h3 id={tableCaptionId} className="sr-only">
            Admin and team user accounts
          </h3>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby={tableCaptionId}
            className="table-4tech-wrap"
          >
            <table className="table-4tech text-left text-xs sm:text-sm">
              <caption className="sr-only">
                Managed users table with role, status, last login, and actions
              </caption>
              <thead>
                <tr className="border-b-2 border-neutral-950 bg-[#F7F9FF] font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300">
                  <th className="px-3 py-2.5">User</th>
                  <th className="px-3 py-2.5">Role</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Last Sign-In</th>
                  {canManageUsers && <th className="px-3 py-2.5 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canManageUsers ? 5 : 4}
                      className="px-3 py-6 text-center font-mono text-xs text-neutral-500"
                    >
                      No matching users found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isCurrent = u.id === currentUserId;
                    const isBusy = busyId === u.id;
                    return (
                      <tr
                        key={u.id}
                        className="border-b border-neutral-200 dark:border-neutral-800"
                      >
                        <th scope="row" className="px-3 py-3 text-left font-normal">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display font-bold text-neutral-950 dark:text-white">
                              {u.name}
                            </span>
                            {u.isPrimary && (
                              <span className="rounded bg-[#1638FF] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                                Primary
                              </span>
                            )}
                            {isCurrent && (
                              <span className="rounded border border-neutral-950 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase dark:border-neutral-600">
                                You
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                            {u.email}
                          </div>
                        </th>

                        <td data-label="Role" className="px-3 py-3">
                          <span className="rounded border border-neutral-950 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                            {u.role}
                          </span>
                        </td>

                        <td data-label="Status" className="px-3 py-3">
                          <span
                            className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                              u.status === 'Active'
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                                : 'border-red-600 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>

                        <td
                          data-label="Last Sign-In"
                          className="px-3 py-3 font-mono text-xs text-neutral-600 dark:text-neutral-400"
                        >
                          {u.lastLoginAt
                            ? new Date(u.lastLoginAt).toLocaleString()
                            : 'Never'}
                        </td>

                        {canManageUsers && (
                          <td data-label="Actions" className="px-3 py-3">
                            <div className="flex flex-wrap justify-end gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => startEdit(u)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase disabled:opacity-60 dark:border-neutral-700 dark:bg-[#090B10]"
                              >
                                <Edit3 className="h-3 w-3" />
                                Edit
                              </button>

                              {!u.isPrimary && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void handleToggleStatus(u)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1 font-mono text-[11px] font-bold uppercase disabled:opacity-60 dark:border-neutral-700 dark:bg-[#090B10]"
                                >
                                  {u.status === 'Active' ? (
                                    <>
                                      <UserX className="h-3 w-3" />
                                      Suspend
                                    </>
                                  ) : (
                                    <>
                                      <UserCheck className="h-3 w-3" />
                                      Activate
                                    </>
                                  )}
                                </button>
                              )}

                              {!u.isPrimary &&
                                (deleteConfirmId === u.id ? (
                                  <>
                                    <button
                                      type="button"
                                      disabled={isBusy}
                                      onClick={() => void handleDelete(u.id)}
                                      className="cursor-pointer rounded-lg border-2 border-red-600 bg-red-600 px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-white disabled:opacity-60"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setDeleteConfirmId(null)}
                                      className="cursor-pointer rounded-lg border border-neutral-400 px-2 py-1 font-mono text-[11px] font-bold uppercase"
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => setDeleteConfirmId(u.id)}
                                    aria-label={`Delete user ${u.email}`}
                                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-red-600/70 px-2 py-1 font-mono text-[11px] font-bold uppercase text-red-600 disabled:opacity-60 dark:text-red-400"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                ))}
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
