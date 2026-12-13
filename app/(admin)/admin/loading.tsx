export default function AdminLoading() {
  return (
    <main aria-busy="true" aria-label="Loading administration" className="mx-auto w-full max-w-7xl animate-pulse space-y-6">
      <div className="h-9 w-64 rounded bg-slate-200" />
      <div className="h-4 w-full max-w-xl rounded bg-slate-100" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => <div key={item} className="h-36 rounded-2xl border border-slate-200 bg-white" />)}
      </div>
      <div className="h-64 rounded-2xl border border-slate-200 bg-white" />
    </main>
  );
}
