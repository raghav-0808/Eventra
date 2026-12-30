import { ArrowLeft, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout.jsx';
import FormAlert from '../../components/auth/FormAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import { Button } from '../../components/common/index.js';
import { authService } from '../../services/auth.service.js';
import { extractApiError } from '../../services/http.js';
import { validateForgotPasswordForm } from '../../utils/validation.js';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const errors = validateForgotPasswordForm({ email });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await authService.requestPasswordReset(email.trim().toLowerCase());
      setSuccessMessage(
        response?.message || 'If an account matches that email, reset instructions have been sent.'
      );
    } catch (error) {
      const parsed = extractApiError(error, 'Unable to request a password reset right now.');
      if (parsed.status === 404) {
        setFormError(
          'Password reset endpoint (POST /api/v1/auth/forgot-password) is not enabled on the backend yet.'
        );
      } else {
        setFormError(parsed.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="Recovery"
      title="Forgot your password?"
      subtitle="Enter your registered email address to request a password reset link."
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-[#B6FF00] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Sign In
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormAlert tone="error" message={formError} />
        <FormAlert tone="success" message={successMessage} />

        <FormField
          id="email"
          label="Account Email"
          type="email"
          icon={Mail}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldErrors.email) setFieldErrors({});
            if (formError) setFormError('');
          }}
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
          required
          disabled={submitting}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={submitting}
          leftIcon={Send}
        >
          {submitting ? 'Sending request...' : 'Send Reset Link'}
        </Button>
      </form>
    </AuthLayout>
  );
}
