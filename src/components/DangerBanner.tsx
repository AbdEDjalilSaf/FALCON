export function DangerBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-md mx-auto">
        <div className="h-2 bg-gradient-to-r from-red-600 via-yellow-400 to-red-600 animate-pulse"></div>
        <div className="h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400"></div>
      </div>
    </div>
  );
}
