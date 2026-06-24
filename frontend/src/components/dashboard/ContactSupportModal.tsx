interface ContactSupportModalProps {
  onClose: () => void
}

export function ContactSupportModal({ onClose }: ContactSupportModalProps) {
  return (
    <div
      className="fixed inset-0 z-[200] bg-navy-950/80 flex items-center justify-center backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-navy-800 mx-4 max-w-sm w-full p-7 rounded-2xl border border-navy-700">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-sea-400/10 rounded-xl flex items-center justify-center border border-sea-400/30">
            <i className="fa-solid fa-headset text-sea-400 text-lg" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-slate-100">Contact Maritime Support</h3>
          </div>
        </div>
        <p className="text-sm text-slate-400 ml-[52px]">Our shipyard operations team is available 24/7.</p>

        <div className="mt-6 space-y-2">
          <a
            href="mailto:support@bhipdo.com"
            className="flex items-center gap-3 px-5 py-3 hover:bg-navy-700 rounded-xl text-sm border border-navy-700 hover:border-sea-400/30 transition-all duration-200 group"
          >
            <div className="w-8 h-8 bg-sea-400/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform border border-sea-400/20">
              <i className="fa-regular fa-envelope text-sea-400 text-sm" />
            </div>
            <span className="text-slate-300">support@bhipdo.com</span>
          </a>
          <a
            href="tel:+62812XXXXXXXX"
            className="flex items-center gap-3 px-5 py-3 hover:bg-navy-700 rounded-xl text-sm border border-navy-700 hover:border-ocean-400/30 transition-all duration-200 group"
          >
            <div className="w-8 h-8 bg-ocean-400/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform border border-ocean-400/20">
              <i className="fa-solid fa-phone text-ocean-400 text-sm" />
            </div>
            <span className="text-slate-300">+62 812-XXXX-XXXX</span>
          </a>
        </div>
      </div>
    </div>
  )
}