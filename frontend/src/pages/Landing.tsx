import { useNavigate } from 'react-router-dom'
import { fleet, kpiData } from '../data/dashboard'

const services = [
  { icon: 'fa-ship', title: 'Shipbuilding', desc: 'Full-scale vessel construction from container ships to tankers' },
  { icon: 'fa-wrench', title: 'Ship Repair', desc: 'Comprehensive repair and dry-docking services' },
  { icon: 'fa-cogs', title: 'Conversion', desc: 'Vessel modification and conversion projects' },
  { icon: 'fa-hard-hat', title: 'Heavy Fabrication', desc: 'Offshore and heavy steel fabrication' },
  { icon: 'fa-drafting-compass', title: 'Engineering', desc: 'Naval architecture and marine engineering' },
  { icon: 'fa-clipboard-check', title: 'Consulting', desc: 'Technical consulting and project management' },
]

const stats = [
  { value: kpiData.activeVessels, label: 'Active Vessels' },
  { value: kpiData.activeProjects, label: 'Projects Delivered' },
  { value: '500+', label: 'Skilled Workers' },
  { value: '25+', label: 'Years Experience' },
]

export function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
          <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-sea-500/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-ocean-500/5 rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(52, 211, 153, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 211, 153, 0.3) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
          {/* Animated particles */}
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-sea-400/20 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float-particle ${4 + Math.random() * 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="w-20 h-20 bg-sea-500/20 rounded-3xl flex items-center justify-center border border-sea-500/30 mx-auto mb-8">
            <i className="fa-solid fa-ship text-sea-400 text-4xl" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-100 tracking-tight mb-4">
            BhipDo Shipyard
            <span className="block text-sea-400 mt-2">Digital Hub</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Indonesia's premier maritime engineering and shipbuilding facility.
            Delivering excellence in vessel construction, repair, and marine solutions.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/40 hover:border-sea-500/60 rounded-2xl text-sea-400 font-semibold text-sm transition-all inline-flex items-center gap-3 group"
            >
              Explore Our Services
              <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-2xl text-slate-300 font-medium text-sm transition-all inline-flex items-center gap-3"
            >
              <i className="fa-solid fa-lock text-xs text-slate-500" />
              Sign In
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-sea-400 tabular-nums">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <i className="fa-solid fa-chevron-down text-slate-600 text-xl" />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sea-400 text-xs font-semibold tracking-[3px] uppercase">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mt-3">Our Services</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
              Comprehensive maritime solutions from initial design to final delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-navy-800/50 border border-navy-700/50 rounded-2xl p-6 hover:bg-navy-800 hover:border-navy-600 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-sea-500/10 rounded-xl flex items-center justify-center border border-sea-500/20 mb-4 group-hover:bg-sea-500/20 transition-colors">
                  <i className={`fa-solid ${service.icon} text-sea-400 text-lg`} />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vessel Gallery Preview */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sea-400 text-xs font-semibold tracking-[3px] uppercase">Our Fleet</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mt-3">Active Projects</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
              Currently under construction at our shipyard
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fleet.map((ship) => (
              <div
                key={ship.name}
                className="bg-navy-800/50 border border-navy-700/50 rounded-2xl p-6 hover:bg-navy-800 hover:border-navy-600 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">{ship.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{ship.vesselType}</p>
                  </div>
                  <div className="px-3 py-1.5 bg-sea-500/10 border border-sea-500/30 rounded-lg">
                    <span className="text-[10px] font-semibold text-sea-400">{ship.status}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-semibold text-sea-400">{ship.progress}%</span>
                  <div className="flex-1 h-1.5 bg-navy-900 rounded-full overflow-hidden">
                    <div className="h-full bg-sea-400 rounded-full transition-all" style={{ width: `${ship.progress}%` }} />
                  </div>
                </div>
                <div className="mt-3 text-[10px] text-slate-600">
                  {ship.construction.shipyard} · {ship.construction.currentStage}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => navigate('/fleet-info')}
              className="px-6 py-3 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-xl text-slate-300 text-sm font-medium transition-all inline-flex items-center gap-2"
            >
              View All Projects
              <i className="fa-solid fa-arrow-right text-xs" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-br from-navy-800/80 to-navy-900/80 border border-navy-700/50 rounded-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto">
              Contact our team to discuss your maritime engineering needs. From concept to completion, we deliver excellence.
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-sea-500/20 hover:bg-sea-500/30 border border-sea-500/40 hover:border-sea-500/60 rounded-2xl text-sea-400 font-semibold text-sm transition-all inline-flex items-center gap-3"
            >
              <i className="fa-solid fa-envelope text-xs" />
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sea-500/20 rounded-lg flex items-center justify-center border border-sea-500/30">
              <i className="fa-solid fa-ship text-sea-400 text-sm" />
            </div>
            <div>
              <span className="font-bold text-base text-slate-100">BhipDo</span>
              <span className="text-sea-400 text-[8px] font-semibold tracking-[2px] block -mt-0.5 uppercase">
                Shipyard Digital Hub
              </span>
            </div>
          </div>
          <p className="text-[10px] text-slate-600">
            &copy; {new Date().getFullYear()} BhipDo Shipyard. All rights reserved.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.2; }
          50% { transform: translateY(-30px) scale(1.5); opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}