/**
 * Minimal full-page loader shown while the route / 3D bundle loads.
 */
export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-900">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <span className="absolute inset-0 rounded-full border-2 border-white/10" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-cyan" />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
          Loading
        </p>
      </div>
    </div>
  );
}
