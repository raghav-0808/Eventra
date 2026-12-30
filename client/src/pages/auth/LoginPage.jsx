import { ArrowRight, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout.jsx';
import FormAlert from '../../components/auth/FormAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import { Button } from '../../components/common/index.js';
import { useAuth } from '../../hooks/useAuth.js';
import { extractApiError } from '../../services/http.js';
import { getDashboardPath } from '../../utils/roles.js';
import { mapServerFieldErrors, validateLoginForm } from '../../utils/validation.js';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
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

    const errors = validateLoginForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const user = await login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      setSuccessMessage('Signed in successfully. Redirecting...');
      const fromPath = location.state?.from?.pathname;
      const destination = fromPath && fromPath !== '/login' ? fromPath : getDashboardPath(user.role);
      navigate(destination, { replace: true });
    } catch (error) {
      const parsed = extractApiError(error, 'Unable to sign in right now.');
      setFieldErrors(mapServerFieldErrors(parsed.details));
      setFormError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Sign In"
      title="Welcome back"
      subtitle="Enter your Eventra credentials to access your dashboard and passes."
      footer={
        <>
          Don’t have an account?{' '}
          <Link to="/register" className="font-semibold text-[#B6FF00] hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormAlert tone="error" message={formError} />
        <FormAlert tone="success" message={successMessage} />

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
          id="password"
          label="Password"
          type="password"
          icon={Lock}
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={fieldErrors.password}
          required
          disabled={submitting}
        />

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-xs font-medium text-[#00E5FF] transition hover:text-white"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={submitting}
          rightIcon={ArrowRight}
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </AuthLayout>
  );
}
