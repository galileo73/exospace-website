import { NavigationProvider } from "./components/NavigationProvider";
import { useEffect, useMemo, useState, useRef } from "react";
import { SEO } from "./components/SEO";
import { seo } from "./data/site";
import { SiteLayout } from "./layouts/SiteLayout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { DeliveryModel } from "./pages/DeliveryModel";
import { DigitalSolutions } from "./pages/DigitalSolutions";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Sectors } from "./pages/Sectors";
import { Services } from "./pages/Services";
import { Training } from "./pages/Training";
import { getPathname } from "./utils/path";

const pages = {
  "/": { component: <Home />, seo: seo.home },
  "/services": { component: <Services />, seo: seo.services },
  "/sectors": { component: <Sectors />, seo: seo.sectors },
  "/delivery-model": {
    component: <DeliveryModel />,
    seo: seo.deliveryModel,
  },
  "/training": { component: <Training />, seo: seo.training },
  "/digital-solutions": {
    component: <DigitalSolutions />,
    seo: seo.digitalSolutions,
  },
  "/about": { component: <About />, seo: seo.about },
  "/contact": { component: <Contact />, seo: seo.contact },
};

const notFoundSeo = {
  title: "Page Not Found | ExoSpace Engineering & Consulting",
  description: "The page you're looking for doesn't exist or has been moved.",
  path: "/404",
};

type PagePath = keyof typeof pages | null;

function resolvePath(pathname: string): PagePath {
  const normalized = getPathname(pathname);
  return normalized in pages ? (normalized as PagePath) : null;
}

function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    resolvePath(window.location.pathname),
  );
  const [isLoading, setIsLoading] = useState(false);
  const loadingTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(resolvePath(window.location.pathname));
    }

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    return () => {
      if (loadingTimeoutRef.current !== null) {
        window.clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, []);

  const navigate = useMemo(
    () => (href: string) => {
      const url = new URL(href, window.location.origin);
      const nextPath = resolvePath(url.pathname);
      const nextHref = `${nextPath ?? "/404"}${url.hash}`;
      const currentHref = `${currentPath ?? "/404"}${window.location.hash}`;

      if (nextHref !== currentHref) {
        setIsLoading(true);

        window.history.pushState({}, "", nextHref);
        setCurrentPath(nextPath);

        window.requestAnimationFrame(() => {
          if (url.hash) {
            const target = document.querySelector<HTMLElement>(url.hash);

            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }

          loadingTimeoutRef.current = window.setTimeout(() => {
            setIsLoading(false);
          }, 100);
        });
      }
    },
    [currentPath],
  );

  if (currentPath === null) {
    return (
      <NavigationProvider navigate={navigate}>
        <SEO entry={notFoundSeo} />
        <SiteLayout currentPath={null}>
          <NotFound />
        </SiteLayout>
      </NavigationProvider>
    );
  }

  const page = pages[currentPath];

  return (
    <NavigationProvider navigate={navigate}>
      <SEO entry={page.seo} />
      {isLoading && (
        <div
          className="fixed left-0 right-0 top-0 z-[100] h-0.5 animate-pulse bg-gradient-to-r from-transparent via-signal-teal to-transparent"
          aria-hidden="true"
        />
      )}
      <SiteLayout currentPath={currentPath}>{page.component}</SiteLayout>
    </NavigationProvider>
  );
}

export default App;
