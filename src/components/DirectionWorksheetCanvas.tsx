import React from 'react';
import type {
  Direction,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  DIRECTION_LABELS,
  type GeneratedWorksheetPage,
} from '../utils/worksheetGenerator';
import {
  DirectionArrow,
  OrientedMotif,
  type MotifVectorColors,
} from './VectorIllustrations';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black-and-white line art built for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#CBD5E1]'],
  },
  {
    id: 'ocean-classroom',
    name: 'Ocean Classroom',
    description: 'Storybook ocean blues with bold color-coded arrows',
    isPro: true,
    swatchClasses: ['bg-[#4D87A8]', 'bg-[#2563EB]', 'bg-[#DC2626]'],
  },
  {
    id: 'sunny-meadow',
    name: 'Sunny Meadow',
    description: 'Warm cream paper with cheerful sage & terracotta accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFDF7]', 'bg-[#2F855A]', 'bg-[#D97706]'],
  },
  {
    id: 'classic-montessori',
    name: 'Classic Montessori',
    description: 'Heritage navy & warm ochre with classic serif headings',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E3A5F]', 'bg-[#B47B38]'],
  },
];

interface WorksheetThemePalette {
  pageFill: string;
  headingFill: string;
  subtitleFill: string;
  mutedFill: string;
  hairlineStroke: string;
  answerBoxFill: string;
  answerBoxStroke: string;
  answerCardFill: string | null;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  showSubtleDivider: boolean;
  arrowColors: Record<Direction, string>;
  motifColors: MotifVectorColors;
}

const THEME_PALETTES: Record<ThemeId, WorksheetThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headingFill: '#111827',
    subtitleFill: '#4B5563',
    mutedFill: '#6B7280',
    hairlineStroke: '#D1D5DB',
    answerBoxFill: '#FFFFFF',
    answerBoxStroke: '#1F2937',
    answerCardFill: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    showSubtleDivider: false,
    arrowColors: {
      left: '#1F2937',
      right: '#1F2937',
      up: '#1F2937',
      down: '#1F2937',
    },
    motifColors: {
      primary: '#FFFFFF',
      secondary: '#E2E8F0',
      belly: '#F8FAFC',
      accent: '#CBD5E1',
      stroke: '#1E293B',
      eyeWhite: '#FFFFFF',
      eyePupil: '#111827',
      cheek: '#E2E8F0',
      strokeWidth: 2.2,
      isInkSaver: true,
    },
  },
  'ocean-classroom': {
    pageFill: '#FFFFFF',
    headingFill: '#0F172A',
    subtitleFill: '#475569',
    mutedFill: '#64748B',
    hairlineStroke: '#E2E8F0',
    answerBoxFill: '#FFFFFF',
    answerBoxStroke: '#1E293B',
    answerCardFill: '#F8FAFC',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    showSubtleDivider: false,
    arrowColors: {
      left: '#2563EB',
      right: '#DC2626',
      up: '#059669',
      down: '#D97706',
    },
    motifColors: {
      primary: '#4D87A8',
      secondary: '#33617D',
      belly: '#B7DAE9',
      accent: '#E07A5F',
      stroke: '#244A61',
      eyeWhite: '#FFFFFF',
      eyePupil: '#0F172A',
      cheek: '#F29CA3',
      strokeWidth: 1.7,
      isInkSaver: false,
    },
  },
  'sunny-meadow': {
    pageFill: '#FFFDF7',
    headingFill: '#292524',
    subtitleFill: '#57534E',
    mutedFill: '#78716C',
    hairlineStroke: '#E7DFD1',
    answerBoxFill: '#FFFFFF',
    answerBoxStroke: '#44403C',
    answerCardFill: '#F7F1E3',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    showSubtleDivider: true,
    arrowColors: {
      left: '#0F766E',
      right: '#C2410C',
      up: '#2F855A',
      down: '#B45309',
    },
    motifColors: {
      primary: '#4E9A74',
      secondary: '#337052',
      belly: '#D8EFE2',
      accent: '#E07A5F',
      stroke: '#28523D',
      eyeWhite: '#FFFFFF',
      eyePupil: '#1C1917',
      cheek: '#F4A698',
      strokeWidth: 1.75,
      isInkSaver: false,
    },
  },
  'classic-montessori': {
    pageFill: '#FFFFFF',
    headingFill: '#1E3A5F',
    subtitleFill: '#475569',
    mutedFill: '#64748B',
    hairlineStroke: '#CBD5E1',
    answerBoxFill: '#FFFFFF',
    answerBoxStroke: '#1E3A5F',
    answerCardFill: '#F8FAFC',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
    showSubtleDivider: true,
    arrowColors: {
      left: '#1E3A5F',
      right: '#B45309',
      up: '#2F6F5E',
      down: '#8B3A3A',
    },
    motifColors: {
      primary: '#3B638C',
      secondary: '#244161',
      belly: '#D6E4F0',
      accent: '#C48B3B',
      stroke: '#1E3A5F',
      eyeWhite: '#FFFFFF',
      eyePupil: '#0F172A',
      cheek: '#E6A4A0',
      strokeWidth: 1.7,
      isInkSaver: false,
    },
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

export interface DirectionWorksheetCanvasProps {
  title: string;
  instruction: string;
  showNameDate: boolean;
  includeAnswerKey: boolean;
  pages: GeneratedWorksheetPage[];
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function DirectionWorksheetCanvas({
  title,
  instruction,
  showNameDate,
  includeAnswerKey,
  pages,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: DirectionWorksheetCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const footerY = innerY + innerH - 6;

  const displayTitle = clampText(title || 'Count the Pictures by Direction', 56);
  const displayInstruction = clampText(instruction, 88);
  const hasInstruction = displayInstruction.length > 0;
  const totalRenderedPages = pages.length + (includeAnswerKey ? 1 : 0);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((page, pageIndex) => {
        const isTwoWay = page.directions.length === 2;
        const isVerticalMode =
          page.directions.includes('up') || page.directions.includes('down');

        // Vertical rhythm inside safe margins
        const nameLineY = innerY + 14;
        const titleY = showNameDate ? innerY + 54 : innerY + 30;
        const instructionY = titleY + 20;
        const legendTopY = hasInstruction ? instructionY + 20 : titleY + 24;

        // 2-way vs 4-way legend sizing
        const twoWayBoxSize = 52;
        const twoWayBoxGap = 24;
        const twoWayBoxY = legendTopY + 24;
        const legendBottomY = isTwoWay ? twoWayBoxY + twoWayBoxSize + 22 : legendTopY + 98;

        // Activity grid viewport
        const gridTopY = legendBottomY + (palette.showSubtleDivider ? 26 : 18);
        const gridBottomY = footerY - 26;
        const gridHeight = Math.max(200, gridBottomY - gridTopY);
        const gridX = innerX + 4;
        const gridWidth = innerW - 8;

        const cellW = gridWidth / page.cols;
        const cellH = gridHeight / page.rows;

        // Scale illustrations uniformly so rotated vertical and horizontal orientations never collide
        const motifScale = isVerticalMode
          ? Math.min((cellW * 0.76) / 100, (cellH * 0.76) / 100, 0.84)
          : Math.min((cellW * 0.78) / 100, (cellH * 0.76) / 72, 0.92);

        const totalItems = page.rows * page.cols;

        return (
          <div
            key={`${paper.id}-worksheet-${page.pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - Worksheet ${page.pageNumber} of ${pages.length}`}
            >
              {/* Clean full-bleed background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Optional Name & Date Line */}
              {showNameDate ? (
                <g>
                  <text
                    x={innerX}
                    y={nameLineY}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={10}
                    fontWeight={600}
                    dominantBaseline="alphabetic"
                  >
                    Name:
                  </text>
                  <line
                    x1={innerX + 36}
                    y1={nameLineY + 2}
                    x2={innerX + innerW * 0.56}
                    y2={nameLineY + 2}
                    stroke={palette.hairlineStroke}
                    strokeWidth={1}
                  />
                  <text
                    x={innerX + innerW * 0.64}
                    y={nameLineY}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={10}
                    fontWeight={600}
                    dominantBaseline="alphabetic"
                  >
                    Date:
                  </text>
                  <line
                    x1={innerX + innerW * 0.64 + 31}
                    y1={nameLineY + 2}
                    x2={innerX + innerW}
                    y2={nameLineY + 2}
                    stroke={palette.hairlineStroke}
                    strokeWidth={1}
                  />
                </g>
              ) : null}

              {/* Centered Worksheet Title */}
              <text
                x={centerX}
                y={titleY}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={21}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayTitle}
              </text>

              {/* Optional Instruction Subtitle */}
              {hasInstruction ? (
                <text
                  x={centerX}
                  y={instructionY}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10.5}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayInstruction}
                </text>
              ) : null}

              {/* Direction Answer Legend Bar */}
              {isTwoWay ? (
                <g>
                  {(() => {
                    const leftDir = page.directions[0];
                    const rightDir = page.directions[1];
                    const leftBoxX = centerX - twoWayBoxGap / 2 - twoWayBoxSize;
                    const rightBoxX = centerX + twoWayBoxGap / 2;
                    const leftBoxCx = leftBoxX + twoWayBoxSize / 2;
                    const rightBoxCx = rightBoxX + twoWayBoxSize / 2;
                    const boxCy = twoWayBoxY + twoWayBoxSize / 2;
                    const arrowY = legendTopY + 10;
                    const legendMotifScale = isVerticalMode ? 0.54 : 0.66;
                    const motifOffset = isVerticalMode ? 44 : 52;

                    return (
                      <>
                        {/* Left reference illustration */}
                        <OrientedMotif
                          motifId={page.motifId}
                          direction={leftDir}
                          cx={leftBoxX - motifOffset}
                          cy={boxCy}
                          scale={legendMotifScale}
                          colors={palette.motifColors}
                        />

                        {/* Left direction arrow above box */}
                        <DirectionArrow
                          direction={leftDir}
                          cx={leftBoxCx}
                          cy={arrowY}
                          size={isVerticalMode ? 18 : 28}
                          color={palette.arrowColors[leftDir]}
                          strokeWidth={3.1}
                        />

                        {/* Left rounded answer box */}
                        <rect
                          x={leftBoxX}
                          y={twoWayBoxY}
                          width={twoWayBoxSize}
                          height={twoWayBoxSize}
                          rx={9}
                          fill={palette.answerBoxFill}
                          stroke={palette.answerBoxStroke}
                          strokeWidth={1.7}
                        />

                        {/* Left direction text label */}
                        <text
                          x={leftBoxCx}
                          y={twoWayBoxY + twoWayBoxSize + 15}
                          fill={palette.subtitleFill}
                          fontFamily={palette.bodyFont}
                          fontSize={9.5}
                          fontWeight={600}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {DIRECTION_LABELS[leftDir]}
                        </text>

                        {/* Right direction arrow above box */}
                        <DirectionArrow
                          direction={rightDir}
                          cx={rightBoxCx}
                          cy={arrowY}
                          size={isVerticalMode ? 18 : 28}
                          color={palette.arrowColors[rightDir]}
                          strokeWidth={3.1}
                        />

                        {/* Right rounded answer box */}
                        <rect
                          x={rightBoxX}
                          y={twoWayBoxY}
                          width={twoWayBoxSize}
                          height={twoWayBoxSize}
                          rx={9}
                          fill={palette.answerBoxFill}
                          stroke={palette.answerBoxStroke}
                          strokeWidth={1.7}
                        />

                        {/* Right direction text label */}
                        <text
                          x={rightBoxCx}
                          y={twoWayBoxY + twoWayBoxSize + 15}
                          fill={palette.subtitleFill}
                          fontFamily={palette.bodyFont}
                          fontSize={9.5}
                          fontWeight={600}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {DIRECTION_LABELS[rightDir]}
                        </text>

                        {/* Right reference illustration */}
                        <OrientedMotif
                          motifId={page.motifId}
                          direction={rightDir}
                          cx={rightBoxX + twoWayBoxSize + motifOffset}
                          cy={boxCy}
                          scale={legendMotifScale}
                          colors={palette.motifColors}
                        />
                      </>
                    );
                  })()}
                </g>
              ) : (
                <g>
                  {page.directions.map((dir, dirIdx) => {
                    const slotW = innerW / 4;
                    const slotCx = innerX + slotW * (dirIdx + 0.5);
                    const boxSize = 44;
                    const boxX = slotCx + 3;
                    const boxY = legendTopY + 26;
                    const boxCx = boxX + boxSize / 2;
                    const boxCy = boxY + boxSize / 2;
                    const motifCx = slotCx - 25;
                    const arrowCy = legendTopY + 12;
                    const isDirVertical = dir === 'up' || dir === 'down';

                    return (
                      <g key={dir}>
                        {/* Miniature oriented motif */}
                        <OrientedMotif
                          motifId={page.motifId}
                          direction={dir}
                          cx={motifCx}
                          cy={boxCy}
                          scale={0.44}
                          colors={palette.motifColors}
                        />

                        {/* Directional arrow above box */}
                        <DirectionArrow
                          direction={dir}
                          cx={boxCx}
                          cy={arrowCy}
                          size={isDirVertical ? 16 : 22}
                          color={palette.arrowColors[dir]}
                          strokeWidth={2.7}
                        />

                        {/* Rounded answer box */}
                        <rect
                          x={boxX}
                          y={boxY}
                          width={boxSize}
                          height={boxSize}
                          rx={8}
                          fill={palette.answerBoxFill}
                          stroke={palette.answerBoxStroke}
                          strokeWidth={1.6}
                        />

                        {/* Accessible direction text label */}
                        <text
                          x={slotCx}
                          y={boxY + boxSize + 15}
                          fill={palette.subtitleFill}
                          fontFamily={palette.bodyFont}
                          fontSize={9.5}
                          fontWeight={600}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {DIRECTION_LABELS[dir]}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Subtle theme divider between legend and picture grid */}
              {palette.showSubtleDivider ? (
                <line
                  x1={innerX + 24}
                  y1={legendBottomY + 10}
                  x2={innerX + innerW - 24}
                  y2={legendBottomY + 10}
                  stroke={palette.hairlineStroke}
                  strokeWidth={0.85}
                />
              ) : null}

              {/* Clean Borderless Activity Picture Grid */}
              <g>
                {page.cells.map((dir, cellIdx) => {
                  const row = Math.floor(cellIdx / page.cols);
                  const col = cellIdx % page.cols;
                  const cx = gridX + col * cellW + cellW / 2;
                  const cy = gridTopY + row * cellH + cellH / 2;

                  return (
                    <OrientedMotif
                      key={cellIdx}
                      motifId={page.motifId}
                      direction={dir}
                      cx={cx}
                      cy={cy}
                      scale={motifScale}
                      colors={palette.motifColors}
                    />
                  );
                })}
              </g>

              {/* Footer Metadata & Conditional Centered Free-Tier Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill={palette.mutedFill}
                fontFamily={palette.metaFont}
                fontSize={8}
                dominantBaseline="alphabetic"
              >
                {`${page.motifLabel} · ${totalItems} Pictures`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill={palette.mutedFill}
                fontFamily={palette.metaFont}
                fontSize={8}
                fontWeight={600}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageIndex + 1} of ${totalRenderedPages}`}
              </text>
            </svg>
          </div>
        );
      })}

      {/* Optional Dedicated Teacher Answer Key Page */}
      {includeAnswerKey ? (
        <div
          key={`${paper.id}-answer-key`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(pages.length, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={`${displayTitle} - Answer Key`}
          >
            <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

            {/* Answer Key Header */}
            <text
              x={centerX}
              y={innerY + 30}
              fill={palette.headingFill}
              fontFamily={palette.titleFont}
              fontSize={21}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              Answer Key
            </text>
            <text
              x={centerX}
              y={innerY + 50}
              fill={palette.subtitleFill}
              fontFamily={palette.bodyFont}
              fontSize={10.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {`${displayTitle} · ${pages.length} ${pages.length === 1 ? 'Worksheet' : 'Worksheets'}`}
            </text>

            <line
              x1={innerX}
              y1={innerY + 66}
              x2={innerX + innerW}
              y2={innerY + 66}
              stroke={palette.hairlineStroke}
              strokeWidth={1}
            />

            {/* Per-Worksheet Answer Rows */}
            {pages.map((page, idx) => {
              const rowGap = 14;
              const availableH = footerY - 28 - (innerY + 82);
              const cardH = Math.min(136, (availableH - rowGap * (pages.length - 1)) / pages.length);
              const cardY = innerY + 82 + idx * (cardH + rowGap);
              const totalItems = page.rows * page.cols;

              // Mini directional verification map on right side of each card
              const mapW = 166;
              const mapH = Math.min(96, cardH - 28);
              const mapX = innerX + innerW - mapW - 14;
              const mapY = cardY + (cardH - mapH) / 2;
              const stepX = mapW / page.cols;
              const stepY = mapH / page.rows;
              const miniArrowSize = Math.min(stepX, stepY) * 0.44;

              // Left count summary area
              const leftAreaW = mapX - innerX - 24;
              const dirCount = page.directions.length;
              const boxW = dirCount === 2 ? 96 : 68;
              const boxH = 44;
              const boxSpacing = dirCount === 2 ? 16 : 10;
              const boxesStartX = innerX + 16;
              const boxesY = cardY + cardH - boxH - 16;

              return (
                <g key={`answer-${page.pageNumber}`}>
                  <rect
                    x={innerX}
                    y={cardY}
                    width={innerW}
                    height={cardH}
                    rx={10}
                    fill={palette.answerCardFill ?? '#FFFFFF'}
                    stroke={palette.hairlineStroke}
                    strokeWidth={1}
                  />

                  {/* Worksheet label & miniature motif */}
                  <OrientedMotif
                    motifId={page.motifId}
                    direction="left"
                    cx={innerX + 34}
                    cy={cardY + 26}
                    scale={0.34}
                    colors={palette.motifColors}
                  />
                  <text
                    x={innerX + 58}
                    y={cardY + 24}
                    fill={palette.headingFill}
                    fontFamily={palette.titleFont}
                    fontSize={12.5}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {`Worksheet ${page.pageNumber}`}
                  </text>
                  <text
                    x={innerX + 58}
                    y={cardY + 38}
                    fill={palette.mutedFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9}
                    dominantBaseline="alphabetic"
                  >
                    {`${page.motifLabel} · Total ${totalItems} pictures`}
                  </text>

                  {/* Count summary boxes for each active direction */}
                  {page.directions.map((dir, dirIdx) => {
                    const bx = boxesStartX + dirIdx * (boxW + boxSpacing);
                    const by = Math.max(cardY + 48, boxesY);
                    const isDirVertical = dir === 'up' || dir === 'down';

                    return (
                      <g key={dir}>
                        <rect
                          x={bx}
                          y={by}
                          width={boxW}
                          height={boxH}
                          rx={7}
                          fill="#FFFFFF"
                          stroke={palette.answerBoxStroke}
                          strokeWidth={1.2}
                        />
                        <DirectionArrow
                          direction={dir}
                          cx={bx + 17}
                          cy={by + 17}
                          size={isDirVertical ? 11 : 13}
                          color={palette.arrowColors[dir]}
                          strokeWidth={2.2}
                        />
                        <text
                          x={bx + 17}
                          y={by + 36}
                          fill={palette.mutedFill}
                          fontFamily={palette.bodyFont}
                          fontSize={7.5}
                          fontWeight={600}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {DIRECTION_LABELS[dir]}
                        </text>
                        <text
                          x={bx + boxW - 14}
                          y={by + 28}
                          fill={palette.headingFill}
                          fontFamily={palette.bodyFont}
                          fontSize={17}
                          fontWeight={700}
                          textAnchor="end"
                          dominantBaseline="alphabetic"
                        >
                          {String(page.counts[dir])}
                        </text>
                      </g>
                    );
                  })}

                  {/* Subtle vertical divider before mini-map */}
                  <line
                    x1={innerX + leftAreaW + 12}
                    y1={cardY + 14}
                    x2={innerX + leftAreaW + 12}
                    y2={cardY + cardH - 14}
                    stroke={palette.hairlineStroke}
                    strokeWidth={0.8}
                  />

                  {/* Compact Grid Arrow Map for quick teacher spot-checking */}
                  <g>
                    {page.cells.map((dir, cellIdx) => {
                      const r = Math.floor(cellIdx / page.cols);
                      const c = cellIdx % page.cols;
                      const ax = mapX + c * stepX + stepX / 2;
                      const ay = mapY + r * stepY + stepY / 2;
                      return (
                        <DirectionArrow
                          key={cellIdx}
                          direction={dir}
                          cx={ax}
                          cy={ay}
                          size={Math.max(6, Math.min(10, miniArrowSize))}
                          color={palette.arrowColors[dir]}
                          strokeWidth={1.55}
                        />
                      );
                    })}
                  </g>

                  {/* Tiny caption below mini-map if space allows */}
                  {cardH >= 120 ? (
                    <text
                      x={mapX + mapW / 2}
                      y={cardY + cardH - 6}
                      fill={palette.mutedFill}
                      fontFamily={palette.bodyFont}
                      fontSize={7.5}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {`${page.rows} × ${page.cols} Grid Map`}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* Footer Metadata & Conditional Centered Watermark */}
            <text
              x={innerX}
              y={footerY}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={8}
              dominantBaseline="alphabetic"
            >
              Teacher Answer Key
            </text>

            {showFreeWatermark ? (
              <text
                x={centerX}
                y={footerY}
                fill="#94A3B8"
                fontFamily={palette.bodyFont}
                fontSize={8}
                fontWeight={400}
                letterSpacing={0.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                PrintReadyTool.com
              </text>
            ) : null}

            <text
              x={innerX + innerW}
              y={footerY}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={8}
              fontWeight={600}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`Page ${totalRenderedPages} of ${totalRenderedPages}`}
            </text>
          </svg>
        </div>
      ) : null}
    </>
  );
}
