import React from 'react';

export const HeroBlueprintSvg: React.FC = () => (
  <svg
    viewBox="0 0 620 540"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: '100%' }}
    aria-hidden="true"
  >
    {/* Dashed vertical connectors */}
    <line x1="210" y1="115" x2="210" y2="415" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 5" />
    <line x1="330" y1="175" x2="330" y2="475" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 5" />
    <line x1="90" y1="175" x2="90" y2="395" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 5" />

    {/* Tier 3 (Bottom): Intelligence / Neural Graph */}
    <g transform="translate(0, 260)">
      <polygon points="210,70 370,150 210,230 50,150" fill="#ffffff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="50,150 210,230 210,246 50,166" fill="#edf3ff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="210,230 370,150 370,166 210,246" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.5" />
      {/* Neural nodes */}
      <line x1="150" y1="150" x2="210" y2="120" stroke="#6d95d9" strokeWidth="1.5" />
      <line x1="150" y1="150" x2="265" y2="155" stroke="#6d95d9" strokeWidth="1.5" />
      <line x1="210" y1="120" x2="265" y2="155" stroke="#6d95d9" strokeWidth="1.5" />
      <line x1="210" y1="185" x2="265" y2="155" stroke="#185adb" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="7" fill="#185adb" stroke="#142e58" strokeWidth="1.4" />
      <circle cx="210" cy="120" r="6" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
      <circle cx="265" cy="155" r="8" fill="#dc3545" stroke="#142e58" strokeWidth="1.4" />
      <circle cx="210" cy="185" r="6" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
    </g>

    {/* Tier 2 (Middle): Systems / APIs & Royal Blue Block */}
    <g transform="translate(0, 130)">
      <polygon points="210,70 370,150 210,230 50,150" fill="#f7f9ff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="50,150 210,230 210,246 50,166" fill="#edf3ff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="210,230 370,150 370,166 210,246" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.5" />
      {/* Royal Blue System Cube */}
      <polygon points="210,112 260,137 210,162 160,137" fill="#185adb" stroke="#142e58" strokeWidth="1.4" />
      <polygon points="160,137 210,162 210,192 160,167" fill="#1445ad" stroke="#142e58" strokeWidth="1.4" />
      <polygon points="210,162 260,137 260,167 210,192" fill="#142e58" stroke="#142e58" strokeWidth="1.4" />
    </g>

    {/* Tier 1 (Top): Interfaces / UI Wireframe */}
    <g transform="translate(0, 0)">
      <polygon points="210,70 370,150 210,230 50,150" fill="#ffffff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="50,150 210,230 210,246 50,166" fill="#edf3ff" stroke="#142e58" strokeWidth="1.5" />
      <polygon points="210,230 370,150 370,166 210,246" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.5" />
      {/* UI wireframe bars */}
      <polygon points="165,130 235,95 275,115 205,150" fill="#edf3ff" stroke="#142e58" strokeWidth="1.3" />
      <polygon points="145,155 215,120 235,130 165,165" fill="#185adb" opacity="0.9" />
      <circle cx="255" cy="145" r="5" fill="#dc3545" />
    </g>
  </svg>
);

export const StoryExperienceSvg: React.FC = () => (
  <svg className="story-svg" viewBox="0 0 140 110" fill="none" aria-hidden="true">
    <polygon points="70,18 122,44 70,70 18,44" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="18,44 70,70 70,82 18,56" fill="#edf3ff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="70,70 122,44 122,56 70,82" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="55,36 85,21 98,28 68,43" fill="#185adb" />
    <polygon points="76,48 92,55 83,61 81,54" fill="#dc3545" stroke="#142e58" strokeWidth="1.2" />
  </svg>
);

export const StorySystemSvg: React.FC = () => (
  <svg className="story-svg" viewBox="0 0 140 110" fill="none" aria-hidden="true">
    <polygon points="70,48 112,69 70,90 28,69" fill="#edf3ff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="70,32 112,53 70,74 28,53" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="70,14 102,30 70,46 38,30" fill="#dc3545" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="38,30 70,46 70,56 38,40" fill="#b32433" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="70,46 102,30 102,40 70,56" fill="#142e58" stroke="#142e58" strokeWidth="1.4" />
  </svg>
);

export const StoryWholeSvg: React.FC = () => (
  <svg className="story-svg" viewBox="0 0 140 110" fill="none" aria-hidden="true">
    {/* Blue cube */}
    <polygon points="52,32 76,44 52,56 28,44" fill="#185adb" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="28,44 52,56 52,78 28,66" fill="#1445ad" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="52,56 76,44 76,66 52,78" fill="#142e58" stroke="#142e58" strokeWidth="1.4" />
    {/* Red cube */}
    <polygon points="88,42 112,54 88,66 64,54" fill="#dc3545" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="64,54 88,66 88,88 64,76" fill="#b32433" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="88,66 112,54 112,76 88,88" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
  </svg>
);

export const ProjectIsoOverlaySvg: React.FC = () => (
  <svg className="project-iso-overlay" viewBox="0 0 110 90" fill="none" aria-hidden="true">
    <polygon points="55,14 95,34 55,54 15,34" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="15,34 55,54 55,66 15,46" fill="#edf3ff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="55,54 95,34 95,46 55,66" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="55,22 72,31 55,40 38,31" fill="#185adb" stroke="#142e58" strokeWidth="1.2" />
    <circle cx="78" cy="34" r="4" fill="#dc3545" />
  </svg>
);

export const PortraitBackdropSvg: React.FC = () => (
  <svg className="portrait-art" viewBox="0 0 460 460" fill="none" aria-hidden="true">
    <rect x="30" y="30" width="360" height="360" fill="#edf3ff" stroke="#c6d5ed" strokeWidth="1.5" />
    <circle cx="240" cy="210" r="145" fill="#185adb" />
    <circle cx="240" cy="210" r="175" stroke="#6d95d9" strokeWidth="1.5" strokeDasharray="4 6" />
    <circle cx="385" cy="75" r="9" fill="#dc3545" stroke="#142e58" strokeWidth="1.5" />
    {/* Dot matrix top-left */}
    {[0, 1, 2, 3].map((row) =>
      [0, 1, 2, 3].map((col) => (
        <circle key={`${row}-${col}`} cx={52 + col * 14} cy={52 + row * 14} r="2" fill="#8299ba" />
      ))
    )}
    {/* Isometric stack bottom-right */}
    <polygon points="390,340 430,360 390,380 350,360" fill="#ffffff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="350,360 390,380 390,394 350,374" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="390,380 430,360 430,374 390,394" fill="#142e58" stroke="#142e58" strokeWidth="1.4" />
  </svg>
);

export const CapabilitiesHubSvg: React.FC = () => (
  <svg width="260" height="170" viewBox="0 0 260 170" fill="none" aria-hidden="true">
    <line x1="130" y1="85" x2="45" y2="35" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 4" />
    <line x1="130" y1="85" x2="215" y2="35" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 4" />
    <line x1="130" y1="85" x2="45" y2="135" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 4" />
    <line x1="130" y1="85" x2="215" y2="135" stroke="#6d95d9" strokeWidth="1.4" strokeDasharray="3 4" />
    {/* Corner satellites */}
    {[
      [45, 35],
      [215, 35],
      [45, 135],
      [215, 135],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <polygon
          points={`${cx},${cy - 14} ${cx + 26},${cy} ${cx},${cy + 14} ${cx - 26},${cy}`}
          fill="#edf3ff"
          stroke="#142e58"
          strokeWidth="1.4"
        />
        <circle cx={cx} cy={cy} r="3.5" fill={i === 1 ? '#dc3545' : '#185adb'} />
      </g>
    ))}
    {/* Center hub */}
    <polygon points="130,52 172,73 130,94 88,73" fill="#185adb" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="88,73 130,94 130,114 88,93" fill="#1445ad" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="130,94 172,73 172,93 130,114" fill="#142e58" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="130,60 150,70 130,80 110,70" fill="#dc3545" />
  </svg>
);

export const MergeFlowSvg: React.FC = () => (
  <svg width="240" height="150" viewBox="0 0 240 150" fill="none" aria-hidden="true">
    <path d="M30 40 C 80 40, 90 75, 140 75" stroke="#185adb" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M30 110 C 80 110, 90 75, 140 75" stroke="#dc3545" strokeWidth="2" />
    <circle cx="30" cy="40" r="6" fill="#ffffff" stroke="#142e58" strokeWidth="1.5" />
    <circle cx="30" cy="110" r="6" fill="#ffffff" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="175,45 215,65 175,85 135,65" fill="#185adb" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="135,65 175,85 175,105 135,85" fill="#1445ad" stroke="#142e58" strokeWidth="1.5" />
    <polygon points="175,85 215,65 215,85 175,105" fill="#142e58" stroke="#142e58" strokeWidth="1.5" />
    <circle cx="175" cy="65" r="5" fill="#dc3545" />
  </svg>
);

export const ContactEnvelopeSvg: React.FC = () => (
  <svg width="260" height="140" viewBox="0 0 260 140" fill="none" aria-hidden="true">
    {/* Envelope */}
    <rect x="10" y="34" width="96" height="64" fill="#ffffff" stroke="#142e58" strokeWidth="1.5" />
    <polyline points="10,34 58,70 106,34" stroke="#142e58" strokeWidth="1.5" fill="none" />
    {/* Rising blue bars */}
    <rect x="122" y="64" width="12" height="34" fill="#edf3ff" stroke="#142e58" strokeWidth="1.3" />
    <rect x="142" y="48" width="12" height="50" fill="#185adb" stroke="#142e58" strokeWidth="1.3" />
    <rect x="162" y="32" width="12" height="66" fill="#dc3545" stroke="#142e58" strokeWidth="1.3" />
    {/* Cube cluster */}
    <polygon points="215,36 245,51 215,66 185,51" fill="#185adb" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="185,51 215,66 215,92 185,77" fill="#edf3ff" stroke="#142e58" strokeWidth="1.4" />
    <polygon points="215,66 245,51 245,77 215,92" fill="#c6d5ed" stroke="#142e58" strokeWidth="1.4" />
  </svg>
);
