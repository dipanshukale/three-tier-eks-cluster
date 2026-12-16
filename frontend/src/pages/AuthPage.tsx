import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    const form = new FormData(event.currentTarget)
    const payload = mode === 'register'
      ? { name: String(form.get('name')), email: String(form.get('email')), password: String(form.get('password')) }
      : { email: String(form.get('email')), password: String(form.get('password')) }
    if (mode === 'register' && String(form.get('password')) !== String(form.get('confirmPassword'))) {
      setLoading(false)
      setMessage('Passwords do not match.')
      return
    }
    try {
      const baseUrl = import.meta.env.VITE_API_URL ?? '/api/v1'
      const response = await fetch(`${baseUrl}/auth/${mode === 'register' ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.error?.message ?? 'Unable to continue.')
      localStorage.setItem('dairyflow_token', body.data.accessToken)
      navigate('/portal')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to continue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <div className="auth-art-copy">
          <p className="eyebrow">DairyFlow</p>
          <h1>{mode === 'login' ? 'Your dairy, in view.' : 'Join the connected journey.'}</h1>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">{mode === 'login' ? 'Welcome back' : 'Create account'}</p>
          <h2>{mode === 'login' ? 'Sign in' : 'Register'}</h2>
          {mode === 'register' && <label>Full name<input name="name" required placeholder="Your name" /></label>}
          <label>Email address<input name="email" type="email" required placeholder="name@company.com" /></label>
          <label>Password
            <div className="password-input">
              <input name="password" type={showPassword ? 'text' : 'password'} required minLength={mode === 'register' ? 12 : 1} placeholder={mode === 'register' ? 'Minimum 12 characters' : 'Your password'} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          {mode === 'register' && <label>Confirm password<input name="confirmPassword" type={showPassword ? 'text' : 'password'} required minLength={12} placeholder="Repeat your password" /></label>}
          {mode === 'login' && <div className="auth-options"><label className="remember-label"><input name="remember" type="checkbox" /> Remember me</label><button type="button" className="forgot-link" onClick={() => setMessage('Contact your administrator to reset a password in this environment.')}>Forgot password?</button></div>}
          {mode === 'register' && <label className="terms-label"><input name="terms" type="checkbox" required /> I agree to the terms and privacy policy</label>}
          {message && <p className="form-message">{message}</p>}
          <button className="button button-dark auth-submit" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={17} />
          </button>
        </form>
      </div>
    </section>
  )
}
