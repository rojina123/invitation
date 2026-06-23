export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-8 md:py-12">
      <span className="block h-px w-12 md:w-20 bg-gradient-to-l from-amber-600/20 to-transparent" />
      <div className="flex items-center gap-2 mx-4">
        <span className="block w-1.5 h-1.5 rotate-45 border border-amber-600/20 bg-amber-600/10" />
        <span className="block w-2.5 h-0.5 bg-amber-600/20 rotate-45" />
        <span className="block w-1.5 h-1.5 rotate-45 border border-amber-600/20 bg-amber-600/10" />
      </div>
      <span className="block h-px w-12 md:w-20 bg-gradient-to-r from-amber-600/20 to-transparent" />
    </div>
  );
}
