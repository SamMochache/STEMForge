import React from 'react';

export function BrandStatement() {
  return (
    <section
      aria-labelledby="stemforge-brand-heading"
      className="relative overflow-hidden bg-[#0A162A] text-white"
    >
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-[#0177EC]/10 to-transparent md:block" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-16">
        <div className="flex items-center gap-5 sm:gap-7">
          <img
            src="/stemforge.svg"
            alt="STEMForge logo"
            className="h-16 w-auto shrink-0 sm:h-20"
            width="96"
            height="80"
          />
          <div>
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#66B5FF] sm:text-xs">
              STEM education · Kenya
            </p>
            <h2
              id="stemforge-brand-heading"
              className="text-2xl font-medium tracking-tight sm:text-3xl"
            >
              STEMForge
            </h2>
            <p className="mt-1 text-sm text-neutral-400 sm:text-base">
              Practical learning for a changing world.
            </p>
          </div>
        </div>

        <div className="max-w-xl lg:pl-10">
          <p className="text-sm leading-7 text-neutral-300 sm:text-base">
            We work with schools to make technology education practical,
            connecting classroom learning with the skills students need to
            create, solve problems and explore new ideas.
          </p>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-[#66B5FF] sm:text-sm">
            Coding <span className="px-2 text-neutral-600">/</span>
            Robotics <span className="px-2 text-neutral-600">/</span>
            Artificial intelligence <span className="px-2 text-neutral-600">/</span>
            Entrepreneurship
          </p>
        </div>
      </div>
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0177EC] to-transparent" />
    </section>
  );
}
