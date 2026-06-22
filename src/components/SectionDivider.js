import { Flower2 } from 'lucide-react';

export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-8 md:py-12">
      <span className="block h-px w-10 md:w-16 bg-gradient-to-l from-amber-600/20 to-transparent rounded-full" />
      <div className="flex items-center gap-2 mx-4">
        <Flower2 className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-600/30 -rotate-12" />
        <div className="w-1.5 h-1.5 rounded-full bg-amber-600/20" />
        <Flower2 className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-600/30 rotate-12" />
      </div>
      <span className="block h-px w-10 md:w-16 bg-gradient-to-r from-amber-600/20 to-transparent rounded-full" />
    </div>
  );
}
