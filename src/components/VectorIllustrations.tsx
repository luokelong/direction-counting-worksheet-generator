import React from 'react';
import type { Direction, MotifId } from '../types/print';

export interface MotifVectorColors {
  primary: string;
  secondary: string;
  belly: string;
  accent: string;
  stroke: string;
  eyeWhite: string;
  eyePupil: string;
  cheek: string;
  strokeWidth: number;
  isInkSaver: boolean;
}

/**
 * Pure-SVG vector illustrations authored in a normalized 100 × 72 coordinate frame
 * centered at (0, 0), facing LEFT by default (head/nose toward -X, tail toward +X).
 * Uses exclusively flat fills, clean strokes, and PDF-safe SVG primitives.
 */
function MotifArtwork({
  motifId,
  colors,
}: {
  motifId: MotifId;
  colors: MotifVectorColors;
}) {
  const sw = colors.strokeWidth;

  switch (motifId) {
    case 'whale':
      return (
        <g>
          {/* Main whale body & curved tail flukes */}
          <path
            d="M -42 2 C -42 -16 -28 -25 -12 -24 C 3 -23 12 -10 24 -7 C 30 -5.5 34 -12 37 -17 C 39 -20 42 -18 41 -13 C 40 -9 38 -5 36 -3 C 40 -2 45 -1 47 2 C 48 4.5 44 6.5 39 5.5 C 35 4.5 32 2 29 2 C 18 14 4 22 -14 22 C -31 22 -42 15 -42 2 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Soft lighter belly curve */}
          <path
            d="M -39 8 C -33 17 -20 21 -8 20 C 5 19 16 12 24 4 C 14 10 2 14 -12 14 C -24 14 -33 12 -39 8 Z"
            fill={colors.belly}
            stroke="none"
          />
          {/* Darker rounded pectoral fin */}
          <path
            d="M -18 11 C -21 18 -14 25 -4 23 C 2 21 5 16 1 13 C -4 11 -12 10 -18 11 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
            strokeLinejoin="round"
          />
          {/* Subtle back spots (inspired by classic storybook whale) */}
          <ellipse cx={-15} cy={-16} rx={2.5} ry={1.7} fill={colors.secondary} />
          <ellipse cx={-6} cy={-18} rx={2.2} ry={1.5} fill={colors.secondary} />
          <ellipse cx={-9} cy={-12} rx={1.8} ry={1.3} fill={colors.secondary} />
          {/* Expressive eye */}
          <circle
            cx={-29}
            cy={-4}
            r={5.2}
            fill={colors.eyeWhite}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          <circle cx={-30.3} cy={-4} r={3.1} fill={colors.eyePupil} />
          <circle cx={-31.3} cy={-5.3} r={1.1} fill="#FFFFFF" />
          {/* Rosy cheek */}
          {!colors.isInkSaver ? (
            <ellipse cx={-23} cy={4} rx={3.3} ry={2} fill={colors.cheek} />
          ) : null}
          {/* Friendly smile */}
          <path
            d="M -41 5 C -37 8 -31 8.5 -27 6.5"
            fill="none"
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
            strokeLinecap="round"
          />
        </g>
      );

    case 'fish':
      return (
        <g>
          {/* Dorsal fin */}
          <path
            d="M -12 -19 C -6 -30 8 -29 14 -17 C 6 -16 -4 -16 -12 -19 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Bottom fin */}
          <path
            d="M -4 19 C 0 27 10 27 14 18 C 7 18 1 18 -4 19 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Forked tail fin */}
          <path
            d="M 20 0 L 42 -18 C 45 -20 47 -16 44 -11 L 37 0 L 44 11 C 47 16 45 20 42 18 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Plump fish body */}
          <path
            d="M -43 1 C -38 -15 -20 -22 0 -20 C 14 -19 23 -10 26 0 C 23 10 14 19 0 20 C -20 22 -38 15 -43 1 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Belly highlight */}
          <path
            d="M -36 7 C -26 16 -10 18 4 16 C 12 15 18 11 21 7 C 11 11 -6 12 -22 10 C -28 9 -33 8 -36 7 Z"
            fill={colors.belly}
            stroke="none"
          />
          {/* Decorative stripes */}
          <path
            d="M -4 -19 C -8 -7 -8 7 -4 19"
            fill="none"
            stroke={colors.secondary}
            strokeWidth={sw * 1.9}
            strokeLinecap="round"
          />
          <path
            d="M 8 -17 C 5 -6 5 6 8 17"
            fill="none"
            stroke={colors.secondary}
            strokeWidth={sw * 1.7}
            strokeLinecap="round"
          />
          {/* Gill curve */}
          <path
            d="M -16 -9 C -12 -3 -12 4 -16 10"
            fill="none"
            stroke={colors.stroke}
            strokeWidth={sw * 0.8}
            strokeLinecap="round"
          />
          {/* Eye */}
          <circle
            cx={-27}
            cy={-4}
            r={5}
            fill={colors.eyeWhite}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          <circle cx={-28.4} cy={-4} r={2.8} fill={colors.eyePupil} />
          <circle cx={-29.4} cy={-5.2} r={1} fill="#FFFFFF" />
          {/* Smile */}
          <path
            d="M -41 4 C -37 7 -32 7 -29 5"
            fill="none"
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
            strokeLinecap="round"
          />
        </g>
      );

    case 'car':
      return (
        <g>
          {/* Upper cabin roof */}
          <path
            d="M -21 -4 L -11 -22 C -9 -25 -5 -26 0 -26 L 20 -26 C 27 -26 32 -22 36 -13 L 40 -4 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Front windshield (clearly on left side) */}
          <path
            d="M -16 -6 L -8 -20 C -7 -21 -5 -22 -2 -22 L 4 -22 L 4 -6 Z"
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.75}
            strokeLinejoin="round"
          />
          {/* Rear side window */}
          <path
            d="M 9 -22 L 19 -22 C 24 -22 28 -19 31 -12 L 33 -6 L 9 -6 Z"
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.75}
            strokeLinejoin="round"
          />
          {/* Main car lower chassis with front hood extending left */}
          <path
            d="M -44 12 L -44 3 C -44 -2 -40 -5 -33 -5 L 39 -5 C 43 -5 45 -2 45 2 L 45 12 C 45 15 42 17 38 17 L -38 17 C -42 17 -44 15 -44 12 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Racing / trim stripe */}
          <rect x={-42} y={4} width={85} height={3.5} rx={1.5} fill={colors.secondary} />
          {/* Prominent headlight on left nose */}
          <ellipse
            cx={-41}
            cy={1}
            rx={3.5}
            ry={4.8}
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw * 0.75}
          />
          {/* Rear bumper / taillight */}
          <rect
            x={40.5}
            y={-1}
            width={4}
            height={7}
            rx={1.5}
            fill={colors.cheek}
            stroke={colors.stroke}
            strokeWidth={sw * 0.65}
          />
          {/* Door handle */}
          <line
            x1={6}
            y1={0}
            x2={12}
            y2={0}
            stroke={colors.stroke}
            strokeWidth={sw * 0.9}
            strokeLinecap="round"
          />
          {/* Front wheel */}
          <circle
            cx={-24}
            cy={17}
            r={10.5}
            fill={colors.isInkSaver ? '#FFFFFF' : '#334155'}
            stroke={colors.stroke}
            strokeWidth={sw}
          />
          <circle
            cx={-24}
            cy={17}
            r={4.5}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          {/* Rear wheel */}
          <circle
            cx={24}
            cy={17}
            r={10.5}
            fill={colors.isInkSaver ? '#FFFFFF' : '#334155'}
            stroke={colors.stroke}
            strokeWidth={sw}
          />
          <circle
            cx={24}
            cy={17}
            r={4.5}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
        </g>
      );

    case 'airplane':
      return (
        <g>
          {/* Far upper wing */}
          <path
            d="M -4 -8 L 10 -25 C 12 -27 17 -26 16 -22 L 9 -7 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw * 0.9}
            strokeLinejoin="round"
          />
          {/* Vertical tail stabilizer on right */}
          <path
            d="M 22 -5 L 36 -25 C 39 -28 44 -26 43 -21 L 39 -2 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Main fuselage pointing left */}
          <path
            d="M -45 2 C -45 -7 -32 -12 -12 -12 L 26 -9 C 38 -8 45 -4 45 1 C 45 6 37 10 24 11 L -14 13 C -33 13 -45 10 -45 2 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Nose tip highlight */}
          <path
            d="M -45 2 C -45 -4 -39 -8 -31 -10 L -31 11 C -39 10 -45 7 -45 2 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
            strokeLinejoin="round"
          />
          {/* Cockpit window */}
          <path
            d="M -27 -8 C -21 -10 -15 -10 -11 -8 L -11 -1 L -27 -1 Z"
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.75}
            strokeLinejoin="round"
          />
          {/* Passenger windows */}
          <circle
            cx={-2}
            cy={-3}
            r={3.2}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          <circle
            cx={9}
            cy={-2.5}
            r={3.2}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          <circle
            cx={20}
            cy={-2}
            r={3}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          {/* Near lower main wing */}
          <path
            d="M -10 5 L 12 27 C 15 30 21 28 19 23 L 9 4 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </g>
      );

    case 'bird':
      return (
        <g>
          {/* Little feet */}
          <path
            d="M -6 21 L -8 29 M -12 29 L -4 29 M 6 21 L 4 29 M 0 29 L 8 29"
            fill="none"
            stroke={colors.stroke}
            strokeWidth={sw * 0.9}
            strokeLinecap="round"
          />
          {/* Tail feathers pointing right-up */}
          <path
            d="M 22 -2 L 45 -18 C 47 -14 45 -8 40 -4 L 46 -2 C 46 3 41 6 35 6 L 20 8 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Pointed beak on far left */}
          <polygon
            points="-46,-1 -32,-8 -31,4"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Plump round songbird body */}
          <path
            d="M -34 -3 C -34 -18 -21 -26 -7 -24 C 5 -22 10 -12 18 -6 C 25 -2 28 6 23 14 C 17 22 4 24 -10 23 C -25 22 -34 12 -34 -3 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Soft belly patch */}
          <path
            d="M -31 5 C -26 16 -14 21 -2 20 C 7 19 13 16 16 12 C 6 14 -10 14 -21 10 C -26 8 -29 7 -31 5 Z"
            fill={colors.belly}
            stroke="none"
          />
          {/* Wing */}
          <path
            d="M -10 -3 C 0 -9 14 -6 19 3 C 15 11 4 14 -7 11 C -13 9 -14 1 -10 -3 Z"
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
            strokeLinejoin="round"
          />
          {/* Eye */}
          <circle
            cx={-21}
            cy={-9}
            r={4.8}
            fill={colors.eyeWhite}
            stroke={colors.stroke}
            strokeWidth={sw * 0.7}
          />
          <circle cx={-22.2} cy={-9} r={2.7} fill={colors.eyePupil} />
          <circle cx={-23.2} cy={-10.2} r={1} fill="#FFFFFF" />
          {/* Rosy cheek */}
          {!colors.isInkSaver ? (
            <ellipse cx={-16} cy={-1} rx={3} ry={1.8} fill={colors.cheek} />
          ) : null}
        </g>
      );

    case 'rocket':
      return (
        <g>
          {/* Exhaust flame on right */}
          <path
            d="M 31 -7 C 39 -9 46 -4 47 0 C 46 4 39 9 31 7 C 35 3 35 -3 31 -7 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw * 0.8}
            strokeLinejoin="round"
          />
          {/* Top & bottom tail fins */}
          <path
            d="M 8 -14 L 26 -28 C 30 -29 33 -26 31 -21 L 25 -11 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M 8 14 L 26 28 C 30 29 33 26 31 21 L 25 11 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Thruster nozzle */}
          <rect
            x={25}
            y={-9}
            width={6}
            height={18}
            rx={2}
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw * 0.9}
          />
          {/* Rocket body */}
          <path
            d="M -45 0 C -36 -11 -22 -16 -6 -16 L 23 -14 C 27 -13 28 -8 28 0 C 28 8 27 13 23 14 L -6 16 C -22 16 -36 11 -45 0 Z"
            fill={colors.primary}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Distinct nose cone pointing left */}
          <path
            d="M -45 0 C -37 -9 -28 -13 -19 -15 L -19 15 C -28 13 -37 9 -45 0 Z"
            fill={colors.accent}
            stroke={colors.stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Decorative rear band */}
          <rect x={15} y={-14} width={6} height={28} fill={colors.secondary} />
          {/* Porthole window */}
          <circle
            cx={-2}
            cy={0}
            r={8.5}
            fill={colors.secondary}
            stroke={colors.stroke}
            strokeWidth={sw * 0.85}
          />
          <circle
            cx={-2}
            cy={0}
            r={5.3}
            fill={colors.belly}
            stroke={colors.stroke}
            strokeWidth={sw * 0.65}
          />
        </g>
      );
  }
}

export interface OrientedMotifProps {
  motifId: MotifId;
  direction: Direction;
  cx: number;
  cy: number;
  scale: number;
  colors: MotifVectorColors;
}

/**
 * Renders a motif centered at (cx, cy) scaled uniformly and oriented cleanly in
 * Left, Right (horizontal mirror), Up (+90 deg), or Down (-90 deg).
 */
export function OrientedMotif({
  motifId,
  direction,
  cx,
  cy,
  scale,
  colors,
}: OrientedMotifProps) {
  let transform: string;
  if (direction === 'left') {
    transform = `translate(${cx}, ${cy}) scale(${scale}, ${scale})`;
  } else if (direction === 'right') {
    transform = `translate(${cx}, ${cy}) scale(${-scale}, ${scale})`;
  } else if (direction === 'up') {
    transform = `translate(${cx}, ${cy}) rotate(90) scale(${scale}, ${scale})`;
  } else {
    transform = `translate(${cx}, ${cy}) rotate(-90) scale(${scale}, ${scale})`;
  }

  return (
    <g transform={transform}>
      <MotifArtwork motifId={motifId} colors={colors} />
    </g>
  );
}

export interface DirectionArrowProps {
  direction: Direction;
  cx: number;
  cy: number;
  size: number;
  color: string;
  strokeWidth?: number;
}

/**
 * Crisp pure-SVG vector directional arrow with rounded caps (matching reference sheet arrows).
 */
export function DirectionArrow({
  direction,
  cx,
  cy,
  size,
  color,
  strokeWidth = 3.2,
}: DirectionArrowProps) {
  const half = size / 2;
  const head = size * 0.34;

  if (direction === 'left') {
    return (
      <g>
        <line
          x1={cx + half}
          y1={cy}
          x2={cx - half}
          y2={cy}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <polyline
          points={`${cx - half + head},${cy - head} ${cx - half},${cy} ${cx - half + head},${cy + head}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (direction === 'right') {
    return (
      <g>
        <line
          x1={cx - half}
          y1={cy}
          x2={cx + half}
          y2={cy}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <polyline
          points={`${cx + half - head},${cy - head} ${cx + half},${cy} ${cx + half - head},${cy + head}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (direction === 'up') {
    return (
      <g>
        <line
          x1={cx}
          y1={cy + half}
          x2={cx}
          y2={cy - half}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <polyline
          points={`${cx - head},${cy - half + head} ${cx},${cy - half} ${cx + head},${cy - half + head}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  return (
    <g>
      <line
        x1={cx}
        y1={cy - half}
        x2={cx}
        y2={cy + half}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <polyline
        points={`${cx - head},${cy + half - head} ${cx},${cy + half} ${cx + head},${cy + half - head}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * Tiny preview icon for the left sidebar motif picker (pure vector inline SVG).
 */
export function MotifThumbSvg({ motifId }: { motifId: MotifId }) {
  const thumbColors: MotifVectorColors = {
    primary: '#4D87A8',
    secondary: '#366580',
    belly: '#C7E2EE',
    accent: '#E07A5F',
    stroke: '#1E293B',
    eyeWhite: '#FFFFFF',
    eyePupil: '#0F172A',
    cheek: '#F29CA3',
    strokeWidth: 2.6,
    isInkSaver: false,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-54 -36 108 72"
      width="32"
      height="22"
      aria-hidden="true"
    >
      <MotifArtwork motifId={motifId} colors={thumbColors} />
    </svg>
  );
}
