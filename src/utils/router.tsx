import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DENTAL_SERVICES } from '../data/servicesData';
import { scrollToSection, scrollToTopImmediate } from './useLenisScroll';

export function normalizeRoutePath(rawPathname: string): string {
  let clean = rawPathname.replace(/\/index\.html$/i, '');
  if (!clean || clean === '/') return '/';
  if (!clean.startsWith('/')) clean = `/${clean}`;
  return clean.endsWith('/') ? clean : `${clean}/`;
}

function getRouteMeta(pathname: string): { title: string; description: string } {
  if (pathname === '/about/') {
    return {
      title: 'About Us | Valence Dental Atelier — Metro Manila',
      description:
        'Discover the founding ethos, clinician credentials, and calm restorative standards of Valence Dental Atelier in BGC and Makati.',
    };
  }
  if (pathname === '/experience/') {
    return {
      title: 'The Patient Experience | Valence Dental Atelier',
      description:
        'Explore the Arrival Lounge, ultra-quiet Treatment Operatory, and in-house Ceramist Atelier engineered for sensory tranquility.',
    };
  }
  if (pathname === '/services/') {
    return {
      title: 'Dental Services Directory | Valence Dental Atelier',
      description:
        'Explore eight specialized dental disciplines at Valence Dental Atelier, centered on biological tooth preservation and quiet comfort.',
    };
  }
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace(/^\/services\//, '').replace(/\/$/, '');
    const service = DENTAL_SERVICES[slug];
    if (service) {
      return {
        title: `${service.title} | Valence Dental Atelier`,
        description: service.subtitle,
      };
    }
  }
  return {
    title: 'Valence Dental Atelier | Architectural Restorative Dentistry — Metro Manila',
    description:
      'An editorial, restorative, and aesthetic dental atelier in Metro Manila offering unhurried, human-centered dental care.',
  };
}

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: typeof window !== 'undefined' ? normalizeRoutePath(window.location.pathname) : '/',
  navigate: (to: string) => {
    if (typeof window !== 'undefined') {
      window.location.assign(to);
    }
  },
});

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizeRoutePath(window.location.pathname) : '/'
  );

  // Sync document title & meta description on route changes
  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  // Handle browser Back / Forward navigation without reloading
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizeRoutePath(window.location.pathname);
      setPathname(nextPath);
      if (window.location.hash) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => scrollToSection(window.location.hash));
        });
      } else {
        scrollToTopImmediate();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;

    // External protocols & absolute cross-origin URLs use standard browser handling
    if (/^(mailto:|tel:|viber:|https?:)/i.test(to) && !to.startsWith(window.location.origin)) {
      window.location.assign(to);
      return;
    }

    const url = new URL(to, window.location.origin);
    if (url.origin !== window.location.origin) {
      window.location.assign(to);
      return;
    }

    const currentPath = normalizeRoutePath(window.location.pathname);
    const nextPath = normalizeRoutePath(url.pathname);
    const nextUrl = `${nextPath}${url.search}${url.hash}`;

    if (nextPath === currentPath) {
      if (url.hash) {
        if (window.location.hash !== url.hash) {
          window.history.pushState({}, '', nextUrl);
        }
        scrollToSection(url.hash);
      } else {
        if (window.location.hash) {
          window.history.pushState({}, '', nextUrl);
        }
        scrollToTopImmediate();
      }
      return;
    }

    window.history.pushState({}, '', nextUrl);
    setPathname(nextPath);

    if (url.hash) {
      scrollToTopImmediate();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToSection(url.hash));
      });
    } else {
      scrollToTopImmediate();
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const Link: React.FC<LinkProps> = ({ href, onClick, target, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);

    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      (target && target !== '_self')
    ) {
      return;
    }

    // In-page hash links & internal paths stay inside the SPA router
    if (href.startsWith('/') || href.startsWith('#')) {
      e.preventDefault();
      navigate(href);
    }
  };

  return <a href={href} target={target} onClick={handleClick} {...rest} />;
};
