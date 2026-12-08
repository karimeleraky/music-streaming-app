import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { validateConfirmPassword, validateEmail, validatePassword, validateRequired } from '@/utils/validators';
const EMPTY_ERRORS = { name: '', email: '', password: '', confirmation: '' };
export default function useSignUpViewModel() {
  const signUp = useAuthStore((state) => state.signUp);
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmation: '' });
  const [errors, setErrors] = useState(EMPTY_ERRORS); const [busy, setBusy] = useState(false);
  function change(field, value) { setValues((s) => ({ ...s, [field]: value })); setErrors((s) => ({ ...s, [field]: '' })); }
  async function submit() {
    const next = { name: validateRequired(values.name, 'Name'), email: validateEmail(values.email), password: validatePassword(values.password), confirmation: validateConfirmPassword(values.password, values.confirmation) };
    setErrors(next); if (Object.values(next).some(Boolean)) return;
    setBusy(true);
    try { const result = await signUp(values); if (!result.session) setErrors((s) => ({ ...s, confirmation: 'Account created. Check your email to confirm, then sign in.' })); }
    catch (error) { setErrors((s) => ({ ...s, email: error.message || 'Unable to create account. Please try again.' })); }
    finally { setBusy(false); }
  }
  return { values, errors, busy, change, submit };
}
