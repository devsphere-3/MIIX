import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { LoginCredentials } from '../types/auth'

export function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error } = useAuth()
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: '',
    rememberMe: false,
  })
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const user = await login(credentials)
    if (user) {
      navigate('/loading-transition', { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-sea-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-ocean-500/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-800/30 rounded-full blur-[150px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(52, 211, 153, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radar Scan Animation */}
        <div className="absolute top-1/3 right-1/4 w-64 h-64">
          <div className="w-full h-full rounded-full border border-sea-500/10 animate-ping-slow" />
          <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-sea-400 rounded-full" />
        </div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="backdrop-blur-xl bg-navy-800/70 border border-navy-700/50 rounded-3xl p-8 shadow-2xl shadow-black/50">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-sea-500/20 rounded-2xl flex items-center justify-center border border-sea-500/30 mb-4">
              <i className="fa-solid fa-ship text-sea-400 text-3xl" />
            </div>
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">BhipDo</h1>
            <p className="text-sea-400 text-xs font-semibold tracking-[3px] uppercase mt-1">
              Shipyard Digital Hub
            </p>
            <p className="text-slate-500 text-sm mt-4 text-center">
              Welcome back. Sign in to access your dashboard.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 fade-in">
              <i className="fa-solid fa-circle-exclamation text-red-400 text-sm" />
              <span className="text-red-400 text-sm">{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                Username or Email
              </label>
              <div className="relative">
                <i className="fa-regular fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input
                  id="username"
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  placeholder="Enter your username"
                  required
                  autoFocus
                  autoComplete="username"
                  className="w-full bg-navy-900/50 border border-navy-700 rounded-xl py-3.5 pl-11 pr-4 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/20 transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-navy-900/50 border border-navy-700 rounded-xl py-3.5 pl-11 pr-12 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sea-400/50 focus:ring-1 focus:ring-sea-400/20 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-400 transition-colors"
                  tabIndex={-1}
                >
                  <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={credentials.rememberMe}
                  onChange={(e) => setCredentials({ ...credentials, rememberMe: e.target.checked })}
                  className="w-4 h-4 rounded border-navy-600 bg-navy-900 text-sea-400 focus:ring-sea-400/30 focus:ring-offset-0 cursor-pointer accent-sea-400"
                />
                <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setCredentials({ username: 'admin', password: 'bhipdo2026', rememberMe: false })
                }}
                className="text-xs text-sea-400 hover:text-sea-300 transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/40 hover:border-sea-500/60 rounded-xl text-sea-400 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch text-sm animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-arrow-right-to-bracket text-sm group-hover:translate-x-0.5 transition-transform" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Quick Login Info */}
          <div className="mt-6 pt-6 border-t border-navy-700">
            <p className="text-[10px] text-slate-600 uppercase tracking-wider text-center mb-3">Demo Credentials</p>
            <div className="grid grid-cols-3 gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => setCredentials({ username: 'admin', password: 'bhipdo2026', rememberMe: false })}
                className="p-2 bg-navy-900/50 border border-navy-700 rounded-lg hover:border-sea-400/30 transition-all text-center"
              >
                <span className="text-sea-400 font-medium block">Admin</span>
                <span className="text-slate-600">admin</span>
              </button>
              <button
                type="button"
                onClick={() => setCredentials({ username: 'manager', password: 'bhipdo2026', rememberMe: false })}
                className="p-2 bg-navy-900/50 border border-navy-700 rounded-lg hover:border-sea-400/30 transition-all text-center"
              >
                <span className="text-ocean-400 font-medium block">Office</span>
                <span className="text-slate-600">manager</span>
              </button>
              <button
                type="button"
                onClick={() => setCredentials({ username: 'crew', password: 'bhipdo2026', rememberMe: false })}
                className="p-2 bg-navy-900/50 border border-navy-700 rounded-lg hover:border-sea-400/30 transition-all text-center"
              >
                <span className="text-amber-400 font-medium block">Crew</span>
                <span className="text-slate-600">crew</span>
              </button>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navigate('/') }}
            className="text-xs text-slate-600 hover:text-sea-400 transition-colors inline-flex items-center gap-2"
          >
            <i className="fa-solid fa-arrow-left text-[10px]" />
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}