import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';

// Until a partner school gives permission to publish a real testimonial,
// this section invites the first school to become part of the story.
export function Testimonial() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A162A] py-16 text-white sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(1,119,236,0.18),transparent_48%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 bg-gradient-to-r from-[#0177EC]/10 to-transparent"
      />

      <div className="mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-[#66B5FF] sm:mb-8 sm:text-sm">
          Founding Partners
        </p>

        <p className="mb-6 text-xl font-light leading-relaxed text-white sm:text-2xl md:text-3xl">
          We're just getting started — which means an early partner school shapes
          how this program grows, gets pilot pricing, and gets our full, direct attention.
        </p>

        <p className="mx-auto mb-8 max-w-xl text-sm font-light leading-relaxed text-neutral-400 sm:mb-10 sm:text-base">
          Your school's story could be the first one featured here.
        </p>

        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 border-b border-[#0177EC] pb-2 text-sm font-medium text-white transition-colors hover:border-[#66B5FF] hover:text-[#66B5FF] sm:text-base"
        >
          Become a founding partner
          <ArrowRightIcon
            size={16}
            aria-hidden="true"
            className="text-[#66B5FF] transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#0177EC] to-transparent"
      />
    </section>
  );
}
