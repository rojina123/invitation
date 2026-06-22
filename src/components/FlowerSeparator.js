import { Flower2 } from 'lucide-react';

export default function FlowerSeparator({ className = '', light = false }) {
  const lineColor = light ? 'from-white/30' : 'from-amber-600/25';
  const iconColor = light ? 'text-white/40' : 'text-amber-600/40';

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className={`block h-px w-8 md:w-14 bg-gradient-to-l ${lineColor} to-transparent rounded-full`} />
      <Flower2 className={`w-3.5 h-3.5 md:w-4 md:h-4 ${iconColor}`} />
      <span className={`block h-px w-8 md:w-14 bg-gradient-to-r ${lineColor} to-transparent rounded-full`} />
    </div>
  );
}
