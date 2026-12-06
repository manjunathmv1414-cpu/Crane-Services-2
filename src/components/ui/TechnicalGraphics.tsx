import React from 'react';
import { ServiceItem } from '../../data/siteData';

export const BrandMonogram: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="1.5" y="1.5" width="33" height="33" stroke="#94C9A4" strokeWidth="1.25" />
    <path d="M8 28 L19.5 8.5 L28 13.5" stroke="#FFF9F5" strokeWidth="2.2" strokeLinecap="square" />
    <line x1="26" y1="12.5" x2="26" y2="23" stroke="#F46A83" strokeWidth="1.75" />
    <path d="M23 23 H29" stroke="#F9ADA0" strokeWidth="1.75" />
    <line x1="7" y1="28" x2="29" y2="28" stroke="#94C9A4" strokeWidth="1.25" />
  </svg>
);

export const HeroBoomOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 760"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute inset-0 w-full h-full z-20 hidden lg:block"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {/* Diagonal architectural crane boom extending across split composition */}
    <line x1="340" y1="760" x2="770" y2="96" stroke="#94C9A4" strokeWidth="1.25" strokeOpacity="0.55" />
    <line x1="364" y1="760" x2="782" y2="104" stroke="#F9ADA0" strokeWidth="1" strokeOpacity="0.4" />
    {/* Structural truss ticks along diagonal */}
    <line x1="455" y1="582" x2="476" y2="594" stroke="#94C9A4" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="530" y1="466" x2="550" y2="478" stroke="#94C9A4" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="605" y1="350" x2="624" y2="361" stroke="#94C9A4" strokeWidth="1" strokeOpacity="0.45" />
    <line x1="680" y1="234" x2="698" y2="244" stroke="#94C9A4" strokeWidth="1" strokeOpacity="0.45" />

    {/* Boom head pivot ring */}
    <circle cx="775" cy="100" r="14" stroke="#F46A83" strokeWidth="1.5" />
    <circle cx="775" cy="100" r="3.5" fill="#F46A83" />

    {/* Subtle animated vertical lifting cable & hook target */}
    <g className="animate-cable-sway">
      <line x1="775" y1="114" x2="775" y2="310" stroke="#FFF9F5" strokeWidth="1.25" strokeDasharray="4 4" strokeOpacity="0.7" />
      <rect x="765" y="310" width="20" height="12" stroke="#94C9A4" strokeWidth="1.4" fill="#5B3758" fillOpacity="0.8" />
      <path d="M775 322 V334 C775 340 783 341 783 335" stroke="#F46A83" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Elevation measurement arc */}
    <path
      d="M520 760 A 260 260 0 0 1 695 540"
      stroke="#F9ADA0"
      strokeWidth="1"
      strokeDasharray="3 5"
      strokeOpacity="0.45"
    />
  </svg>
);

export const ServiceTechnicalDiagram: React.FC<{
  type: ServiceItem['graphicType'];
  dark?: boolean;
  className?: string;
}> = ({ type, dark = false, className = 'w-full h-44' }) => {
  const strokePrimary = dark ? '#FFF9F5' : '#5B3758';
  const strokeSecondary = dark ? '#94C9A4' : '#6EA880';
  const accent = '#F46A83';
  const soft = dark ? '#F9ADA0' : '#B64C6D';

  return (
    <svg
      viewBox="0 0 360 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle architectural baseline */}
      <line x1="16" y1="148" x2="344" y2="148" stroke={strokePrimary} strokeOpacity="0.2" strokeWidth="1" />
      <line x1="16" y1="22" x2="16" y2="148" stroke={strokePrimary} strokeOpacity="0.14" strokeWidth="1" strokeDasharray="2 4" />

      {type === 'construction-hoist' && (
        <>
          <rect x="215" y="64" width="96" height="84" stroke={strokePrimary} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="215" y1="92" x2="311" y2="92" stroke={strokePrimary} strokeOpacity="0.25" />
          <line x1="215" y1="120" x2="311" y2="120" stroke={strokePrimary} strokeOpacity="0.25" />
          <path d="M56 148 L156 26 L260 26" stroke={strokePrimary} strokeWidth="2" />
          <line x1="258" y1="26" x2="258" y2="54" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="234" y="54" width="48" height="10" fill={soft} fillOpacity="0.25" stroke={accent} strokeWidth="1.2" />
          <path d="M90 148 A 66 66 0 0 1 132 88" stroke={strokeSecondary} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="156" cy="26" r="4" fill={accent} />
        </>
      )}

      {type === 'machinery-rigging' && (
        <>
          <line x1="36" y1="30" x2="324" y2="30" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="36" y1="30" x2="36" y2="148" stroke={strokePrimary} strokeOpacity="0.3" />
          <line x1="324" y1="30" x2="324" y2="148" stroke={strokePrimary} strokeOpacity="0.3" />
          <rect x="150" y="24" width="60" height="12" stroke={strokeSecondary} strokeWidth="1.5" />
          <line x1="180" y1="36" x2="180" y2="66" stroke={accent} strokeWidth="1.5" />
          <path d="M180 66 L132 98 M180 66 L228 98" stroke={strokeSecondary} strokeWidth="1.5" />
          <rect x="122" y="98" width="116" height="42" stroke={strokePrimary} strokeWidth="1.8" fill={soft} fillOpacity="0.12" />
          <circle cx="180" cy="119" r="5" stroke={accent} strokeWidth="1.5" />
          <line x1="170" y1="119" x2="190" y2="119" stroke={accent} strokeWidth="1" />
          <line x1="180" y1="109" x2="180" y2="129" stroke={accent} strokeWidth="1" />
        </>
      )}

      {type === 'trailer-transfer' && (
        <>
          {/* Flatbed silhouette */}
          <rect x="44" y="122" width="116" height="12" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="66" cy="140" r="7" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="90" cy="140" r="7" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="136" cy="140" r="7" stroke={strokePrimary} strokeWidth="1.3" />
          {/* Transfer arc */}
          <path d="M104 92 C 145 30, 225 30, 266 92" stroke={strokeSecondary} strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="104" cy="92" r="4" fill={accent} />
          <circle cx="266" cy="92" r="4" fill={strokeSecondary} />
          {/* Destination pad */}
          <rect x="224" y="108" width="84" height="32" stroke={accent} strokeWidth="1.5" fill={soft} fillOpacity="0.14" />
          <line x1="212" y1="140" x2="320" y2="140" stroke={strokeSecondary} strokeWidth="2" />
        </>
      )}

      {type === 'truss-equilibrium' && (
        <>
          {/* Spreader beam */}
          <line x1="180" y1="18" x2="180" y2="42" stroke={accent} strokeWidth="1.6" />
          <path d="M180 42 L114 68 L246 68 Z" stroke={strokeSecondary} strokeWidth="1.4" />
          <line x1="114" y1="68" x2="114" y2="96" stroke={strokePrimary} strokeWidth="1.3" />
          <line x1="246" y1="68" x2="246" y2="96" stroke={strokePrimary} strokeWidth="1.3" />
          {/* Structural Truss */}
          <rect x="74" y="96" width="212" height="28" stroke={strokePrimary} strokeWidth="1.8" />
          <path d="M74 124 L104 96 L134 124 L164 96 L194 124 L224 96 L254 124 L286 96" stroke={soft} strokeWidth="1.3" />
          {/* Columns below */}
          <line x1="90" y1="128" x2="90" y2="148" stroke={strokeSecondary} strokeWidth="2.5" />
          <line x1="270" y1="128" x2="270" y2="148" stroke={strokeSecondary} strokeWidth="2.5" />
        </>
      )}

      {type === 'outrigger-relocation' && (
        <>
          {/* Outrigger base diagram */}
          <rect x="130" y="92" width="100" height="24" stroke={strokePrimary} strokeWidth="1.6" />
          <line x1="130" y1="108" x2="72" y2="108" stroke={strokeSecondary} strokeWidth="2" />
          <line x1="230" y1="108" x2="288" y2="108" stroke={strokeSecondary} strokeWidth="2" />
          <line x1="78" y1="108" x2="78" y2="142" stroke={accent} strokeWidth="2" />
          <line x1="282" y1="108" x2="282" y2="142" stroke={accent} strokeWidth="2" />
          <rect x="54" y="142" width="48" height="6" fill={strokeSecondary} />
          <rect x="258" y="142" width="48" height="6" fill={strokeSecondary} />
          {/* Load vectors */}
          <path d="M180 28 V82" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M140 54 H220" stroke={soft} strokeWidth="1.4" />
          <circle cx="180" cy="54" r="14" stroke={strokeSecondary} strokeWidth="1.2" strokeDasharray="2 3" />
        </>
      )}

      {type === 'span-placement' && (
        <>
          {/* Bridge piers */}
          <path d="M72 148 V92 H102 V148" stroke={strokePrimary} strokeWidth="1.6" />
          <path d="M258 148 V92 H288 V148" stroke={strokePrimary} strokeWidth="1.6" />
          {/* Span girder being lowered */}
          <rect x="78" y="62" width="204" height="16" stroke={accent} strokeWidth="1.6" fill={soft} fillOpacity="0.16" />
          <line x1="126" y1="22" x2="126" y2="62" stroke={strokeSecondary} strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="234" y1="22" x2="234" y2="62" stroke={strokeSecondary} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="126" cy="22" r="3.5" fill={accent} />
          <circle cx="234" cy="22" r="3.5" fill={accent} />
          <line x1="87" y1="86" x2="273" y2="86" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="4 4" />
        </>
      )}

      {type === 'bay-handling' && (
        <>
          {/* Warehouse truss roof */}
          <path d="M36 44 L180 22 L324 44" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="36" y1="44" x2="324" y2="44" stroke={strokePrimary} strokeOpacity="0.3" />
          <line x1="36" y1="44" x2="36" y2="148" stroke={strokePrimary} strokeOpacity="0.3" />
          <line x1="324" y1="44" x2="324" y2="148" stroke={strokePrimary} strokeOpacity="0.3" />
          {/* Horizontal movement lane */}
          <line x1="68" y1="68" x2="292" y2="68" stroke={strokeSecondary} strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="136" y="88" width="88" height="40" stroke={accent} strokeWidth="1.5" fill={soft} fillOpacity="0.14" />
          <line x1="158" y1="68" x2="158" y2="88" stroke={strokePrimary} strokeWidth="1.3" />
          <line x1="202" y1="68" x2="202" y2="88" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="68" cy="68" r="3" fill={strokeSecondary} />
          <circle cx="292" cy="68" r="3" fill={strokeSecondary} />
        </>
      )}

      {type === 'anchor-positioning' && (
        <>
          {/* Plinth with anchor bolts */}
          <rect x="96" y="128" width="168" height="20" stroke={strokePrimary} strokeWidth="1.6" />
          <line x1="126" y1="116" x2="126" y2="128" stroke={accent} strokeWidth="2" />
          <line x1="234" y1="116" x2="234" y2="128" stroke={accent} strokeWidth="2" />
          {/* Descending machinery unit */}
          <rect x="114" y="58" width="132" height="44" stroke={strokePrimary} strokeWidth="1.8" fill={soft} fillOpacity="0.14" />
          <line x1="180" y1="18" x2="180" y2="58" stroke={strokeSecondary} strokeWidth="1.6" />
          {/* Precision alignment guides */}
          <line x1="126" y1="46" x2="126" y2="112" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="2 3" />
          <line x1="234" y1="46" x2="234" y2="112" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="180" cy="80" r="10" stroke={accent} strokeWidth="1.3" />
        </>
      )}
    </svg>
  );
};

export const MethodologyStageDiagram: React.FC<{ step: string }> = ({ step }) => (
  <svg viewBox="0 0 120 84" fill="none" className="w-24 h-16 shrink-0" aria-hidden="true">
    {step === '01' && (
      <>
        <rect x="12" y="14" width="96" height="56" stroke="#5B3758" strokeOpacity="0.3" strokeWidth="1.2" />
        <circle cx="42" cy="42" r="14" stroke="#94C9A4" strokeWidth="1.6" />
        <line x1="66" y1="34" x2="94" y2="34" stroke="#5B3758" strokeWidth="1.5" />
        <line x1="66" y1="44" x2="88" y2="44" stroke="#B64C6D" strokeWidth="1.5" />
        <line x1="66" y1="54" x2="94" y2="54" stroke="#5B3758" strokeOpacity="0.4" strokeWidth="1.2" />
        <circle cx="42" cy="42" r="3" fill="#F46A83" />
      </>
    )}
    {step === '02' && (
      <>
        <path d="M18 68 L52 20 L102 20" stroke="#5B3758" strokeWidth="1.6" />
        <path d="M36 68 A 30 30 0 0 1 60 40" stroke="#94C9A4" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="88" y1="20" x2="88" y2="58" stroke="#F46A83" strokeWidth="1.4" strokeDasharray="3 2" />
        <rect x="76" y="58" width="24" height="10" stroke="#B64C6D" strokeWidth="1.4" />
        <line x1="12" y1="68" x2="108" y2="68" stroke="#5B3758" strokeOpacity="0.3" />
      </>
    )}
    {step === '03' && (
      <>
        <circle cx="30" cy="42" r="12" stroke="#5B3758" strokeWidth="1.5" />
        <circle cx="90" cy="42" r="12" stroke="#94C9A4" strokeWidth="1.6" />
        <path d="M42 42 H78" stroke="#F46A83" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="60" cy="42" r="4" fill="#B64C6D" />
        <line x1="30" y1="22" x2="30" y2="14" stroke="#5B3758" strokeOpacity="0.4" />
        <line x1="90" y1="62" x2="90" y2="70" stroke="#94C9A4" />
      </>
    )}
    {step === '04' && (
      <>
        <line x1="60" y1="10" x2="60" y2="36" stroke="#5B3758" strokeWidth="1.6" />
        <path d="M60 36 L38 52 M60 36 L82 52" stroke="#94C9A4" strokeWidth="1.6" />
        <rect x="30" y="52" width="60" height="18" stroke="#5B3758" strokeWidth="1.6" fill="#F9ADA0" fillOpacity="0.2" />
        <line x1="18" y1="74" x2="102" y2="74" stroke="#F46A83" strokeWidth="1.8" />
        <circle cx="60" cy="36" r="3.5" fill="#F46A83" />
      </>
    )}
  </svg>
);
