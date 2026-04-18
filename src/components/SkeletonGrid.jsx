export default function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-[2rem] border border-slate-700/50 bg-slate-900/80 p-4">
          <div className="h-48 rounded-[1.75rem] bg-slate-800" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-3/4 rounded-full bg-slate-800" />
            <div className="h-3 w-1/2 rounded-full bg-slate-800" />
            <div className="h-10 w-full rounded-[1.2rem] bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
