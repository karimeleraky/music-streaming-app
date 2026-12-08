import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { validateEmail, validateRequired } from '@/utils/validators';
export default function useSignInViewModel() {
  const signIn = useAuthStore((state) => state.signIn);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  function changeEmail(value) { setEmail(value); setErrors((s) => ({ ...s, email: '' })); }
  function changePassword(value) { setPassword(value); setErrors((s) => ({ ...s, password: '' })); }
  async function submit() {
    const next = { email: validateEmail(email), password: validateRequired(password, 'Password') };
    setErrors(next); if (Object.values(next).some(Boolean)) return;
    setBusy(true);
    try { await signIn({ email, password }); } catch (error) { setErrors((s) => ({ ...s, password: error.message || 'Unable to sign in. Please try again.' })); } finally { setBusy(false); }
  }
  return { email, password, errors, busy, changeEmail, changePassword, submit };
}
