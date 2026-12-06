import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CRANE_HOTSPOTS } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';

export const CraneAnatomy: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedId, setSelectedId] = useState<string>(CRANE_HOTSPOTS[0].id);

  const activeHotspot =
    CRANE_HOTSPOTS.find((h) => h.id === selectedId) || CRANE_HOTSPOTS[0];

  return (
    <section
      id="crane-anatomy"
      className="relative bg-[#5B3758] bg-engineering-grid-dark text-[#FFF9F5] py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#94C9A4]">
              05. Interactive Crane Anatomy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#FFF9F5]">
              Understanding the mechanics behind every lift.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#FFF9F5]/80">
              Select any structural point on the schematic below to explore how boom geometry,
              rigging hook clearance, ground stabilization, and operating radius work together during
              project assessment.
            </p>
          </div>
        </div>

        {/* Main Schematic + Interactive Info Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Technical SVG Crane Schematic Canvas */}
          <div className="lg:col-span-8 relative bg-[#432641]/85 border border-[#94C9A4]/30 p-4 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#94C9A4]/85 pb-4 border-b border-[#FFF9F5]/10">
              <span>Elevation &amp; Operating Envelope Schematic</span>
              <span>Select Hotspot 01–06</span>
            </div>

            <div className="relative w-full aspect-[900/520] my-4">
              {/* Custom Architectural Blueprint Crane Illustration */}
              <svg
                viewBox="0 0 900 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-label="Interactive technical crane elevation schematic"
              >
                {/* Ground datum & operating envelope */}
                <line x1="36" y1="436" x2="864" y2="436" stroke="#94C9A4" strokeWidth="1.5" />
                <line x1="80" y1="454" x2="820" y2="454" stroke="#94C9A4" strokeOpacity="0.35" strokeDasharray="4 5" />

                {/* Operating radius sweep arc */}
                <path
                  d="M 290 436 A 410 410 0 0 1 705 78"
                  stroke="#F9ADA0"
                  strokeOpacity="0.35"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                />

                {/* Dimension marker lines */}
                <line x1="290" y1="468" x2="705" y2="468" stroke="#94C9A4" strokeWidth="1" strokeOpacity="0.6" />
                <line x1="290" y1="462" x2="290" y2="474" stroke="#94C9A4" strokeWidth="1" />
                <line x1="705" y1="462" x2="705" y2="474" stroke="#94C9A4" strokeWidth="1" />
                <text x="498" y="486" textAnchor="middle" fill="#94C9A4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  WORKING RADIUS &amp; SLEW ENVELOPE
                </text>

                {/* Mobile Crane Carrier Chassis */}
                <rect x="132" y="362" width="234" height="36" stroke="#FFF9F5" strokeWidth="1.8" fill="#5B3758" />
                {/* Front Cab */}
                <path d="M132 398 V352 L152 332 H186 V362" stroke="#FFF9F5" strokeWidth="1.6" fill="#5B3758" />
                <rect x="148" y="340" width="28" height="16" stroke="#94C9A4" strokeWidth="1" />

                {/* Carrier Axles / Wheels */}
                {[160, 206, 286, 332].map((cx) => (
                  <g key={cx}>
                    <circle cx={cx} cy="412" r="20" stroke="#FFF9F5" strokeWidth="1.6" fill="#2F1A2E" />
                    <circle cx={cx} cy="412" r="8" stroke="#94C9A4" strokeWidth="1.2" />
                  </g>
                ))}

                {/* Outrigger Structural Support Beams & Pads */}
                <line x1="246" y1="396" x2="246" y2="428" stroke="#F9ADA0" strokeWidth="3" />
                <rect x="220" y="428" width="52" height="8" fill="#94C9A4" />
                <line x1="366" y1="396" x2="394" y2="396" stroke="#F9ADA0" strokeWidth="2.5" />
                <line x1="394" y1="396" x2="394" y2="428" stroke="#F9ADA0" strokeWidth="3" />
                <rect x="368" y="428" width="52" height="8" fill="#94C9A4" />

                {/* Superstructure Turntable & Counterweight */}
                <rect x="224" y="346" width="84" height="16" stroke="#94C9A4" strokeWidth="1.4" />
                <rect x="172" y="294" width="62" height="52" stroke="#FFF9F5" strokeWidth="1.6" fill="#432641" />
                <line x1="172" y1="312" x2="234" y2="312" stroke="#94C9A4" strokeOpacity="0.5" />
                <line x1="172" y1="330" x2="234" y2="330" stroke="#94C9A4" strokeOpacity="0.5" />

                {/* Operator Upper Cab */}
                <path d="M254 346 V298 H302 L316 322 V346 Z" stroke="#FFF9F5" strokeWidth="1.6" fill="#5B3758" />
                <path d="M276 306 H298 L308 324 H276 Z" stroke="#94C9A4" strokeWidth="1" />

                {/* Telescopic Crane Boom */}
                <g>
                  {/* Base Boom Section */}
                  <polygon
                    points="242,302 268,322 544,142 526,126"
                    stroke="#FFF9F5"
                    strokeWidth="2"
                    fill="#5B3758"
                  />
                  {/* Extended Telescopic Stage */}
                  <polygon
                    points="530,130 542,140 704,68 696,58"
                    stroke="#94C9A4"
                    strokeWidth="1.8"
                    fill="#432641"
                  />
                  {/* Hydraulic Luffing Cylinder */}
                  <line x1="296" y1="322" x2="388" y2="232" stroke="#F9ADA0" strokeWidth="3.5" />
                  <circle cx="296" cy="322" r="5" fill="#F46A83" />
                  <circle cx="388" cy="232" r="4" fill="#94C9A4" />
                  {/* Boom Sheave Head */}
                  <circle cx="702" cy="64" r="10" stroke="#FFF9F5" strokeWidth="1.8" fill="#5B3758" />
                  <circle cx="702" cy="64" r="3" fill="#F46A83" />
                </g>

                {/* Hoist Wire Ropes & Lifting Hook Block */}
                <g className="animate-cable-sway">
                  <line x1="698" y1="74" x2="698" y2="218" stroke="#FFF9F5" strokeWidth="1.4" />
                  <line x1="706" y1="74" x2="706" y2="218" stroke="#FFF9F5" strokeWidth="1.4" />
                  {/* Hook Block */}
                  <rect x="688" y="218" width="28" height="26" stroke="#94C9A4" strokeWidth="1.8" fill="#432641" />
                  <path d="M702 244 V262 C702 272 716 272 716 262" stroke="#F46A83" strokeWidth="2.4" strokeLinecap="round" />

                  {/* Spreader Beam & Rigging Slings */}
                  <line x1="702" y1="268" x2="634" y2="306" stroke="#94C9A4" strokeWidth="1.4" />
                  <line x1="702" y1="268" x2="770" y2="306" stroke="#94C9A4" strokeWidth="1.4" />
                  <rect x="624" y="306" width="156" height="10" stroke="#F9ADA0" strokeWidth="1.5" fill="#5B3758" />
                  <line x1="646" y1="316" x2="646" y2="348" stroke="#FFF9F5" strokeWidth="1.3" />
                  <line x1="758" y1="316" x2="758" y2="348" stroke="#FFF9F5" strokeWidth="1.3" />

                  {/* Suspended Industrial Load */}
                  <rect x="616" y="348" width="172" height="50" stroke="#FFF9F5" strokeWidth="1.8" fill="#B64C6D" fillOpacity="0.28" />
                  <line x1="616" y1="398" x2="788" y2="348" stroke="#F9ADA0" strokeOpacity="0.45" strokeWidth="1" />
                  <line x1="616" y1="348" x2="788" y2="398" stroke="#F9ADA0" strokeOpacity="0.45" strokeWidth="1" />
                </g>

                {/* Target Placement Datum Below Load */}
                <rect x="610" y="424" width="184" height="12" stroke="#94C9A4" strokeWidth="1.2" strokeDasharray="3 3" />
              </svg>

              {/* Interactive Hotspot Pins */}
              {CRANE_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`${spot.number} ${spot.title}`}
                    aria-pressed={isActive}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#F46A83] text-[#29242A] ring-4 ring-[#F9ADA0]/40 scale-110 z-20'
                        : 'bg-[#2F1A2E] text-[#FFF9F5] border-2 border-[#F46A83] hover:bg-[#B64C6D] z-10'
                    }`}
                  >
                    {spot.number}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Quick-Select Strip for Accessible Keyboard & Mobile Inspection */}
            <div className="pt-4 border-t border-[#FFF9F5]/10 flex flex-wrap gap-2">
              {CRANE_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#94C9A4] text-[#29242A] font-semibold'
                        : 'bg-[#5B3758] text-[#FFF9F5]/80 hover:text-[#FFF9F5] border border-[#FFF9F5]/15'
                    }`}
                  >
                    {spot.number} · {spot.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Component Detail Panel */}
          <div className="lg:col-span-4 bg-[#FFF9F5] text-[#29242A] p-7 sm:p-9 flex flex-col justify-between border border-[#94C9A4]/30">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#5B3758]/15 pb-4">
                <span className="font-mono text-xs font-semibold text-[#B64C6D] tabular-nums">
                  Component {activeHotspot.number} / 06
                </span>
                <span className="font-mono text-[11px] text-[#5B3758]/70">
                  {activeHotspot.category}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                  {activeHotspot.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#29242A]/85">
                  {activeHotspot.description}
                </p>
              </div>

              <div className="bg-[#EAF3EB] p-5 border border-[#94C9A4]/50 space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-[#5B3758]">
                  Project Assessment Consideration
                </p>
                <p className="text-sm text-[#29242A]/85 leading-relaxed">
                  {activeHotspot.planningNote}
                </p>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#5B3758]/15 space-y-4">
              <p className="text-xs text-[#29242A]/70 leading-relaxed">
                Schematic illustrates general crane mechanics. Specific crane models, boom lengths,
                and load charts are confirmed during project evaluation.
              </p>
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="w-full px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Discuss Your Lift Parameters</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
