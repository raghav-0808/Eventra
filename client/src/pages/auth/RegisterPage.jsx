import { ArrowRight, Lock, Mail, Phone, Ticket, User, Users } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout.jsx';
import FormAlert from '../../components/auth/FormAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import { Button } from '../../components/common/index.js';
import { useAuth } from '../../hooks/useAuth.js';
import { extractApiError } from '../../services/http.js';
import { getDashboardPath } from '../../utils/roles.js';
import { mapServerFieldErrors, validateRegisterForm } from '../../utils/validation.js';

const ROLE_OPTIONS = [
  {
    value: 'attendee',
    title: 'Attendee',
    description: 'Discover events and book passes',
    icon: Ticket,
  },
  {
    value: 'organizer',
    title: 'Organizer',
    description: 'Publish and manage events',
    icon: Users,
  },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialRole = searchParams.get('role') === 'organizer' ? 'organizer' : 'attendee';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: initialRole,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (formError) setFormError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const errors = validateRegisterForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const user = await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        phone: form.phone.trim(),
        role: form.role,
      });

      setSuccessMessage('Account created successfully. Redirecting...');
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (error) {
      const parsed = extractApiError(error, 'Unable to create your account right now.');
      setFieldErrors(mapServerFieldErrors(parsed.details));
      setFormError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Create Account"
      title="Join Eventra"
      subtitle="Register as an attendee or organizer. Scanner and admin accounts are provisioned by administrators."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#B6FF00] hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormAlert tone="error" message={formError} />
        <FormAlert tone="success" message={successMessage} />

        {/* Public role selector (strictly attendee or organizer) */}
        <div>
          <span className="mb-2 block text-xs font-medium text-[#A3A3A3]">
            Account Type <span className="text-[#B6FF00]">*</span>
          </span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ROLE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = form.role === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={submitting}
                  onClick={() => setForm((prev) => ({ ...prev, role: option.value }))}
                  className={[
                    'flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-150',
                    isSelected
                      ? 'border-[#B6FF00] bg-[#B6FF00]/10 shadow-[0_0_20px_-10px_rgba(182,255,0,0.45)]'
                      : 'border-[#303030] bg-[#202020] hover:border-[#A3A3A3]/45',
                  ].join(' ')}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? 'border-[#B6FF00]/40 bg-[#B6FF00] text-[#080808]'
                        : 'border-[#303030] bg-[#171717] text-[#A3A3A3]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{option.title}</span>
                    <span className="mt-0.5 block text-[11px] text-[#A3A3A3]">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {fieldErrors.role && <p className="mt-1.5 text-xs text-[#FF3864]">{fieldErrors.role}</p>}
        </div>

        <FormField
          id="name"
          label="Full Name"
          icon={User}
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name or club name"
          autoComplete="name"
          error={fieldErrors.name}
          required
          disabled={submitting}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="email"
            label="Email Address"
            type="email"
            icon={Mail}
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            error={fieldErrors.email}
            required
            disabled={submitting}
          />

          <FormField
            id="phone"
            label="Phone (optional)"
            type="tel"
            icon={Phone}
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 9876543210"
            autoComplete="tel"
            error={fieldErrors.phone}
            disabled={submitting}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="password"
            label="Password"
            type="password"
            icon={Lock}
            value={form.password}
            onChange={handleChange}
            placeholder="Min. 8 chars"
            hint="Uppercase, lowercase, and a number."
            autoComplete="new-password"
            error={fieldErrors.password}
            required
            disabled={submitting}
          />

          <FormField
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            icon={Lock}
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Repeat password"
            autoComplete="new-password"
            error={fieldErrors.confirmPassword}
            required
            disabled={submitting}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={submitting}
          rightIcon={ArrowRight}
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
    </AuthLayout>
  );
}
