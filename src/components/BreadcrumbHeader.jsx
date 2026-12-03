import { ArrowLeft, ChevronRight } from 'lucide-react';

export default function BreadcrumbHeader({ onBack, title }) {
  return (
    <div className="h-14 border-b border-slate-200/80 bg-white px-6 flex items-center gap-3 text-xs flex-shrink-0">
      <button
        onClick={onBack}
        className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
        title="Go back to Home"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 font-medium">
        <button
          onClick={onBack}
          className="text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="font-semibold text-slate-900">{title}</span>
      </div>
    </div>
  );
}
