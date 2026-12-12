import Picture from './Picture'
const PageHeader = ({ icon, title, subtitle, children, compact = false }) => (
  <header className={`page-shell mt-6 flex flex-wrap items-end gap-4 sm:mt-10 ${compact ? 'max-w-4xl' : ''}`}>
    {icon && (
      <span className="hidden h-12 w-12 shrink-0 items-center justify-center self-center rounded-xl border border-line bg-white sm:flex" aria-hidden="true">
        <Picture name={icon} className="size-7" />
      </span>
    )}
    {/* basis keeps the text readable: buttons wrap below it on phones instead of squeezing it */}
    <div className="min-w-0 flex-1 basis-60">
      <h1 className="font-title text-[clamp(2rem,4vw,3.25rem)] leading-tight font-semibold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
    </div>
    {children}
  </header>
)

export default PageHeader