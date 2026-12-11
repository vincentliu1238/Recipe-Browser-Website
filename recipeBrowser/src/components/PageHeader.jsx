import Picture from './Picture'
const PageHeader = ({ icon, title, subtitle, children }) => (
  <header className="mx-auto mt-8 flex max-w-6xl flex-wrap items-end gap-4 px-4 sm:mt-12 sm:px-6">
    {icon && (
      <span className="hidden h-12 w-12 shrink-0 items-center justify-center self-center rounded-xl border border-line bg-white sm:flex" aria-hidden="true">
        <Picture name={icon} className="size-7" />
      </span>
    )}
    {/* basis keeps the text readable: buttons wrap below it on phones instead of squeezing it */}
    <div className="min-w-0 flex-1 basis-60">
      <h1 className="font-title text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
    </div>
    {children}
  </header>
)

export default PageHeader