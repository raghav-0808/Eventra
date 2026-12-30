import { ArrowLeft, Image as ImageIcon, Mail, Phone, Save, ShieldCheck, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FormAlert from '../../components/auth/FormAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import { Badge, Button } from '../../components/common/index.js';
import { useAuth } from '../../hooks/useAuth.js';
import { extractApiError } from '../../services/http.js';
import { ROLE_BADGE_TONES, getDashboardPath, getRoleLabel } from '../../utils/roles.js';
import { mapServerFieldErrors, validateProfileForm } from '../../utils/validation.js';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [form, setForm] = useState({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    profileImage: user?.profileImage ?? '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm({
      name: user?.name ?? '',
      phone: user?.phone ?? '',
      profileImage: user?.profileImage ?? '',
    });
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (formError) setFormError('');
    if (successMessage) setSuccessMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const errors = validateProfileForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
        profileImage: form.profileImage.trim(),
      });
      setSuccessMessage('Profile updated successfully.');
    } catch (error) {
      const parsed = extractApiError(error, 'Unable to update your profile.');
      setFieldErrors(mapServerFieldErrors(parsed.details));
      setFormError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  const initials = (user?.name || 'E')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

  return (
    <div className="bg-[#080808] text-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          to={getDashboardPath(user?.role)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A3A3A3] transition hover:text-[#B6FF00]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to {getRoleLabel(user?.role)} Dashboard
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#303030] bg-[#171717]">
          {/* Header banner */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#303030] bg-[#101010] px-6 py-8 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-4">
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="h-16 w-16 rounded-2xl border border-[#303030] object-cover"
                />
              ) : (
                <div className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#B6FF00]/35 bg-[#B6FF00]/10 text-xl font-bold text-[#B6FF00]">
                  {initials}
                </div>
              )}

              <div>
                <h1 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                  {user?.name}
                </h1>
                <p className="mt-0.5 text-sm text-[#A3A3A3]">{user?.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge tone={ROLE_BADGE_TONES[user?.role] ?? 'neutral'} dot>
                    {getRoleLabel(user?.role)}
                  </Badge>
                  <Badge tone={user?.isVerified ? 'lime' : 'neutral'}>
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    {user?.isVerified ? 'Verified' : 'Unverified'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="font-mono text-xs text-[#A3A3A3]">
              <p className="uppercase tracking-[0.08em]">Member since</p>
              <p className="mt-1 text-white">{joinedDate}</p>
            </div>
          </div>

          {/* Edit form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
            <FormAlert tone="error" message={formError} />
            <FormAlert tone="success" message={successMessage} />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                id="name"
                label="Full Name"
                icon={User}
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                error={fieldErrors.name}
                required
                disabled={submitting}
              />

              <FormField
                id="phone"
                label="Phone Number"
                type="tel"
                icon={Phone}
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 9876543210"
                error={fieldErrors.phone}
                disabled={submitting}
              />
            </div>

            <FormField
              id="profileImage"
              label="Profile Image URL"
              type="url"
              icon={ImageIcon}
              value={form.profileImage}
              onChange={handleChange}
              placeholder="https://example.com/avatar.png"
              hint="Must be a public http:// or https:// image URL."
              error={fieldErrors.profileImage}
              disabled={submitting}
            />

            {/* Read-only account email */}
            <div>
              <label
                htmlFor="email-readonly"
                className="mb-1.5 block text-xs font-medium text-[#A3A3A3]"
              >
                Email Address (read-only)
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]/70"
                  aria-hidden="true"
                />
                <input
                  id="email-readonly"
                  type="email"
                  value={user?.email ?? ''}
                  disabled
                  className="h-11 w-full cursor-not-allowed rounded-xl border border-[#303030] bg-[#101010] pr-3.5 pl-10 text-sm text-[#A3A3A3]"
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-[#303030] pt-5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={submitting}
                leftIcon={Save}
              >
                {submitting ? 'Saving changes...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
