import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col border-t-8 border-brand-blue bg-white px-6 font-sans text-brand-blue sm:px-10">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-16 text-center sm:py-20">
        {/* Frame the artwork without the square asset's transparent padding. */}
        <div className="relative mb-12 aspect-[1.7] w-full max-w-100 sm:mb-16">
          <Image
            src="/images/logos/better-biliran-light.png"
            alt="Better Biliran"
            fill
            className="object-cover object-[center_54%]"
            sizes="(max-width: 448px) calc(100vw - 48px), 400px"
            loading="eager"
          />
        </div>

        <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.16em] text-brand-blue uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-brand-yellow" />
          Building in progress
          <span aria-hidden="true" className="h-px w-6 bg-brand-yellow" />
        </p>

        <h1 className="text-4xl leading-[1.12] font-semibold tracking-tight text-balance text-brand-blue sm:text-6xl">
          A better Biliran
          <br />
          is on the way.
        </h1>
        <p className="mt-6 max-w-sm text-base leading-7 text-slate-600 sm:text-lg">
          We’re getting things ready.
          <br />
          Check back soon.
        </p>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-brand-blue/15 py-6 text-center text-sm text-slate-500 sm:justify-between">
        <p>Made for the people of Biliran.</p>
        <p>BetterBiliran.org</p>
      </footer>
    </div>
  );
}
