import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const loadingSteps = [
  { text: 'Initializing System...', icon: 'fa-cog' },
  { text: 'Loading Vessel Data...', icon: 'fa-ship' },
  { text: 'Synchronizing Operations...', icon: 'fa-sync-alt' },
  { text: 'Preparing Dashboard...', icon: 'fa-tachometer-alt' },
]

export function LoadingTransition() {
  const navigate = useNavigate()
  const { getDashboardPath } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const stepDuration = 600
    const totalDuration = loadingSteps.length * stepDuration + 800

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) return prev + 1
        return prev
      })
    }, stepDuration)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) return Math.min(prev + 1.5, 100)
        return prev
      })
    }, totalDuration / 67)

    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        navigate(getDashboardPath(), { replace: true })
      }, 500)
    }, totalDuration)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
      clearTimeout(timer)
    }
  }, [navigate, getDashboardPath])

  return (
    <div
      className={`fixed inset-0 bg-navy-950 z-[9999] flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Dockyard Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(52, 211, 153, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, 0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-sea-500/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-[300px] h-[300px] bg-ocean-500/5 rounded-full blur-[80px] animate-pulse" />

        {/* Floating Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-sea-400/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center max-w-lg w-full px-8">
        {/* Ship Blueprint Animation */}
        <div className="relative mb-10">
          <div className="w-32 h-32 relative">
            {/* Radar Sweep */}
            <div className="absolute inset-0 rounded-full border-2 border-sea-500/20">
              <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-sea-400 rounded-full" />
              <div
                className="absolute top-1/2 left-1/2 w-1 h-[50%] bg-gradient-to-t from-transparent to-sea-400/40 origin-bottom"
                style={{
                  animation: 'radar-sweep 2s linear infinite',
                }}
              />
            </div>

            {/* Vessel Wireframe */}
            <div className="absolute inset-4 border-2 border-sea-400/30 rounded-lg">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <i className="fa-solid fa-ship text-4xl text-sea-400/40" />
              </div>
              <div className="absolute inset-0 border border-sea-400/10 rounded-lg animate-pulse" />
              {/* Wireframe lines */}
              <div className="absolute top-1/4 left-0 right-0 h-px bg-sea-400/20" />
              <div className="absolute top-2/4 left-0 right-0 h-px bg-sea-400/20" />
              <div className="absolute top-3/4 left-0 right-0 h-px bg-sea-400/20" />
              <div className="absolute left-1/4 top-0 bottom-0 w-px bg-sea-400/20" />
              <div className="absolute left-2/4 top-0 bottom-0 w-px bg-sea-400/20" />
              <div className="absolute left-3/4 top-0 bottom-0 w-px bg-sea-400/20" />
            </div>

            {/* Outer ring glow */}
            <div className="absolute -inset-4 rounded-full border border-sea-500/10 animate-ping-slow" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight mb-1">
          BHIPDO Shipyard Digital Hub
        </h1>
        <p className="text-sea-400 text-xs font-semibold tracking-[3px] uppercase mb-10">
          Maritime Engineering Platform
        </p>

        {/* Loading Steps */}
        <div className="w-full space-y-4 mb-8">
          {loadingSteps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 transition-all duration-500 ${
                index === currentStep
                  ? 'opacity-100 translate-x-0'
                  : index < currentStep
                  ? 'opacity-50 translate-x-0'
                  : 'opacity-20 translate-x-4'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                  index === currentStep
                    ? 'bg-sea-500/20 border-sea-400/40 text-sea-400'
                    : index < currentStep
                    ? 'bg-sea-500/10 border-sea-400/20 text-sea-400/60'
                    : 'bg-navy-800 border-navy-700 text-slate-600'
                }`}
              >
                {index < currentStep ? (
                  <i className="fa-solid fa-check text-xs" />
                ) : (
                  <i className={`fa-solid ${step.icon} text-xs ${index === currentStep ? 'animate-spin' : ''}`} />
                )}
              </div>
              <span
                className={`text-sm font-medium transition-colors duration-300 ${
                  index === currentStep
                    ? 'text-slate-100'
                    : index < currentStep
                    ? 'text-slate-500'
                    : 'text-slate-600'
                }`}
              >
                {step.text}
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Loading System</span>
            <span className="text-sea-400 font-semibold tabular-nums">{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar bg-navy-800">
            <div
              className="progress-bar-fill bg-gradient-to-r from-sea-500 via-sea-400 to-ocean-400"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes radar-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { transform: translateY(-20px) scale(1.5); opacity: 0.6; }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .animate-ping-slow {
          animation: ping-slow 2s ease-out infinite;
        }
      `}</style>
    </div>
  )
}