import { ButtonLink } from "../components/ButtonLink";

export function NotFound() {
  return (
    <>
      <section className="flex min-h-[calc(100svh-200px)] items-center bg-carbon-950">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-signal-teal">
              404
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Page not found
            </h1>
            <p className="mt-6 text-lg leading-7 text-steel-300">
              The page you're looking for doesn't exist or has been moved. Use
              the navigation above to explore ExoSpace services, sectors, and
              company information.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/">Go to homepage</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}