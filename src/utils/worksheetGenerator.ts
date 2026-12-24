import type {
  Direction,
  DirectionMode,
  GridPreset,
  MotifId,
  MotifSelection,
  WorksheetPageCount,
} from '../types/print';

export interface DirectionModeOption {
  id: DirectionMode;
  label: string;
  shortLabel: string;
  directions: Direction[];
}

export interface GridPresetOption {
  id: GridPreset;
  label: string;
  dimensionsLabel: string;
  rows: number;
  cols: number;
  totalItems: number;
}

export interface MotifOption {
  id: MotifSelection;
  label: string;
}

export interface GeneratedWorksheetPage {
  pageNumber: number;
  motifId: MotifId;
  motifLabel: string;
  directions: Direction[];
  rows: number;
  cols: number;
  cells: Direction[];
  counts: Record<Direction, number>;
}

export const DIRECTION_MODE_OPTIONS: DirectionModeOption[] = [
  {
    id: 'left-right',
    label: 'Left & Right',
    shortLabel: 'Left / Right',
    directions: ['left', 'right'],
  },
  {
    id: 'up-down',
    label: 'Up & Down',
    shortLabel: 'Up / Down',
    directions: ['up', 'down'],
  },
  {
    id: 'four-way',
    label: 'All 4 Directions',
    shortLabel: 'All 4',
    directions: ['left', 'right', 'up', 'down'],
  },
];

export const GRID_PRESET_OPTIONS: GridPresetOption[] = [
  {
    id: 'easy',
    label: 'Easy',
    dimensionsLabel: '3 × 4 (12)',
    rows: 3,
    cols: 4,
    totalItems: 12,
  },
  {
    id: 'standard',
    label: 'Standard',
    dimensionsLabel: '4 × 5 (20)',
    rows: 4,
    cols: 5,
    totalItems: 20,
  },
  {
    id: 'challenge',
    label: 'Challenge',
    dimensionsLabel: '5 × 6 (30)',
    rows: 5,
    cols: 6,
    totalItems: 30,
  },
];

export const MOTIF_LIST: MotifId[] = [
  'whale',
  'fish',
  'car',
  'airplane',
  'bird',
  'rocket',
];

export const MOTIF_LABELS: Record<MotifId, string> = {
  whale: 'Whale',
  fish: 'Fish',
  car: 'Car',
  airplane: 'Airplane',
  bird: 'Bird',
  rocket: 'Rocket',
};

export const MOTIF_OPTIONS: MotifOption[] = [
  { id: 'whale', label: 'Whale' },
  { id: 'fish', label: 'Fish' },
  { id: 'car', label: 'Car' },
  { id: 'airplane', label: 'Airplane' },
  { id: 'bird', label: 'Bird' },
  { id: 'rocket', label: 'Rocket' },
  { id: 'mixed', label: 'Mixed' },
];

export const DIRECTION_LABELS: Record<Direction, string> = {
  left: 'Left',
  right: 'Right',
  up: 'Up',
  down: 'Down',
};

export function getDirectionModeConfig(mode: DirectionMode): DirectionModeOption {
  return (
    DIRECTION_MODE_OPTIONS.find((item) => item.id === mode) ?? DIRECTION_MODE_OPTIONS[0]
  );
}

export function getGridPresetConfig(preset: GridPreset): GridPresetOption {
  return (
    GRID_PRESET_OPTIONS.find((item) => item.id === preset) ?? GRID_PRESET_OPTIONS[1]
  );
}

/**
 * Mulberry32 deterministic PRNG for reproducible worksheet layouts across reloads and theme changes.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Generates deterministic, balanced direction grids for 1–4 worksheet pages.
 * Guarantees every active direction appears at least once (and balanced) on each page.
 */
export function generateWorksheetPages(params: {
  directionMode: DirectionMode;
  motif: MotifSelection;
  gridPreset: GridPreset;
  pageCount: WorksheetPageCount;
  seed: number;
}): GeneratedWorksheetPage[] {
  const { directionMode, motif, gridPreset, pageCount, seed } = params;
  const modeConfig = getDirectionModeConfig(directionMode);
  const gridConfig = getGridPresetConfig(gridPreset);
  const activeDirs = modeConfig.directions;
  const totalCells = gridConfig.totalItems;

  const pages: GeneratedWorksheetPage[] = [];

  for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
    const resolvedMotif: MotifId =
      motif === 'mixed' ? MOTIF_LIST[pageIndex % MOTIF_LIST.length] : motif;

    const pageSeed =
      (seed * 2654435761 +
        (pageIndex + 1) * 7919 +
        hashString(`${directionMode}:${gridPreset}:${resolvedMotif}`)) >>>
      0;
    const rand = createSeededRandom(pageSeed);

    // Ensure every active direction has at least a healthy minimum representation
    const minPerDir = activeDirs.length === 2 ? Math.max(3, Math.floor(totalCells * 0.3)) : Math.max(2, Math.floor(totalCells * 0.14));
    const cells: Direction[] = [];

    for (const dir of activeDirs) {
      for (let k = 0; k < minPerDir; k += 1) {
        cells.push(dir);
      }
    }

    while (cells.length < totalCells) {
      const idx = Math.floor(rand() * activeDirs.length);
      cells.push(activeDirs[idx]);
    }

    // Fisher-Yates shuffle for natural visual variety
    for (let i = cells.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = cells[i];
      cells[i] = cells[j];
      cells[j] = tmp;
    }

    // Avoid accidental uniform all-same rows on the first row when possible
    if (gridConfig.cols >= 3) {
      const firstRowAllSame = cells
        .slice(0, gridConfig.cols)
        .every((d) => d === cells[0]);
      if (firstRowAllSame) {
        const swapIdx = cells.findIndex(
          (d, idx) => idx >= gridConfig.cols && d !== cells[0]
        );
        if (swapIdx > 0) {
          const tmp = cells[1];
          cells[1] = cells[swapIdx];
          cells[swapIdx] = tmp;
        }
      }
    }

    const counts: Record<Direction, number> = {
      left: 0,
      right: 0,
      up: 0,
      down: 0,
    };
    for (const dir of cells) {
      counts[dir] += 1;
    }

    pages.push({
      pageNumber: pageIndex + 1,
      motifId: resolvedMotif,
      motifLabel: MOTIF_LABELS[resolvedMotif],
      directions: activeDirs,
      rows: gridConfig.rows,
      cols: gridConfig.cols,
      cells,
      counts,
    });
  }

  return pages;
}
