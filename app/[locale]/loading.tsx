export default function PublicLoading() {
  return (
    <main aria-busy="true" aria-label="Loading page" className="min-h-[70vh] animate-pulse">
      <div className="bg-[#1b1228] px-6 py-24 sm:py-32">
        <div className="container-shell">
          <div className="h-3 w-36 rounded bg-white/20" />
          <div className="mt-7 h-12 max-w-3xl rounded bg-white/15" />
          <div className="mt-3 h-12 max-w-2xl rounded bg-white/15" />
          <div className="mt-7 h-4 max-w-xl rounded bg-white/10" />
          <div className="mt-3 h-4 max-w-lg rounded bg-white/10" />
        </div>
      </div>
      <div className="container-shell grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-44 rounded-2xl border border-violet-100 bg-violet-50/60" />)}
      </div>
    </main>
  );
}
