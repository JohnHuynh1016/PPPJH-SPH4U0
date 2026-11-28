'use client'

import Image from "next/image";
import Link from 'next/link';
import { useSound } from '@/hooks/useSound';

export default function page2() {
  const { playHover, playClick } = useSound();

  return (
    // "scroll-smooth" enables the smooth gliding motion when anchor links are clicked
    <main className="scroll-smooth bg-gray-50 min-h-screen relative text-gray-900">
      
      {/* Floating Oval Navigation */}
      <header className="sticky top-0 bg-gray-900 text-white z-40 shadow-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-lg tracking-tight">Conference Journal</div>
          <nav className="flex items-center gap-6">
            <Link 
              href="/" 
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              onClick={playClick}
              onMouseEnter={playHover}
            >
              ← Back to Home
            </Link>
            
          </nav>
        </div>
      </header>

      {/* Section 1: Overview */}
      <section 
        id="overview" 
        className="bg-gradient-to-b from-orange-50 to-white relative py-12 px-4 sm:px-8"
      >
        {/* Wide Bamboo-Mat Background Container */}
        <div className="max-w-7xl mx-auto min-h-[80vh] bg-[#e6d5a9]/70 border border-[#d4be85] rounded-3xl px-8 py-20 md:px-16 md:py-28 shadow-sm flex flex-col justify-center">
          
          {/* Hero Header (Centered + Divider Line & Spacing) */}
          <div className="max-w-3xl mx-auto w-full text-center pb-14 mb-14 border-b border-[#cbb47a]">
            <h1 className="text-4xl font-bold text-stone-900 mb-6">
              Conference Journal
            </h1>
          </div>

          {/* TEMPC Journal Entry */}
          <div className="max-w-3xl mx-auto w-full text-left mb-12">
            <h3 className="text-lg font-bold text-stone-900 mb-3">
              November 6, 2026: Plan of action
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-stone-800 leading-relaxed text-base">
              <li>
                <span className="font-semibold text-stone-900">Conference:</span> “Where are we at in your plan?”
              </li>
              <li>
                After discussion with Mr. Wyman-McCarthy, me and Daniel explained that our plan of action is complete and we are now conducting secondary research on aerodynamics. Mr. Wyman-McCarthy advised to keep track of our sources for an APA works-cited list and to include a condensed summary of their main research takeaways in Post #4.
              </li>
            </ul>
          </div>
          <div className="max-w-3xl mx-auto w-full text-left mb-12">
            <h3 className="text-lg font-bold text-stone-900 mb-3">
              November 20, 2026: Discussion about secondary research
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-stone-800 leading-relaxed text-base">
              <li>
                <span className="font-semibold text-stone-900">Conference:</span> “Do you have a draft of Post 4 in the works?”
              </li>
              <li>
                I explained that our 4th post should include general principles of air, including viscosity, airspeed, pressure, Bernoulli's principle, boundary layers, skin friction, and the transition from laminar to turbulent flows and eddies. Mr. Wyman-McCarthy said that the current research may contain more detail than needed for Post #4. He advised to focused around 6 key takeaways, using one or two sentences per idea.
              </li>
            </ul>
          </div>

        </div>
      </section>
    </main>
  );
}