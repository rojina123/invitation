export default function FlowerSeparator({ className = '', light = false }) {
  const lineColor = light ? 'bg-white/20' : 'bg-amber-600/20';
  const accentColor = light ? 'border-white/20 bg-white/10' : 'border-amber-600/20 bg-amber-600/10';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className={`block h-px w-10 md:w-16 ${lineColor}`} />
      <span className={`block w-2 h-2 rotate-45 border ${accentColor}`} />
      <span className={`block h-px w-10 md:w-16 ${lineColor}`} />
    </div>
  );
}
