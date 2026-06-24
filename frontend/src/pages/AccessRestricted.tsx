import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function AccessRestricted() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(239, 68, 68, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 68, 68, 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-md mx-4">
        <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center border border-red-500/30 mx-auto mb-6">
          <i className="fa-solid fa-shield-halved text-red-400 text-4xl" />
        </div>

        <h1 className="text-3xl font-bold text-slate-100 mb-3">Access Restricted</h1>
        <p className="text-slate-400 text-sm mb-2 leading-relaxed">
          You don't have permission to access this page.
        </p>
        {user && (
          <p className="text-slate-500 text-xs mb-8">
            Your current role: <span className="text-amber-400 font-medium uppercase">{user.role}</span>
          </p>
        )}
        {!user && (
          <p className="text-slate-500 text-xs mb-8">
            Please sign in with an account that has the required permissions.
          </p>
        )}

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/', { replace: true })}
            className="px-6 py-3 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-xl text-slate-300 text-sm font-medium transition-all inline-flex items-center gap-2"
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            Back to Home
          </button>
          {user ? (
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/login', { replace: true })
              }}
              className="px-6 py-3 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-sm font-medium transition-all inline-flex items-center gap-2"
            >
              <i className="fa-solid fa-right-from-bracket text-xs" />
              Switch Account
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login', { replace: true })}
              className="px-6 py-3 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/30 rounded-xl text-sea-400 text-sm font-medium transition-all inline-flex items-center gap-2"
            >
              <i className="fa-solid fa-sign-in-alt text-xs" />
              Sign In
            </button>
          )}
        </div>

        {/* Decorative */}
        <div className="mt-10 pt-8 border-t border-navy-800">
          <p className="text-[10px] text-slate-600 uppercase tracking-wider">
            If you believe this is an error, please contact your system administrator
          </p>
        </div>
      </div>
    </div>
  )
}