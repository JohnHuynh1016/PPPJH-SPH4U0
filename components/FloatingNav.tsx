'use client';

import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSound } from '@/hooks/useSound';

type NavItem = {
  label: string;
  target: string;
  icon?: React.ReactNode;
};

export default function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);

  const pathname = usePathname();
  const { playHover, playClick } = useSound();

  const isResearchPage = pathname === '/page2';

  // Track the navbar's last natural width for page transitions.
  const previousPathnameRef = useRef(pathname);
  const previousNavbarWidthRef = useRef<number | null>(null);
  const isNavbarAnimatingRef = useRef(false);

  // ==========================================
  // HOMEPAGE NAVIGATION (Original SVGs retained)
  // ==========================================

  const homeNavItems: NavItem[] = [
    {
      label: 'Home',
      target: '1',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 576 512" aria-hidden="true">
          <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
        </svg>
      ),
    },
    {
      label: 'Passions',
      target: '2',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 576 512" aria-hidden="true">
          <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z" />
        </svg>
      ),
    },
    {
      label: 'DQ',
      target: '3',
      icon: (
        <svg className="w-6 h-4" fill="currentColor" viewBox="0 0 576 512" aria-hidden="true">
          <path d="M32,224H64V416H32A31.96166,31.96166,0,0,1,0,384V256A31.96166,31.96166,0,0,1,32,224zm512-48V448a64.06328,64.06328,0,0,1-64,64H160a64.06328,64.06328,0,0,1-64-64V176a79.974,79.974,0,0,1,80-80H288V32a32,32,0,0,1,64,0V96H464A79.974,79.974,0,0,1,544,176ZM264,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,264,256Zm-8,128H192v32h64Zm96,0H288v32h64ZM456,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,456,256Zm-8,128H384v32h64ZM640,256V384a31.96166,31.96166,0,0,1-32,32H576V224h32A31.96166,31.96166,0,0,1,640,256Z" />
        </svg>
      ),
    },
    {
      label: 'Plan',
      target: '4',
      icon: (
        <svg className="w-6 h-4" fill="currentColor" viewBox="0 0 576 512" aria-hidden="true">
          <path d="M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.9 4.9 12.1 4.4 17 .6z" />
        </svg>
      ),
    },
  ];

  // ==========================================
  // RESEARCH PAGE NAVIGATION
  // ==========================================

  const researchNavItems: NavItem[] = [
    { label: 'Overview', target: '1' },
    { label: 'Secondary Research', target: '2' },
    { label: 'Primary Research', target: '3' },
    { label: 'Prototyping', target: '4' },
  ];

  // Research gets its section links; all other pages use the standard links.
  const navItems = isResearchPage ? researchNavItems : homeNavItems;

  // Keep the current page out of its own menu.
  // On the Conference Journal page, hide Research as requested.
  const dropdownItems =
    pathname === '/page1'
      ? [{ label: 'Home', href: '/' }]
      : isResearchPage
        ? [
            { label: 'Home', href: '/' },
            { label: 'Conference Journal', href: '/page1' },
          ]
        : [
            { label: 'Research', href: '/page2' },
            { label: 'Conference Journal', href: '/page1' },
          ];

  // ==========================================
  // NAVBAR APPEARANCE
  // ==========================================

  const navbarBackground = isResearchPage
    ? 'bg-lime-50 border-gray-200'
    : 'bg-white/80 border-gray-200';

  // ==========================================
  // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  // ==========================================

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown when changing pages.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // ==========================================
  // NAVBAR WIDTH ANIMATION
  // Lock the previous natural width, then transition to the new one.
  // The navbar remains centered because its fixed-position wrapper
  // stays centered while the navbar changes width.
  // ==========================================

  useLayoutEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;

    const shouldAnimate =
      (previousPathname === '/' && pathname === '/page2') ||
      (previousPathname === '/page2' && pathname === '/');

    // Capture an in-progress width if the user navigates again mid-animation.
    const startingWidth = isNavbarAnimatingRef.current
      ? navbar.getBoundingClientRect().width
      : previousNavbarWidthRef.current;

    // Remove any temporary width so we can measure the new natural width.
    navbar.style.transition = 'none';
    navbar.style.width = '';
    void navbar.offsetWidth;

    const targetWidth = navbar.getBoundingClientRect().width;

    if (
      !shouldAnimate ||
      startingWidth === null ||
      Math.abs(targetWidth - startingWidth) < 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      isNavbarAnimatingRef.current = false;
      previousNavbarWidthRef.current = targetWidth;
      navbar.style.width = '';
      navbar.style.transition = '';
      return;
    }

    // Explicitly lock the old width before enabling the transition.
    navbar.style.width = `${startingWidth}px`;
    void navbar.offsetWidth;

    isNavbarAnimatingRef.current = true;
    navbar.style.transition =
      'width 520ms cubic-bezier(0.22, 1, 0.36, 1)';

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== navbar || event.propertyName !== 'width') return;

      navbar.removeEventListener('transitionend', handleTransitionEnd);

      // Return to w-max so future changes to the menu need no fixed dimensions.
      navbar.style.width = '';
      navbar.style.transition = '';
      isNavbarAnimatingRef.current = false;
      previousNavbarWidthRef.current = navbar.getBoundingClientRect().width;
    };

    navbar.addEventListener('transitionend', handleTransitionEnd);

    const animationFrame = window.requestAnimationFrame(() => {
      navbar.style.width = `${targetWidth}px`;
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      navbar.removeEventListener('transitionend', handleTransitionEnd);

      // Preserve the currently visible width if another route change interrupts.
      if (isNavbarAnimatingRef.current) {
        const visibleWidth = navbar.getBoundingClientRect().width;
        navbar.style.transition = 'none';
        navbar.style.width = `${visibleWidth}px`;
        previousNavbarWidthRef.current = visibleWidth;
        isNavbarAnimatingRef.current = false;
      }
    };
  }, [pathname]);

  // Keep the stored width up to date after responsive or content-size changes.
  useEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    const updateWidth = () => {
      if (!isNavbarAnimatingRef.current) {
        previousNavbarWidthRef.current = navbar.getBoundingClientRect().width;
      }
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateWidth)
        : null;

    observer?.observe(navbar);
    window.addEventListener('resize', updateWidth);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  // ==========================================
  // SMOOTH SECTION SCROLLING
  // ==========================================

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    playClick();

    const element = document.getElementById(id);

    if (element) {
      window.history.pushState(null, '', `#${id}`);
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="fixed top-6 left-1/2 z-50 w-max -translate-x-1/2">
      {/*
        Home is a separate tab behind the Research navbar.
        The main navbar is layered above it, hiding Home's right edge.
        Because this tab is absolutely positioned, it does not affect
        the main navbar's width or horizontal centering.
      */}
      {isResearchPage && (
        <Link
          href="/"
          onClick={playClick}
          onMouseEnter={playHover}
          aria-label="Return to Home"
          className="absolute left-0 top-1/2 z-0 flex h-full items-center gap-2 whitespace-nowrap rounded-l-full rounded-r-none border border-r-0 border-gray-200 bg-white/80 px-5 text-sm font-semibold text-gray-700 shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black hover:shadow-xl"
          style={{ transform: 'translate(calc(-100% + 18px), -50%)' }}
        >
          <span className="flex h-5 w-5 items-center justify-center">
            {homeNavItems[0].icon}
          </span>
          <span>Home</span>
        </Link>
      )}

      <nav
        ref={navbarRef}
        className={`relative z-10 inline-flex w-max items-center gap-6 ${navbarBackground} box-border rounded-full border px-6 py-3 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl`}
      >
        {/* MAIN SECTION NAVIGATION */}
      {navItems.map((item) => (
        <a
          key={item.label}
          href={`#${item.target}`}
          onClick={(e) => handleScroll(e, item.target)}
          onMouseEnter={playHover}
          className="group flex items-center gap-1 whitespace-nowrap text-sm font-medium text-gray-600 transition-colors hover:text-black"
        >
          {item.icon && (
            <span className="text-gray-700 transition-colors group-hover:text-black">
              {item.icon}
            </span>
          )}
          <span>{item.label}</span>
        </a>
      ))}

      {/* EXPLORE MORE DROPDOWN */}
      <div className="relative flex h-full items-center" ref={dropdownRef}>
        {navItems.length > 0 && (
          <span
            className="mr-6 h-4 w-px bg-gray-300"
            aria-hidden="true"
          />
        )}

        <button
          onClick={() => {
            playClick();
            setIsOpen(!isOpen);
          }}
          onMouseEnter={playHover}
          aria-expanded={isOpen}
          aria-haspopup="true"
          className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 focus:outline-none"
        >
          Explore More
          <span
            className={`transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          >
            ▾
          </span>
        </button>

        {/* Dropdown Window */}
        {isOpen && (
          <div className="absolute left-0 top-full z-50 mt-3 w-48 origin-top-left rounded-2xl border border-gray-100 bg-white py-2 shadow-xl">
            {/* Internal Page Links */}
            {dropdownItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-black"
                onClick={() => {
                  playClick();
                  setIsOpen(false);
                }}
              >
                📄 {item.label}
              </Link>
            ))}

            <div className="my-1 border-t border-gray-100" />

            {/* External Links */}
            <span className="block px-4 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
              External Link
            </span>

            <a
              href="https://github.com/JohnHuynh1016/PPPJH-SPH4U0"
              target="_blank"
              rel="noreferrer"
              onClick={playClick}
              className="block px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:text-black"
            >
              🐙 Website Repository
            </a>
          </div>
        )}
      </div>
      </nav>
    </div>
  );
}
