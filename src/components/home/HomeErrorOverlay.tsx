export function HomeErrorOverlay() {
  return (
    <div
      data-home-error-overlay
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#020c0f]/70 p-6"
    >
      <div className="mt-16 max-w-md gm-dialog p-8 text-center">
        <h3 className="font-serif text-2xl font-semibold">Unable to load Home</h3>
        <p className="mt-2 text-muted">
          Something went wrong while loading your dashboard. Cached content may be shown below.
        </p>
      </div>
    </div>
  )
}
