import { useState } from 'react'
import InputField from './components/InputField'

function App() {
  const [isLogin, setIsLogin] = useState(true)

  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  function clearForm() {
    setFullname('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!isLogin) {
      if (password !== confirmPassword) {
        alert('Passwords do not match!')
        return
      }
      alert(`Registered successfully! Welcome, ${fullname}`)
    } else {
      alert(`Logged in as ${email}`)
    }

    clearForm()
  }

  function toggleMode() {
    setIsLogin(!isLogin)
    clearForm()
  }

  return (
    <div className="page">
      <div className="left-panel">
        <div className="brand">
          <h1>Welcome Back</h1>
          <p>Your campus portal for everything you need.</p>
        </div>
      </div>

      <div className="right-panel">
        <div className="form-container">
          <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
          <p className="subtitle">
            {isLogin ? 'Sign in to continue' : 'Fill in the details below'}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <InputField
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
              />
            )}
            <InputField
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {!isLogin && (
              <InputField
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            )}

            <button type="submit" className="submit-btn">
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          <p className="toggle-text">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <span onClick={toggleMode}>
              {isLogin ? 'Register' : 'Login'}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
