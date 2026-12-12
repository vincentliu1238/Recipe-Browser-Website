export default function Loading({ label = "Loading…", cards = false }) {
  return (
    <div
      role="status"
      className={
        cards ? "page-shell mt-8" : "mx-auto mt-8 w-full max-w-4xl px-4"
      }
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className={cards ? "recipe-grid" : "grid gap-3"}>
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-2xl border border-line bg-white motion-safe:animate-pulse"
          >
            {cards && <div className="aspect-video bg-graham/45" />}
            <div className="space-y-3 p-5">
              <div className="h-5 w-2/3 rounded-full bg-line" />
              <div className="h-3 w-2/5 rounded-full bg-line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
