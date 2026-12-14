'use client'

import type { ReactNode } from 'react';
import FloatingNav from '@/components/FloatingNav';
import { useSound } from '@/hooks/useSound';

const stages = [
  {
    number: '01',
    title: 'Secondary research',
    detail: 'Nov 20',
    href: '#2',
  },
  {
    number: '02',
    title: 'Primary research',
    detail: 'Jan 04',
    href: '#3',
  },
  {
    number: '03',
    title: 'Prototyping',
    detail: '###',
    href: '#4',
  },
];

const aerodynamicTopics = [
  'Mach number',
  'Reynolds number',
  "Bernoulli's principle",
  'Lift, drag & weight',
  'Aerodynamic coefficients',
  'Tunnel types & scaling laws',
];

function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-5 border-b border-gray-300 pb-7 md:grid-cols-[7rem_minmax(0,1fr)_minmax(16rem,0.8fr)] md:items-end md:gap-8">
      <span className="font-mono text-4xl font-medium leading-none tracking-tight text-green-800/70">
        {index}
      </span>
      <div>
        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-800">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
          {title}
        </h2>
      </div>
      <p className="max-w-xl text-sm leading-6 text-gray-600 md:justify-self-end">
        {description}
      </p>
    </div>
  );
}

function NoteField({
  label,
  children,
  tone = 'green',
}: {
  label: string;
  children: ReactNode;
  tone?: 'green' | 'blue' | 'gray';
}) {
  const rule =
    tone === 'blue'
      ? 'border-blue-700'
      : tone === 'gray'
        ? 'border-gray-500'
        : 'border-green-700';

  return (
    <div className={`border-l-2 ${rule} pl-5`}>
      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
        {label}
      </p>
      <div className="text-sm leading-6 text-gray-600">{children}</div>
    </div>
  );
}

function EntryRow({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 border-t border-gray-200 py-5 sm:grid-cols-[3rem_12rem_minmax(0,1fr)] sm:gap-5">
      <span className="font-mono text-xs text-green-800">{number}</span>
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="text-sm leading-6 text-gray-600">{children}</div>
    </div>
  );
}

export default function ResearchPage() {
  const { playHover, playClick } = useSound();

  return (
    <main className="relative min-h-screen scroll-smooth overflow-hidden bg-[#fafbf9] text-gray-900">
      <FloatingNav />

      {/* Fine grid texture carries the homepage's clean technical feel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(31,71,49,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(31,71,49,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Overview */}
      <section
        id="1"
        className="relative scroll-mt-28 border-b border-green-900/10 bg-gradient-to-br from-green-50 via-blue-50/70 to-white px-6 pb-20 pt-36 sm:pb-24 sm:pt-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[9%] top-36 hidden h-44 w-44 border border-green-900/15 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-40 hidden h-36 w-36 border border-blue-900/15 lg:block"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-gray-950 sm:text-[2.75rem] lg:text-5xl">
                Research <span className="text-green-800">summary</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              </p>
            </div>

            <div className="relative border-l border-green-900/25 pl-5 lg:mb-1">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                Choosen Driving Question
              </p>
              <p className="mt-3 text-sm leading-6 text-gray-700">
                How does the shape of an object affect the airflow patterns and wake visualized using ultrasonic mist in a small wind tunnel at a constant fan speed?
              </p>
            </div>
          </div>

          <div className="mt-14 grid border-y border-gray-300 md:grid-cols-3">
            {stages.map((stage, index) => (
              <a
                key={stage.number}
                href={stage.href}
                onClick={playClick}
                onMouseEnter={playHover}
                className={`group flex min-h-28 items-start gap-5 py-6 transition-colors duration-300 hover:bg-white/60 md:px-5 ${
                  index > 0 ? 'border-t border-gray-300 md:border-l md:border-t-0' : ''
                }`}
              >
                <span className="font-mono text-sm text-green-800">{stage.number}</span>
                <span className="min-w-0">
                  <span className="block text-base font-semibold text-gray-950 group-hover:text-green-900">
                    {stage.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-gray-500">
                    {stage.detail}
                  </span>
                </span>
                <span className="ml-auto text-sm text-green-800 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Project parameters */}
      <section className="border-b border-gray-200 bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-3xl">
              Partner's PPP site
            </h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
            <NoteField label="Daniel Nguyen" tone="blue">
              <a
                href="https://sites.google.com/view/danielnguyenphysics/home"
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                className="break-all text-blue-700 underline hover:text-blue-900"
              >
                WEBSITE redirect
              </a>
            </NoteField>
          </div>
        </div>
      </section>

      {/* Secondary research */}
      <section id="2" className="scroll-mt-28 bg-[#fafbf9] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            index="01"
            eyebrow="Investigation"
            title="Secondary research"
            description=""
          />

          <div className="pt-12">
            {/* Top Header Block */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left: Title & Intro (takes 7 of 12 columns) */}
              <div className="lg:col-span-7">
                <h3 className="mt-3 text-2xl font-semibold leading-snug text-gray-950">
                  Aerodynamic Principles for Wind-Tunnel Testing
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  This secondary research examines the fundamental aerodynamic principles needed to understand and conduct wind-tunnel testing.
                </p>
              </div>

              {/* Right: Image Frame (takes 5 of 12 columns) */}
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white p-2 shadow-sm">
                  <img
                    src="/visfig1.png"
                    alt="Visualization Diagram"
                    className="h-56 w-full rounded object-cover"
                  />
                  <figcaption className="mt-2 px-1 font-mono text-[11px] text-gray-500">
                    FIG 01. Airflow behavior demonstrated through Boundary Layer Theory
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Clean 3x2 Grid Underneath */}
            <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-gray-200 pt-10 md:grid-cols-2 lg:grid-cols-3">
              
              {/* Card 1 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">01</span>
                  <h4 className="text-sm font-semibold text-gray-950">Compressibility &amp; Speed of Sound</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  Compressibility is how much a fluid’s density and volume change under pressure. At low speeds, air is usually treated as incompressible because its density change is too small to matter; however, as speed approaches the speed of sound, air becomes compressed and pressure changes become important. Mach number compares an object’s speed to the speed of sound, and at Mach 1, shock waves can form, causing sudden changes in pressure, temperature, and density.
                </p>
              </div>

              {/* Card 2 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">02</span>
                  <h4 className="text-sm font-semibold text-gray-950">Types of Flow</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  Fluid can move in different ways, including laminar, turbulent, isentropic, Couette, and Poiseuille flow. Laminar flow is smooth and orderly, while turbulent flow is chaotic and contains swirling eddies; isentropic flow is an idealized flow with no entropy change, while Couette and Poiseuille flow describe flow between moving surfaces and through pipes.
                </p>
              </div>

              {/* Card 3 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">03</span>
                  <h4 className="text-sm font-semibold text-gray-950">Viscosity &amp; Reynold's Number, Global</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  Viscosity is a fluid’s resistance to flowing, often described as its “thickness” or internal friction. It creates shear stress as fluid layers move at different speeds. Reynolds number compares inertial forces to viscous forces and helps predict whether flow will be laminar or turbulent, as well as how the boundary layer behaves.
                </p>
              </div>

              {/* Card 4 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">04</span>
                  <h4 className="text-sm font-semibold text-gray-950">Boundary Layer Theory</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  The boundary layer is the thin region of air immediately next to a surface, where friction and viscosity have a strong influence on the flow. In a laminar boundary layer, air moves in orderly layers, producing less skin friction; a turbulent boundary layer mixes the air and resists flow separation more effectively, but produces more drag.
                </p>
              </div>

              {/* Card 5 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">05</span>
                  <h4 className="text-sm font-semibold text-gray-950">Flow measurement &amp; Bernoulli's Principle</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  Bernoulli’s principle states that, along a streamline, faster-moving fluid has lower static pressure, assuming steady, incompressible, and low-friction flow. A Pitot-static tube uses the difference between total and static pressure to calculate airspeed, making it useful for measuring the actual airflow around a model in a wind tunnel.
                </p>
              </div>

              {/* Card 6 */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-800">06</span>
                  <h4 className="text-sm font-semibold text-gray-950">Types of Forces</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  Drag is the force that opposes an object’s motion through the air, while lift is the force acting perpendicular to the airflow. These forces come from pressure differences and friction along an object’s surface. Reynolds number is important because it compares inertial and viscous forces, helping determine how the air behaves around the model.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Primary research */}
      <section id="3" className="scroll-mt-28 border-y border-blue-100 bg-blue-50/45 px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            index="02"
            eyebrow="Experimental investigation"
            title="Primary research"
            description=""
          />

          <div className="grid gap-14 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="border-t-2 border-blue-800 pt-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-800">
                02.1 / Method
              </p>
              <h3 className="mt-3 text-xl font-semibold text-gray-950">
                Experimental method &amp; controls
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                Describe the wind tunnel investigation, system setup, and
                procedure. Identify the independent variable, dependent
                variable, and controlled conditions so trials can be compared.
              </p>
              <div className="mt-8 space-y-5">
                <NoteField label="Materials & apparatus">
                  List the equipment, sensors, materials, and measurement tools
                  used in the investigation.
                </NoteField>
                <NoteField label="Variables & procedure" tone="blue">
                  Document the test conditions, sequence of steps, and how
                  measurements are recorded.
                </NoteField>
              </div>
            </div>

            <div>
              <EntryRow number="02.2" title="Measurements">
                Add airflow readings, observations, photographs, or other raw
                records. Include units, instrument details, and trial counts.
              </EntryRow>
              <EntryRow number="02.3" title="Reliability & uncertainty">
                Record repeated trials, measurement uncertainty, limitations,
                and possible sources of error. Note how consistency was
                maintained.
              </EntryRow>
              <EntryRow number="02.4" title="Data analysis">
                Identify patterns, compare results with theoretical
                expectations, and explain what the evidence does—and does not—
                support.
              </EntryRow>
              <EntryRow number="02.5" title="Research interpretation">
                Explain how the findings influence the tunnel configuration,
                test procedure, or next prototype revision.
              </EntryRow>
            </div>
          </div>

          <div className="mt-16 grid gap-8 border-t-2 border-gray-900 pt-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-800">
                Data record
              </p>
              <h3 className="mt-2 text-xl font-semibold text-gray-950">
                Experimental results
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Present the measurements in a form that makes comparisons and
                trends easy to identify.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-[1.25fr_0.75fr]">
              <div className="flex min-h-72 items-center justify-center border border-dashed border-gray-400 bg-white/75 p-8 text-center text-sm text-gray-500">
                Insert graph, data table, or test photograph.
              </div>
              <NoteField label="Result of interest">
                Caption the evidence and explain the result that most directly
                addresses the research question. Highlight trends rather than
                repeating the raw values.
              </NoteField>
            </div>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-6xl">
        <div className="mt-16 border-t-2 border-gray-900 pt-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="mt-2 text-lg font-semibold text-gray-950">REFERENCES</h3>
            </div>
          </div>
          <div className="grid border-y border-gray-300 md:grid-cols-3">
            {[
              {
                label: 'Source 01',
                citation: 'NASA Glenn Research Center. (n.d.). Reynolds Number. Beginner’s Guide to Aeronautics. ',
                url: 'https://www.grc.nasa.gov/www/k-12/airplane/reynolds.html',
              },
              {
                label: 'Source 02',
                citation: 'Anderson, J. D. (n.d.). Fundamentals of Aerodynamics. Rex Research Aero Engineering Library. ',
                url: 'https://www.rexresearch1.com/AeroEngineeringLibrary/FundamentalsAerodynamics.pdf',
              },
              {
                label: 'Source 03',
                citation: 'Hall, N. (Ed.). (2024, April 26). Role of the Mach Number. NASA Glenn Research Center. ',
                url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/role-of-the-mach-number/',
              },
            ].map((source, index) => (
              <div
                key={source.label}
                className={`min-w-0 py-6 md:px-5 ${
                  index > 0 ? 'border-t border-gray-300 md:border-l md:border-t-0' : ''
                } ${index === 3 ? 'md:border-l-0 md:border-t' : ''} ${
                  index > 3 ? 'md:border-t' : ''
                }`}
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-green-800">
                  {source.label}
                </p>
                <div className="mt-4 space-y-4">
                  <NoteField label="Citation" tone="blue">
                    <span className="block break-words">
                      {source.citation}
                      {source.url && (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all text-blue-700 underline hover:text-blue-900"
                        >
                          {source.url}
                        </a>
                      )}
                    </span>
                  </NoteField>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
