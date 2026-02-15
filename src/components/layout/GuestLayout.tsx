export function GuestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-500"
      style={{ fontFamily: 'var(--theme-font, inherit)' }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--theme-secondary)_0%,_transparent_60%)] opacity-20 pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
