import React, { useState } from 'react';
import { 
  Map as MapIcon, 
  Layers, 
  Maximize2, 
  ZoomIn, 
  Info, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  Download, 
  Sparkles, 
  ChevronRight,
  Compass,
  FileCheck
} from 'lucide-react';
import { NCERTChapter, SubjectName } from '../types';

interface VisualFigureItem {
  id: string;
  title: string;
  category: 'map' | 'diagram' | 'construction';
  subjectType: 'sst' | 'science' | 'math';
  chapterMatchKeywords: string[];
  caption: string;
  examMarkingTip: string;
  labels: { text: string; detail: string }[];
  renderSvg: (showLabels: boolean) => React.ReactNode;
}

// ---------------------------------------------------------------------------
// 1. SST MAPS: Maratha Swarajya, Soils of India, River Basins, 1857 Revolt
// ---------------------------------------------------------------------------

const SST_FIGURES: VisualFigureItem[] = [
  {
    id: 'sst-map-maratha',
    title: 'Historical Map: Chhatrapati Shivaji Maharaj’s Swarajya & Strategic Deccan Forts',
    category: 'map',
    subjectType: 'sst',
    chapterMatchKeywords: ['maratha', 'shivaji', 'swarajya', 'history', 'society'],
    caption: 'Official NCERT Cartographic representation of the core Swarajya territories in the Western Ghats (Sahyadri range), major capital hill-forts, coastal sea-forts, and southern expedition (Jinji).',
    examMarkingTip: 'In CBSE SST Map-pointing questions (2-3 Marks), correctly locate Raigad (Capital), Shivneri (Birthplace), and Sindhudurg (Naval Sea Fort) on the western coast of Maharashtra.',
    labels: [
      { text: 'Raigad Fort', detail: 'Capital of Maratha Swarajya & site of historic Coronation (Rajyabhisheka 1674 CE)' },
      { text: 'Shivneri Fort', detail: 'Birthplace of Chhatrapati Shivaji Maharaj near Junnar' },
      { text: 'Sindhudurg', detail: 'Impregnable naval sea-fort constructed on Kurte island off Malvan coast' },
      { text: 'Purandar Fort', detail: 'Site of historic 1665 Treaty between Shivaji Maharaj and Mirza Raja Jai Singh' },
      { text: 'Sinhagad Fort', detail: 'Strategic gateway fort recaptured by Tanaji Malusare in 1670 CE' },
      { text: 'Jinji Fortress', detail: 'Southern bastion in Tamil Nadu, crucial during the 27-year War of Independence' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 450" className="w-full h-auto select-none rounded-xl">
        <defs>
          <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f2b48" />
            <stop offset="100%" stopColor="#081a2e" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="swarajyaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
          </linearGradient>
          <pattern id="gridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#334155" strokeWidth="0.5" strokeOpacity="0.3" />
          </pattern>
        </defs>

        {/* Map Background Grids */}
        <rect width="700" height="450" fill="#0b1329" />
        <rect width="700" height="450" fill="url(#gridPattern)" />

        {/* Arabian Sea */}
        <path d="M 0 0 L 260 0 C 240 90, 210 180, 220 280 C 225 330, 235 400, 250 450 L 0 450 Z" fill="url(#seaGrad)" />
        <text x="50" y="240" fill="#38bdf8" fillOpacity="0.6" fontSize="16" fontWeight="bold" letterSpacing="4" transform="rotate(-70 50 240)">ARABIAN SEA</text>

        {/* Peninsular Landmass */}
        <path d="M 260 0 C 240 90, 210 180, 220 280 C 225 330, 235 400, 250 450 L 700 450 L 700 0 Z" fill="url(#landGrad)" stroke="#334155" strokeWidth="1.5" />

        {/* Sahyadri Western Ghats Mountain Range (Hachures) */}
        <path d="M 270 40 Q 240 180 250 290 Q 260 370 280 430" fill="none" stroke="#78350f" strokeWidth="18" strokeLinecap="round" strokeOpacity="0.3" strokeDasharray="4,6" />
        <text x="210" y="80" fill="#f59e0b" fillOpacity="0.7" fontSize="11" fontWeight="bold" letterSpacing="2" transform="rotate(78 210 80)">SAHYADRI RANGE (WESTERN GHATS)</text>

        {/* Swarajya Core Territory Shading */}
        <path d="M 255 100 C 310 95, 360 110, 390 150 C 410 190, 380 240, 340 270 C 290 280, 240 270, 235 230 C 230 180, 240 120, 255 100 Z" fill="url(#swarajyaGrad)" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6,4" />
        <text x="300" y="195" fill="#fef08a" fontSize="14" fontWeight="900" letterSpacing="2">MARATHA SWARAJYA</text>
        <text x="310" y="212" fill="#cbd5e1" fontSize="10" fontStyle="italic">(Core Territory c. 1674 CE)</text>

        {/* Neighboring Empires */}
        <text x="440" y="70" fill="#94a3b8" fontSize="13" fontWeight="bold" letterSpacing="1.5">MUGHAL EMPIRE (Deccan Subahs)</text>
        <path d="M 330 60 L 410 60" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,3" />

        <text x="430" y="360" fill="#94a3b8" fontSize="13" fontWeight="bold" letterSpacing="1.5">SULTANATE OF BIJAPUR (Adilshahi)</text>
        <path d="M 330 350 L 400 350" stroke="#a855f7" strokeWidth="2" strokeDasharray="3,3" />

        {/* Strategic Fort Markers */}
        {/* 1. Shivneri */}
        <g transform="translate(290, 115)">
          <polygon points="0,-8 7,5 -7,5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          {showLabels && (
            <g>
              <rect x="12" y="-12" width="110" height="22" rx="4" fill="#0f172a" fillOpacity="0.9" stroke="#fbbf24" strokeWidth="1" />
              <text x="18" y="3" fill="#fde68a" fontSize="10" fontWeight="bold">1. Shivneri Fort (Birth)</text>
            </g>
          )}
        </g>

        {/* 2. Raigad Capital */}
        <g transform="translate(265, 175)">
          <circle r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
          <polygon points="0,-5 4,4 -4,4" fill="#ffffff" />
          {showLabels && (
            <g>
              <rect x="-145" y="-14" width="135" height="28" rx="5" fill="#1e1b4b" fillOpacity="0.95" stroke="#ef4444" strokeWidth="1.5" />
              <text x="-138" y="-1" fill="#fca5a5" fontSize="11" fontWeight="900">2. RAIGAD (CAPITAL)</text>
              <text x="-138" y="10" fill="#cbd5e1" fontSize="8">Coronation 1674 CE</text>
            </g>
          )}
        </g>

        {/* 3. Sinhagad & Purandar */}
        <g transform="translate(330, 160)">
          <polygon points="0,-8 7,5 -7,5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          {showLabels && (
            <g>
              <rect x="12" y="-10" width="125" height="22" rx="4" fill="#0f172a" fillOpacity="0.9" stroke="#f59e0b" strokeWidth="1" />
              <text x="18" y="5" fill="#fed7aa" fontSize="10" fontWeight="bold">3. Sinhagad & Purandar</text>
            </g>
          )}
        </g>

        {/* 4. Pratapgad */}
        <g transform="translate(285, 210)">
          <polygon points="0,-7 6,4 -6,4" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          {showLabels && (
            <g>
              <text x="14" y="5" fill="#fef08a" fontSize="10" fontWeight="semibold">4. Pratapgad (Afzal Khan Battle)</text>
            </g>
          )}
        </g>

        {/* 5. Panhala */}
        <g transform="translate(295, 270)">
          <polygon points="0,-7 6,4 -6,4" fill="#fbbf24" stroke="#78350f" strokeWidth="1.5" />
          {showLabels && (
            <g>
              <text x="14" y="5" fill="#fef08a" fontSize="10" fontWeight="semibold">5. Panhala Fort (Southern Gateway)</text>
            </g>
          )}
        </g>

        {/* 6. Sindhudurg Naval Base */}
        <g transform="translate(232, 335)">
          <circle r="7" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 228 335 L 236 335 M 232 331 L 232 339" stroke="#ffffff" strokeWidth="1.5" />
          {showLabels && (
            <g>
              <rect x="-140" y="-10" width="130" height="22" rx="4" fill="#082f49" fillOpacity="0.95" stroke="#38bdf8" strokeWidth="1" />
              <text x="-132" y="5" fill="#7dd3fc" fontSize="10" fontWeight="bold">6. Sindhudurg Sea Fort</text>
            </g>
          )}
        </g>

        {/* Map Legend & Compass */}
        <g transform="translate(520, 220)">
          <rect width="165" height="190" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1.5" />
          <text x="15" y="24" fill="#f8fafc" fontSize="11" fontWeight="bold" letterSpacing="1">MAP LEGEND</text>
          <line x1="15" y1="32" x2="150" y2="32" stroke="#334155" strokeWidth="1" />
          
          <circle cx="25" cy="50" r="5" fill="#ef4444" stroke="#fff" strokeWidth="1" />
          <text x="40" y="54" fill="#e2e8f0" fontSize="9">Imperial Capital</text>

          <polygon points="25,66 30,76 20,76" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
          <text x="40" y="74" fill="#e2e8f0" fontSize="9">Strategic Hill-Fort</text>

          <circle cx="25" cy="92" r="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <text x="40" y="96" fill="#e2e8f0" fontSize="9">Maratha Naval Fort</text>

          <rect x="18" y="112" width="14" height="10" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="1" />
          <text x="40" y="120" fill="#e2e8f0" fontSize="9">Swarajya Boundary</text>

          {/* Compass Rose */}
          <g transform="translate(82, 160)">
            <circle r="16" fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <polygon points="0,-14 3,-3 0,0 -3,-3" fill="#ef4444" />
            <polygon points="0,14 3,3 0,0 -3,3" fill="#94a3b8" />
            <polygon points="14,0 3,3 0,0 3,-3" fill="#94a3b8" />
            <polygon points="-14,0 -3,3 0,0 -3,-3" fill="#94a3b8" />
            <text x="-3" y="-16" fill="#f8fafc" fontSize="8" fontWeight="bold">N</text>
          </g>
        </g>
      </svg>
    )
  },
  {
    id: 'sst-map-soils',
    title: 'Geographical Map: Major Soil Belts & Natural Resources of India',
    category: 'map',
    subjectType: 'sst',
    chapterMatchKeywords: ['resource', 'natural', 'soil', 'geography', 'land', 'water', 'environment'],
    caption: 'Official NCERT distribution of the 6 major Indian soil types: Alluvial (Plains), Black/Regur (Deccan Lava), Red & Yellow, Laterite, Arid, and Mountain soils.',
    examMarkingTip: 'In CBSE Class 8 Geography exams, remember: Black soil is formed from volcanic basalt and is ideal for cotton; Alluvial soil is brought down by Himalayan rivers and rich in potash.',
    labels: [
      { text: 'Alluvial Soil', detail: 'Indo-Gangetic & Brahmaputra plains; highly fertile, rich in potash and phosphoric acid' },
      { text: 'Black / Regur Soil', detail: 'Deccan lava plateau (Maharashtra, Gujarat, MP); rich in clay, holds moisture, ideal for cotton' },
      { text: 'Red and Yellow Soil', detail: 'Eastern and Southern Deccan; iron diffusion in crystalline metamorphic rocks' },
      { text: 'Laterite Soil', detail: 'Western Ghats & Odisha; result of intense tropical leaching with heavy rainfall' },
      { text: 'Arid Soil', detail: 'Western Rajasthan; sandy texture, saline nature, low humus, cultivated with irrigation' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 450" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="450" fill="#080f1e" />
        
        {/* Ocean Backgrounds */}
        <text x="80" y="320" fill="#0284c7" fillOpacity="0.4" fontSize="14" fontWeight="bold">ARABIAN SEA</text>
        <text x="520" y="320" fill="#0284c7" fillOpacity="0.4" fontSize="14" fontWeight="bold">BAY OF BENGAL</text>

        {/* Simplified India Continental Contour with Colored Soil Belts */}
        {/* 1. Mountain / Forest Soil (Himalayas - Deep Green) */}
        <path d="M 230 40 Q 350 20 480 70 L 490 100 Q 360 60 220 70 Z" fill="#166534" stroke="#22c55e" strokeWidth="1.5" />
        <text x="310" y="55" fill="#bbf7d0" fontSize="10" fontWeight="bold">Himalayan Mountain Soil</text>

        {/* 2. Alluvial Soil Belt (Indo-Gangetic Basin - Warm Amber Yellow) */}
        <path d="M 180 80 Q 330 85 490 110 L 510 160 Q 360 140 210 130 Z" fill="#b45309" fillOpacity="0.75" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="280" y="115" fill="#fef08a" fontSize="11" fontWeight="bold">Alluvial Soil Belt (Ganga-Brahmaputra)</text>

        {/* 3. Arid / Desert Soil (Rajasthan - Pale Sand Desert) */}
        <path d="M 140 100 L 210 100 L 200 160 L 130 150 Z" fill="#ca8a04" fillOpacity="0.85" stroke="#eab308" strokeWidth="1.5" />
        <text x="145" y="130" fill="#fef9c3" fontSize="9" fontWeight="bold">Arid Desert</text>

        {/* 4. Black / Regur Soil (Deccan Traps - Charcoal Indigo) */}
        <path d="M 210 150 Q 330 155 360 210 Q 340 280 260 270 Q 200 230 210 150 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="235" y="210" fill="#f1f5f9" fontSize="12" fontWeight="black">Black (Regur) Soil</text>
        <text x="250" y="225" fill="#cbd5e1" fontSize="9">Deccan Basalt Cotton Belt</text>

        {/* 5. Red & Yellow Soil (Eastern & Southern Peninsular) */}
        <path d="M 370 170 Q 480 180 470 280 Q 380 340 330 360 Q 320 290 370 170 Z" fill="#b91c1c" fillOpacity="0.65" stroke="#ef4444" strokeWidth="1.5" />
        <text x="380" y="255" fill="#fecaca" fontSize="11" fontWeight="bold">Red & Yellow Soil</text>

        {/* 6. Laterite Soil (Narrow coastal strip on Western Ghats) */}
        <path d="M 205 180 Q 220 270 240 360 L 230 365 Q 210 270 195 180 Z" fill="#ea580c" stroke="#fb923c" strokeWidth="1" />
        <text x="125" y="280" fill="#fdba74" fontSize="9" fontWeight="bold" transform="rotate(-75 125 280)">Laterite Strip (Leaching)</text>

        {/* Soil Conservation Techniques Box */}
        {showLabels && (
          <g transform="translate(480, 40)">
            <rect width="200" height="175" rx="8" fill="#0f172a" fillOpacity="0.95" stroke="#334155" strokeWidth="1.5" />
            <text x="12" y="22" fill="#f8fafc" fontSize="11" fontWeight="bold">NCERT SOIL CONSERVATION</text>
            <line x1="12" y1="30" x2="188" y2="30" stroke="#334155" strokeWidth="1" />

            <g transform="translate(12, 45)">
              <text x="0" y="0" fill="#f59e0b" fontSize="9" fontWeight="bold">• Mulching:</text>
              <text x="0" y="11" fill="#94a3b8" fontSize="8">Covering bare soil with organic straw</text>

              <text x="0" y="28" fill="#f59e0b" fontSize="9" fontWeight="bold">• Contour Barriers:</text>
              <text x="0" y="39" fill="#94a3b8" fontSize="8">Stones & grass barriers along slope</text>

              <text x="0" y="56" fill="#f59e0b" fontSize="9" fontWeight="bold">• Terrace Farming:</text>
              <text x="0" y="67" fill="#94a3b8" fontSize="8">Stepped flat terraces reduce runoff</text>

              <text x="0" y="84" fill="#f59e0b" fontSize="9" fontWeight="bold">• Shelter Belts:</text>
              <text x="0" y="95" fill="#94a3b8" fontSize="8">Dense tree rows check wind erosion</text>
            </g>
          </g>
        )}

        {/* Legend */}
        <g transform="translate(30, 360)">
          <rect width="320" height="70" rx="8" fill="#0f172a" fillOpacity="0.9" stroke="#334155" strokeWidth="1" />
          <text x="12" y="18" fill="#cbd5e1" fontSize="9" fontWeight="bold">CBSE Soil Legend:</text>
          <circle cx="20" cy="35" r="5" fill="#b45309" />
          <text x="32" y="38" fill="#e2e8f0" fontSize="8">Alluvial</text>
          <circle cx="95" cy="35" r="5" fill="#334155" stroke="#94a3b8" />
          <text x="107" y="38" fill="#e2e8f0" fontSize="8">Black (Cotton)</text>
          <circle cx="190" cy="35" r="5" fill="#b91c1c" />
          <text x="202" y="38" fill="#e2e8f0" fontSize="8">Red & Yellow</text>

          <circle cx="20" cy="52" r="5" fill="#ea580c" />
          <text x="32" y="55" fill="#e2e8f0" fontSize="8">Laterite</text>
          <circle cx="95" cy="52" r="5" fill="#ca8a04" />
          <text x="107" y="55" fill="#e2e8f0" fontSize="8">Arid</text>
          <circle cx="190" cy="52" r="5" fill="#166534" />
          <text x="202" y="55" fill="#e2e8f0" fontSize="8">Himalayan</text>
        </g>
      </svg>
    )
  }
];

// ---------------------------------------------------------------------------
// 2. SCIENCE DIAGRAMS: Force & Pressure, Friction, Ray Optics, Cell, Flame
// ---------------------------------------------------------------------------

const SCIENCE_FIGURES: VisualFigureItem[] = [
  {
    id: 'sci-diag-force-pressure',
    title: 'Scientific Diagram: Force Vectors & Hydrostatic Liquid Pressure ($P = h\\rho g$)',
    category: 'diagram',
    subjectType: 'science',
    chapterMatchKeywords: ['force', 'pressure', 'liquid', 'physics', 'curiosity'],
    caption: 'Free-body force vector resolution and demonstration that liquid pressure acts equally in all directions and increases proportionally with depth.',
    examMarkingTip: 'Always draw arrows showing normal reaction force pointing upwards perpendicularly ($F_N$), weight acting downwards ($W=mg$), and label pressure increasing with depth in liquids.',
    labels: [
      { text: 'Normal Force (Fn)', detail: 'Contact force exerted perpendicularly by the supporting surface' },
      { text: 'Gravitational Force (Fg)', detail: 'Non-contact attractive force acting downwards through center of gravity' },
      { text: 'Applied Force (F)', detail: 'Push or pull causing velocity or directional change' },
      { text: 'Frictional Force (f)', detail: 'Opposes relative sliding motion between contact surfaces' },
      { text: 'Depth-Dependent Pressure', detail: 'Liquid pressure formula $P = \\rho \\cdot g \\cdot h$' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 420" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="420" fill="#090d16" />
        
        {/* Left Half: Free Body Diagram */}
        <g transform="translate(60, 40)">
          <rect width="260" height="340" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#38bdf8" fontSize="13" fontWeight="bold">Part A: Free Body Force Vectors</text>
          
          {/* Surface Floor */}
          <line x1="30" y1="260" x2="230" y2="260" stroke="#64748b" strokeWidth="3" />
          {/* Surface Hatching */}
          {[40, 60, 80, 100, 120, 140, 160, 180, 200, 220].map((x, i) => (
            <line key={i} x1={x} y1="260" x2={x - 10} y2="275" stroke="#475569" strokeWidth="1.5" />
          ))}

          {/* Block */}
          <rect x="80" y="160" width="100" height="100" rx="4" fill="#3b82f6" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="2" />
          <text x="115" y="215" fill="#ffffff" fontSize="14" fontWeight="bold">Mass m</text>

          {/* Vector Arrows */}
          {/* Normal Force Upward */}
          <line x1="130" y1="160" x2="130" y2="70" stroke="#22c55e" strokeWidth="3" markerEnd="url(#arrowUp)" />
          <polygon points="130,60 124,75 136,75" fill="#22c55e" />
          <text x="140" y="85" fill="#4ade80" fontSize="11" fontWeight="bold">F_N (Normal)</text>

          {/* Gravity Downward */}
          <line x1="130" y1="260" x2="130" y2="335" stroke="#ef4444" strokeWidth="3" />
          <polygon points="130,345 124,330 136,330" fill="#ef4444" />
          <text x="140" y="325" fill="#f87171" fontSize="11" fontWeight="bold">F_g (mg Gravity)</text>

          {/* Applied Force Right */}
          <line x1="180" y1="210" x2="245" y2="210" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="255,210 240,204 240,216" fill="#f59e0b" />
          <text x="185" y="195" fill="#fbbf24" fontSize="11" fontWeight="bold">F_Applied →</text>

          {/* Friction Left */}
          <line x1="80" y1="258" x2="25" y2="258" stroke="#a855f7" strokeWidth="3" />
          <polygon points="15,258 30,252 30,264" fill="#a855f7" />
          <text x="25" y="245" fill="#c084fc" fontSize="11" fontWeight="bold">← f_friction</text>
        </g>

        {/* Right Half: Hydrostatic Liquid Pressure Column */}
        <g transform="translate(360, 40)">
          <rect width="280" height="340" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#38bdf8" fontSize="13" fontWeight="bold">Part B: Liquid Pressure vs Depth</text>

          {/* Cylinder Jar with Water */}
          <rect x="50" y="60" width="120" height="230" rx="4" fill="#0284c7" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
          
          {/* Water Surface */}
          <path d="M 50 85 Q 80 80 110 85 Q 140 90 170 85" stroke="#38bdf8" strokeWidth="2" fill="none" />
          <text x="60" y="80" fill="#7dd3fc" fontSize="9">Water Surface</text>

          {/* Three Holes with Water Jets */}
          {/* Hole 1: Shallow depth (Weak stream) */}
          <circle cx="170" cy="110" r="3.5" fill="#ef4444" />
          <path d="M 170 110 Q 195 112 205 290" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,2" />
          <text x="180" y="105" fill="#cbd5e1" fontSize="8">Low Depth h1 (Low P)</text>

          {/* Hole 2: Mid depth (Medium stream) */}
          <circle cx="170" cy="170" r="3.5" fill="#f59e0b" />
          <path d="M 170 170 Q 220 175 235 290" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3,2" />
          <text x="180" y="165" fill="#cbd5e1" fontSize="8">Mid Depth h2</text>

          {/* Hole 3: Deepest (Strongest, farthest jet stream) */}
          <circle cx="170" cy="245" r="3.5" fill="#22c55e" />
          <path d="M 170 245 Q 255 250 268 290" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <text x="180" y="240" fill="#4ade80" fontSize="9" fontWeight="bold">Max Depth h3 (Max P!)</text>

          {/* Ground Basin */}
          <line x1="30" y1="290" x2="270" y2="290" stroke="#64748b" strokeWidth="2" />

          {/* Formula Callout */}
          <rect x="25" y="300" width="230" height="28" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
          <text x="35" y="318" fill="#38bdf8" fontSize="11" fontWeight="bold">Formula: P = h · ρ · g  (P ∝ depth h)</text>
        </g>
      </svg>
    )
  },
  {
    id: 'sci-diag-ray-optics',
    title: 'Scientific Diagram: Ray Optics & Laws of Reflection (\\angle i = \\angle r)',
    category: 'diagram',
    subjectType: 'science',
    chapterMatchKeywords: ['light', 'reflection', 'mirror', 'optics', 'lens', 'curiosity'],
    caption: 'Ray diagram demonstrating the first and second laws of reflection on a plane mirror, normal line at 90°, and virtual image formation with lateral inversion.',
    examMarkingTip: 'In CBSE Class 8 Science Light chapters, draw arrowheads on both the incident ray and reflected ray. The angle of incidence is ALWAYS measured from the Normal, NOT the mirror surface.',
    labels: [
      { text: 'Incident Ray', detail: 'Ray of light approaching the reflecting boundary surface' },
      { text: 'Reflected Ray', detail: 'Ray bouncing off the boundary back into the initial medium' },
      { text: 'Normal Line (90°)', detail: 'Imaginary perpendicular line erected at point of incidence O' },
      { text: 'Angle of Incidence (i)', detail: 'Angle formed between Incident Ray and the Normal' },
      { text: 'Angle of Reflection (r)', detail: 'Angle formed between Reflected Ray and Normal (i = r)' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 400" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="400" fill="#080f1e" />

        {/* Plane Mirror Base */}
        <line x1="100" y1="260" x2="600" y2="260" stroke="#38bdf8" strokeWidth="4" />
        {/* Silvered Backing Hatches */}
        {[120, 150, 180, 210, 240, 270, 300, 330, 360, 390, 420, 450, 480, 510, 540, 570].map((x, i) => (
          <line key={i} x1={x} y1="260" x2={x - 12} y2="280" stroke="#475569" strokeWidth="2" />
        ))}
        <text x="520" y="250" fill="#38bdf8" fontSize="11" fontWeight="bold">Plane Mirror (M M')</text>
        <text x="505" y="295" fill="#64748b" fontSize="9">Silvered Backing</text>

        {/* Point of Incidence O */}
        <circle cx="350" cy="260" r="4" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
        <text x="345" y="280" fill="#fde047" fontSize="12" fontWeight="bold">O (Point of Incidence)</text>

        {/* Normal Line (Perpendicular) */}
        <line x1="350" y1="60" x2="350" y2="260" stroke="#ef4444" strokeWidth="2" strokeDasharray="6,4" />
        <text x="358" y="80" fill="#f87171" fontSize="12" fontWeight="bold">N (Normal 90°)</text>

        {/* 90 degree indicator */}
        <rect x="350" y="240" width="18" height="20" fill="none" stroke="#ef4444" strokeWidth="1.5" />

        {/* Incident Ray (Yellow, Angle 45°) */}
        <line x1="150" y1="60" x2="350" y2="260" stroke="#fbbf24" strokeWidth="3" />
        {/* Arrow on Incident Ray */}
        <polygon points="250,160 235,150 245,140" fill="#fbbf24" />
        <text x="140" y="50" fill="#fde047" fontSize="12" fontWeight="bold">Incident Ray (A)</text>

        {/* Reflected Ray (Emerald, Angle 45°) */}
        <line x1="350" y1="260" x2="550" y2="60" stroke="#22c55e" strokeWidth="3" />
        {/* Arrow on Reflected Ray */}
        <polygon points="450,160 455,140 465,150" fill="#22c55e" />
        <text x="540" y="50" fill="#4ade80" fontSize="12" fontWeight="bold">Reflected Ray (B)</text>

        {/* Arc for Angle of Incidence (i) */}
        <path d="M 315 225 A 50 50 0 0 1 350 210" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <text x="315" y="200" fill="#fde047" fontSize="14" fontWeight="black">∠i</text>

        {/* Arc for Angle of Reflection (r) */}
        <path d="M 350 210 A 50 50 0 0 1 385 225" fill="none" stroke="#22c55e" strokeWidth="2" />
        <text x="365" y="200" fill="#4ade80" fontSize="14" fontWeight="black">∠r</text>

        {/* NCERT Reflection Law Callout */}
        <g transform="translate(100, 315)">
          <rect width="500" height="60" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="20" y="25" fill="#facc15" fontSize="12" fontWeight="bold">
            1st Law: ∠i = ∠r (Angle of Incidence equals Angle of Reflection)
          </text>
          <text x="20" y="45" fill="#94a3b8" fontSize="11">
            2nd Law: Incident ray, reflected ray, and normal at point of incidence ALL lie in the SAME geometric plane.
          </text>
        </g>
      </svg>
    )
  },
  {
    id: 'sci-diag-plant-animal-cell',
    title: 'Scientific Diagram: Plant Cell vs Animal Cell Comparative Architecture',
    category: 'diagram',
    subjectType: 'science',
    chapterMatchKeywords: ['cell', 'structure', 'biology', 'living', 'curiosity'],
    caption: 'Comparative cytological diagram highlighting distinctive plant organelle structures (Cell Wall, Chloroplasts, Large Central Vacuole) vs Animal Cell.',
    examMarkingTip: 'In CBSE Class 8 examinations, 3 major differences are mandatory: (1) Plant cell has rigid cellulose cell wall, animal cell has only cell membrane; (2) Plant cell has chloroplasts with chlorophyll; (3) Plant cell has one massive central vacuole.',
    labels: [
      { text: 'Cell Wall', detail: 'Rigid protective outer cellulose boundary present ONLY in plant cells' },
      { text: 'Chloroplasts', detail: 'Green plastids containing chlorophyll for photosynthesis in plants' },
      { text: 'Central Vacuole', detail: 'Massive single vacuole maintaining plant cell turgidity' },
      { text: 'Nucleus', detail: 'Control center containing chromosomes and hereditary DNA' },
      { text: 'Mitochondria', detail: 'Powerhouse of the cell synthesizing cellular ATP energy' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 400" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="400" fill="#090d16" />

        {/* Left: Plant Cell (Hexagonal/Rectangular Rigid) */}
        <g transform="translate(50, 40)">
          <rect width="280" height="320" rx="10" fill="#0f172a" stroke="#166534" strokeWidth="2" />
          <text x="20" y="28" fill="#4ade80" fontSize="13" fontWeight="bold">Plant Cell (Rigid Polygonal)</text>

          {/* Outer Cell Wall (Thick Green) */}
          <polygon points="40,60 240,60 260,180 240,280 40,280 20,180" fill="#14532d" fillOpacity="0.4" stroke="#22c55e" strokeWidth="6" strokeLinejoin="round" />
          {/* Inner Plasma Membrane */}
          <polygon points="45,65 235,65 253,180 235,275 45,275 27,180" fill="#1e293b" stroke="#86efac" strokeWidth="1.5" />

          {/* Massive Central Vacuole */}
          <ellipse cx="150" cy="180" rx="65" ry="55" fill="#0284c7" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="110" y="185" fill="#7dd3fc" fontSize="10" fontWeight="bold">Large Central Vacuole</text>

          {/* Chloroplasts */}
          <ellipse cx="75" cy="105" rx="14" ry="8" fill="#15803d" stroke="#4ade80" strokeWidth="1" transform="rotate(-20 75 105)" />
          <ellipse cx="215" cy="115" rx="14" ry="8" fill="#15803d" stroke="#4ade80" strokeWidth="1" transform="rotate(25 215 115)" />
          <ellipse cx="80" cy="245" rx="14" ry="8" fill="#15803d" stroke="#4ade80" strokeWidth="1" transform="rotate(15 80 245)" />
          <text x="45" y="95" fill="#86efac" fontSize="9" fontWeight="bold">Chloroplasts</text>

          {/* Peripheral Nucleus */}
          <circle cx="80" cy="165" r="22" fill="#7c3aed" fillOpacity="0.5" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="80" cy="165" r="7" fill="#c084fc" />
          <text x="60" y="195" fill="#e9d5ff" fontSize="9">Nucleus</text>
        </g>

        {/* Right: Animal Cell (Irregular Spherical) */}
        <g transform="translate(370, 40)">
          <rect width="280" height="320" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="28" fill="#f43f5e" fontSize="13" fontWeight="bold">Animal Cell (Spherical/Irregular)</text>

          {/* Flexible Plasma Membrane Only (NO Cell Wall) */}
          <path d="M 50 160 C 40 80, 120 50, 190 70 C 260 90, 260 210, 220 260 C 180 300, 80 270, 50 160 Z" fill="#1e1b4b" fillOpacity="0.4" stroke="#fb7185" strokeWidth="2.5" />
          <text x="180" y="90" fill="#fda4af" fontSize="9" fontWeight="bold">Plasma Membrane</text>

          {/* Centered Nucleus */}
          <circle cx="150" cy="170" r="28" fill="#7c3aed" fillOpacity="0.5" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="150" cy="170" r="9" fill="#c084fc" />
          <text x="130" y="174" fill="#f3e8ff" fontSize="10" fontWeight="bold">Nucleus</text>

          {/* Small Scattered Vacuoles */}
          <circle cx="90" cy="120" r="8" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1" />
          <circle cx="210" cy="220" r="7" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1" />
          <text x="75" y="105" fill="#7dd3fc" fontSize="8">Small Vacuole</text>

          {/* Mitochondria */}
          <ellipse cx="100" cy="220" rx="16" ry="9" fill="#dc2626" fillOpacity="0.6" stroke="#f87171" strokeWidth="1" transform="rotate(-30 100 220)" />
          <ellipse cx="205" cy="130" rx="16" ry="9" fill="#dc2626" fillOpacity="0.6" stroke="#f87171" strokeWidth="1" transform="rotate(40 205 130)" />
          <text x="75" y="245" fill="#fca5a5" fontSize="8">Mitochondria</text>

          {/* Red Flag Badge */}
          <rect x="25" y="275" width="230" height="24" rx="4" fill="#881337" fillOpacity="0.5" stroke="#f43f5e" strokeWidth="1" />
          <text x="35" y="291" fill="#fecdd3" fontSize="9" fontWeight="bold">NO Cell Wall • NO Chloroplasts</text>
        </g>
      </svg>
    )
  }
];

// ---------------------------------------------------------------------------
// 3. MATH CONSTRUCTED FIGURES: Pythagorean Triplet Dissection, Odd Square, Cubes
// ---------------------------------------------------------------------------

const MATH_FIGURES: VisualFigureItem[] = [
  {
    id: 'math-fig-pythagorean-triplet',
    title: 'Mathematical Construction: Geometric Square Dissection of Pythagorean Triplet ($a^2 + b^2 = c^2$)',
    category: 'construction',
    subjectType: 'math',
    chapterMatchKeywords: ['square', 'cube', 'ganita', 'prakash', 'triplet', 'mathematics'],
    caption: 'Official NCERT Ganita Prakash geometric construction demonstrating that the area of the square erected on the hypotenuse ($c=17$) equals the sum of the square areas on the other two legs ($a=8, b=15$).',
    examMarkingTip: 'In CBSE Class 8 Ganita Prakash, the algebraic formula for generating any Pythagorean triplet from integer m > 1 is: 2m, m² - 1, m² + 1. For m=4: 2(4)=8, 4²-1=15, 4²+1=17.',
    labels: [
      { text: 'Leg a = 8 cm', detail: 'Area of square on leg a is 8² = 64 cm²' },
      { text: 'Leg b = 15 cm', detail: 'Area of square on leg b is 15² = 225 cm²' },
      { text: 'Hypotenuse c = 17 cm', detail: 'Area of square on hypotenuse c is 17² = 289 cm²' },
      { text: 'Pythagorean Equality', detail: '64 + 225 = 289 (Exact geometric equivalence)' },
      { text: 'General Triplet Identity', detail: '(2m)² + (m² - 1)² = (m² + 1)²' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 450" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="450" fill="#080e1a" />

        {/* Triplet Formula Header Bar */}
        <g transform="translate(50, 20)">
          <rect width="600" height="42" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="25" y="26" fill="#f59e0b" fontSize="13" fontWeight="bold">
            Pythagorean Triplet: (2m, m² - 1, m² + 1) → For m = 4: (8, 15, 17)
          </text>
          <text x="440" y="26" fill="#10b981" fontSize="13" fontWeight="black">
            8² + 15² = 64 + 225 = 289 = 17²
          </text>
        </g>

        {/* Central Triangle & Squares Construction */}
        <g transform="translate(180, 100)">
          {/* Square on Leg a (Left: 80x80 scaled) */}
          <rect x="-80" y="100" width="80" height="150" fill="#3b82f6" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="2" />
          {/* Internal Grid Lines to represent units */}
          {[1, 2, 3].map(i => (
            <line key={`h-${i}`} x1="-80" y1={100 + i * 37.5} x2="0" y2={100 + i * 37.5} stroke="#3b82f6" strokeWidth="0.5" strokeOpacity="0.4" />
          ))}
          <text x="-65" y="175" fill="#93c5fd" fontSize="12" fontWeight="bold">Area a²</text>
          <text x="-70" y="195" fill="#60a5fa" fontSize="14" fontWeight="black">64 cm²</text>
          <text x="-50" y="215" fill="#cbd5e1" fontSize="10">(8 × 8)</text>

          {/* Square on Leg b (Bottom: 180x180 scaled) */}
          <rect x="0" y="250" width="180" height="90" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="2" />
          <text x="55" y="295" fill="#a7f3d0" fontSize="12" fontWeight="bold">Area b²</text>
          <text x="45" y="315" fill="#34d399" fontSize="14" fontWeight="black">225 cm²</text>
          <text x="65" y="330" fill="#cbd5e1" fontSize="10">(15 × 15)</text>

          {/* The Central Right-Angled Triangle ABC */}
          <polygon points="0,100 0,250 180,250" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="2.5" />
          {/* Right Angle Symbol at (0, 250) */}
          <rect x="0" y="235" width="15" height="15" fill="none" stroke="#ffffff" strokeWidth="1.5" />

          {/* Vertex Labels */}
          <circle cx="0" cy="100" r="4" fill="#fbbf24" />
          <text x="-18" y="95" fill="#fde047" fontSize="12" fontWeight="bold">A</text>

          <circle cx="0" cy="250" r="4" fill="#fbbf24" />
          <text x="-18" y="260" fill="#fde047" fontSize="12" fontWeight="bold">C (90°)</text>

          <circle cx="180" cy="250" r="4" fill="#fbbf24" />
          <text x="190" y="260" fill="#fde047" fontSize="12" fontWeight="bold">B</text>

          {/* Side Dimension Labels */}
          <text x="6" y="180" fill="#fde047" fontSize="11" fontWeight="bold">a = 8</text>
          <text x="80" y="242" fill="#fde047" fontSize="11" fontWeight="bold">b = 15</text>

          {/* Square on Hypotenuse c (Rotated along hypotenuse AB) */}
          <g transform="translate(0, 100) rotate(-39.8)">
            <rect x="0" y="-140" width="198" height="140" fill="#8b5cf6" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="2" strokeDasharray="5,3" />
            <text x="60" y="-80" fill="#ddd6fe" fontSize="13" fontWeight="bold">Hypotenuse Square c²</text>
            <text x="85" y="-60" fill="#c4b5fd" fontSize="15" fontWeight="black">289 cm²</text>
            <text x="95" y="-40" fill="#e2e8f0" fontSize="11">(17 × 17)</text>
          </g>
          <text x="100" y="165" fill="#c4b5fd" fontSize="12" fontWeight="bold">c = 17</text>
        </g>

        {/* Right Info Box */}
        {showLabels && (
          <g transform="translate(480, 220)">
            <rect width="180" height="160" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <text x="15" y="24" fill="#f8fafc" fontSize="11" fontWeight="bold">NCERT EQUATION</text>
            <line x1="15" y1="32" x2="165" y2="32" stroke="#334155" strokeWidth="1" />

            <g transform="translate(15, 50)">
              <text x="0" y="0" fill="#60a5fa" fontSize="11" fontWeight="bold">Area(a) = 8² = 64</text>
              <text x="0" y="22" fill="#34d399" fontSize="11" fontWeight="bold">Area(b) = 15² = 225</text>
              <line x1="0" y1="32" x2="140" y2="32" stroke="#475569" strokeWidth="1" />
              <text x="0" y="50" fill="#a78bfa" fontSize="12" fontWeight="black">Sum = 289 = 17²</text>
              <text x="0" y="70" fill="#38bdf8" fontSize="10" fontStyle="italic">Q.E.D. Proof Validated</text>
            </g>
          </g>
        )}
      </svg>
    )
  },
  {
    id: 'math-fig-odd-numbers-square',
    title: 'Mathematical Construction: Consecutive Odd Numbers L-Gnomons Square Proof',
    category: 'construction',
    subjectType: 'math',
    chapterMatchKeywords: ['square', 'odd', 'gnomon', 'pattern', 'mathematics', 'ganita'],
    caption: 'Visual algebraic proof showing that the sum of the first n consecutive odd natural numbers always equals n²: 1 + 3 + 5 + 7 + ... + (2n - 1) = n².',
    examMarkingTip: 'To find if a number is a perfect square, subtract successive odd numbers 1, 3, 5, 7, ... from it until you reach 0. The number of subtractions performed is the exact square root!',
    labels: [
      { text: 'Layer 1 (1)', detail: 'Single unit square in the top-left corner: 1 = 1²' },
      { text: 'Layer 2 (+3)', detail: 'L-shaped border of 3 tiles wrapped around Layer 1: 1 + 3 = 4 = 2²' },
      { text: 'Layer 3 (+5)', detail: 'L-shaped border of 5 tiles wrapped around: 1 + 3 + 5 = 9 = 3²' },
      { text: 'Layer 4 (+7)', detail: 'L-shaped border of 7 tiles wrapped around: 1 + 3 + 5 + 7 = 16 = 4²' },
      { text: 'Layer 5 (+9)', detail: 'L-shaped border of 9 tiles wrapped around: 1 + 3 + 5 + 7 + 9 = 25 = 5²' }
    ],
    renderSvg: (showLabels) => (
      <svg viewBox="0 0 700 400" className="w-full h-auto select-none rounded-xl">
        <rect width="700" height="400" fill="#090e1a" />

        {/* Left Side: Nested Colored Gnomons */}
        <g transform="translate(60, 50)">
          {/* Unit size = 45px */}
          {/* 5x5 Grid Background */}
          {/* Layer 5 (Cyan: 9 tiles) */}
          <path d="M 0 180 L 225 180 L 225 225 L 0 225 Z" fill="#06b6d4" fillOpacity="0.4" stroke="#22d3ee" strokeWidth="1.5" />
          <path d="M 180 0 L 225 0 L 225 180 L 180 180 Z" fill="#06b6d4" fillOpacity="0.4" stroke="#22d3ee" strokeWidth="1.5" />

          {/* Layer 4 (Violet: 7 tiles) */}
          <path d="M 0 135 L 180 135 L 180 180 L 0 180 Z" fill="#8b5cf6" fillOpacity="0.45" stroke="#a78bfa" strokeWidth="1.5" />
          <path d="M 135 0 L 180 0 L 180 135 L 135 135 Z" fill="#8b5cf6" fillOpacity="0.45" stroke="#a78bfa" strokeWidth="1.5" />

          {/* Layer 3 (Emerald: 5 tiles) */}
          <path d="M 0 90 L 135 90 L 135 135 L 0 135 Z" fill="#10b981" fillOpacity="0.5" stroke="#34d399" strokeWidth="1.5" />
          <path d="M 90 0 L 135 0 L 135 90 L 90 90 Z" fill="#10b981" fillOpacity="0.5" stroke="#34d399" strokeWidth="1.5" />

          {/* Layer 2 (Amber: 3 tiles) */}
          <path d="M 0 45 L 90 45 L 90 90 L 0 90 Z" fill="#f59e0b" fillOpacity="0.6" stroke="#fbbf24" strokeWidth="1.5" />
          <path d="M 45 0 L 90 0 L 90 45 L 45 45 Z" fill="#f59e0b" fillOpacity="0.6" stroke="#fbbf24" strokeWidth="1.5" />

          {/* Layer 1 (Red: 1 central tile) */}
          <rect x="0" y="0" width="45" height="45" fill="#ef4444" stroke="#f87171" strokeWidth="2" />
          <text x="18" y="28" fill="#ffffff" fontSize="14" fontWeight="black">1</text>

          {/* Tile Grid Gridlines */}
          {[45, 90, 135, 180].map(p => (
            <React.Fragment key={p}>
              <line x1={p} y1="0" x2={p} y2="225" stroke="#334155" strokeWidth="0.5" />
              <line x1="0" y1={p} x2="225" y2={p} stroke="#334155" strokeWidth="0.5" />
            </React.Fragment>
          ))}
        </g>

        {/* Right Side: Step-by-Step Mathematical Accumulation */}
        <g transform="translate(340, 50)">
          <rect width="310" height="290" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#38bdf8" fontSize="13" fontWeight="bold">Successive Odd Number Summations</text>
          
          <g transform="translate(20, 55)" className="space-y-4">
            {/* Step 1 */}
            <g transform="translate(0, 0)">
              <circle cx="8" cy="8" r="6" fill="#ef4444" />
              <text x="22" y="12" fill="#f87171" fontSize="11" fontWeight="bold">n = 1:  1 = 1² = 1</text>
            </g>

            {/* Step 2 */}
            <g transform="translate(0, 35)">
              <circle cx="8" cy="8" r="6" fill="#f59e0b" />
              <text x="22" y="12" fill="#fbbf24" fontSize="11" fontWeight="bold">n = 2:  1 + 3 = 2² = 4</text>
            </g>

            {/* Step 3 */}
            <g transform="translate(0, 70)">
              <circle cx="8" cy="8" r="6" fill="#10b981" />
              <text x="22" y="12" fill="#34d399" fontSize="11" fontWeight="bold">n = 3:  1 + 3 + 5 = 3² = 9</text>
            </g>

            {/* Step 4 */}
            <g transform="translate(0, 105)">
              <circle cx="8" cy="8" r="6" fill="#8b5cf6" />
              <text x="22" y="12" fill="#a78bfa" fontSize="11" fontWeight="bold">n = 4:  1 + 3 + 5 + 7 = 4² = 16</text>
            </g>

            {/* Step 5 */}
            <g transform="translate(0, 140)">
              <circle cx="8" cy="8" r="6" fill="#06b6d4" />
              <text x="22" y="12" fill="#22d3ee" fontSize="11" fontWeight="bold">n = 5:  1 + 3 + 5 + 7 + 9 = 5² = 25</text>
            </g>

            {/* General Formula */}
            <g transform="translate(0, 185)">
              <rect width="270" height="36" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
              <text x="12" y="23" fill="#fde047" fontSize="12" fontWeight="black">
                Formula: ∑ (2k - 1) = n²  [k = 1 to n]
              </text>
            </g>
          </g>
        </g>
      </svg>
    )
  }
];

export const ALL_VISUAL_FIGURES: VisualFigureItem[] = [
  ...SST_FIGURES,
  ...SCIENCE_FIGURES,
  ...MATH_FIGURES
];

interface ChapterVisualFiguresProps {
  chapter: NCERTChapter;
  onAskTutor?: (prompt: string) => void;
}

export const ChapterVisualFigures: React.FC<ChapterVisualFiguresProps> = ({
  chapter,
  onAskTutor
}) => {
  // Determine relevant figures for this chapter with strict subject confinement
  const relevantFigures = React.useMemo(() => {
    const titleLower = chapter.title.toLowerCase();
    const subLower = chapter.subject.toLowerCase();

    let targetType: 'sst' | 'science' | 'math' | null = null;
    if (subLower.includes('social') || subLower.includes('history') || subLower.includes('geography') || subLower.includes('civics') || subLower.includes('political')) {
      targetType = 'sst';
    } else if (!subLower.includes('social') && (subLower.includes('science') || subLower.includes('physics') || subLower.includes('bio') || subLower.includes('chem'))) {
      targetType = 'science';
    } else if (subLower.includes('math')) {
      targetType = 'math';
    }

    if (!targetType) return [];

    const subjectPool = ALL_VISUAL_FIGURES.filter(fig => fig.subjectType === targetType);
    const keywordMatches = subjectPool.filter(fig => fig.chapterMatchKeywords.some(kw => titleLower.includes(kw)));

    if (keywordMatches.length > 0) return keywordMatches;
    return subjectPool;
  }, [chapter]);

  const [activeFigureIndex, setActiveFigureIndex] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);

  // Reset active figure when chapter changes
  React.useEffect(() => {
    setActiveFigureIndex(0);
  }, [chapter.id]);

  const activeFigure = relevantFigures[activeFigureIndex] || relevantFigures[0];

  if (!activeFigure) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl space-y-0">
      {/* Visual Header Ribbon */}
      <div className="bg-slate-950/80 p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            {activeFigure.category === 'map' ? (
              <MapIcon className="w-4 h-4" />
            ) : activeFigure.category === 'diagram' ? (
              <Layers className="w-4 h-4" />
            ) : (
              <Compass className="w-4 h-4" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                {activeFigure.category === 'map'
                  ? 'Official NCERT Cartographic Map'
                  : activeFigure.category === 'diagram'
                  ? 'Scientific Diagram with Ray / Force Vectors'
                  : 'Precision Geometrical & Algebraic Construction'}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold border border-slate-700">
                CBSE High-Yield
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-white mt-0.5">
              {activeFigure.title}
            </h4>
          </div>
        </div>

        {/* Multi-Figure Switcher Tabs if multiple available */}
        {relevantFigures.length > 1 && (
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start sm:self-auto overflow-x-auto">
            {relevantFigures.map((fig, idx) => (
              <button
                key={fig.id}
                onClick={() => setActiveFigureIndex(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  idx === activeFigureIndex
                    ? 'bg-amber-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {fig.category === 'map' ? '🗺️ Map' : fig.category === 'diagram' ? '🔬 Diagram' : '📐 Construction'} {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SVG Canvas Container */}
      <div className="p-4 sm:p-6 bg-slate-950/60 relative">
        <div className="max-w-4xl mx-auto border border-slate-800/80 rounded-xl overflow-hidden shadow-2xl relative group">
          {activeFigure.renderSvg(showLabels)}

          {/* Quick Floating Action Controls */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-xs p-1 rounded-lg border border-slate-800 shadow-md">
            <button
              onClick={() => setShowLabels(!showLabels)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              title={showLabels ? 'Hide Labels for Active Recall Self-Test' : 'Show All Official Labels'}
            >
              {showLabels ? <EyeOff className="w-3.5 h-3.5 text-amber-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{showLabels ? 'Recall Test' : 'Show Labels'}</span>
            </button>

            <button
              onClick={() => setIsZoomModalOpen(true)}
              className="flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              title="Expand into High-Resolution Zoom Modal"
            >
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Enlarge</span>
            </button>
          </div>
        </div>

        {/* Caption */}
        <p className="text-xs text-slate-400 text-center max-w-2xl mx-auto mt-3 italic">
          {activeFigure.caption}
        </p>
      </div>

      {/* CBSE Examiner's Drawing & Marking Tip Box */}
      <div className="bg-slate-900/90 border-t border-slate-800 p-4 sm:p-5 space-y-3">
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
          <FileCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <div className="font-bold text-amber-300">
              CBSE Exam Board Drawing Guide & Full-Mark Tip:
            </div>
            <div className="text-slate-300 leading-relaxed">
              {activeFigure.examMarkingTip}
            </div>
          </div>
        </div>

        {/* Interactive Key Component Legend List */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Key Anatomical & Cartographic Points Tested by CBSE:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeFigure.labels.map((lbl, lIdx) => (
              <div 
                key={lIdx} 
                className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2 text-xs"
              >
                <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                  {lIdx + 1}
                </span>
                <div>
                  <span className="font-bold text-white">{lbl.text}:</span>{' '}
                  <span className="text-slate-400">{lbl.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ask Tutor Follow-up */}
        {onAskTutor && (
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Need help deriving formulas or practicing map coordinates?
            </span>
            <button
              onClick={() => onAskTutor(`Explain the visual figure "${activeFigure.title}" in detail, showing all steps, formulas, and how to draw it cleanly in the CBSE Board exam.`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Tutor About This Figure</span>
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Zoom Modal */}
      {isZoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-5 sm:p-7 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase">High-Resolution View</span>
                <h3 className="text-lg font-black text-white">{activeFigure.title}</h3>
              </div>
              <button
                onClick={() => setIsZoomModalOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all cursor-pointer"
              >
                Close (ESC)
              </button>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              {activeFigure.renderSvg(true)}
            </div>

            <div className="text-xs text-slate-300 leading-relaxed p-3.5 rounded-xl bg-slate-800/50">
              <span className="font-bold text-amber-300">Detailed NCERT Analysis:</span> {activeFigure.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
