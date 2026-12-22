export default function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-20 h-[3px] bg-theme-colored2 ${className}`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-white rotate-45" />
    </div>
  );
}
