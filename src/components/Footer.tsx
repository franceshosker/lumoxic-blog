export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020817]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-[#00f0ff] to-[#3b82f6]">
              <span className="text-xs font-bold text-[#020817]">L</span>
            </div>
            <span className="text-sm font-semibold text-[#94a3b8]">
              Lumoxic AI
            </span>
          </div>
          <p className="text-sm text-[#64748b]">
            &copy; 2026 Lumoxic AI. Advancing photonic computation.
          </p>
        </div>
      </div>
    </footer>
  );
}
