import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductFinderSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 mb-16" id="finder">
      <div className="rounded-3xl bg-neutral-900 overflow-hidden relative p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)]">
        {/* Content */}
        <div className="relative z-10 max-w-xl">
          <div className="inline-block bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded mb-4">
            Product Finder
          </div>
          <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] font-medium text-white mb-4">
            Not sure what you need?
          </h3>
          <p className="text-neutral-400 text-lg leading-relaxed mb-8">
            Navigate our 20+ category catalog with our intelligent recommendation
            engine. Answer 3 questions to find your perfect setup.
          </p>
          <Button
            size="lg"
            className="bg-white text-text-main hover:bg-neutral-100 font-bold py-6 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1"
          >
            Start 30-Second Quiz
          </Button>
        </div>

        {/* Decorative blur */}
        <div className="absolute -right-20 -top-40 size-96 rounded-full bg-neutral-800/50 blur-3xl pointer-events-none" />

        {/* Icon */}
        <div className="relative z-10 hidden md:block">
          <HelpCircle className="size-28 text-neutral-800 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
