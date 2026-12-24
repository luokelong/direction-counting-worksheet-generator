import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, LayoutGrid, Loader2, Lock, Shuffle } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  DirectionWorksheetCanvas,
  THEME_OPTIONS,
} from './components/DirectionWorksheetCanvas';
import { MotifThumbSvg } from './components/VectorIllustrations';
import type {
  DirectionMode,
  GridPreset,
  HostContext,
  HostTier,
  MotifSelection,
  PaperSize,
  ThemeId,
  ToastNotice,
  WorksheetPageCount,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';
import {
  DIRECTION_MODE_OPTIONS,
  GRID_PRESET_OPTIONS,
  MOTIF_OPTIONS,
  generateWorksheetPages,
} from './utils/worksheetGenerator';

interface DirectionWorksheetFormState extends Record<string, unknown> {
  title: string;
  instruction: string;
  directionMode: DirectionMode;
  motif: MotifSelection;
  gridPreset: GridPreset;
  pageCount: WorksheetPageCount;
  includeAnswerKey: boolean;
  showNameDate: boolean;
  seed: number;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'direction-counting-worksheet-generator';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: DirectionWorksheetFormState = {
  title: 'Count the Pictures by Direction',
  instruction:
    'Count how many pictures face each direction and write the number in each box.',
  directionMode: 'left-right',
  motif: 'whale',
  gridPreset: 'standard',
  pageCount: 1,
  includeAnswerKey: false,
  showNameDate: true,
  seed: 4219,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_DIRECTION_MODES = new Set<DirectionMode>(
  DIRECTION_MODE_OPTIONS.map((option) => option.id)
);
const VALID_MOTIFS = new Set<MotifSelection>(
  MOTIF_OPTIONS.map((option) => option.id)
);
const VALID_GRID_PRESETS = new Set<GridPreset>(
  GRID_PRESET_OPTIONS.map((option) => option.id)
);
const VALID_PAGE_COUNTS: WorksheetPageCount[] = [1, 2, 3, 4];

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: DirectionWorksheetFormState
): DirectionWorksheetFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 70) : defaults.title;
  const instruction =
    typeof raw.instruction === 'string'
      ? raw.instruction.slice(0, 95)
      : defaults.instruction;
  const directionMode: DirectionMode =
    typeof raw.directionMode === 'string' &&
    VALID_DIRECTION_MODES.has(raw.directionMode as DirectionMode)
      ? (raw.directionMode as DirectionMode)
      : defaults.directionMode;
  const motif: MotifSelection =
    typeof raw.motif === 'string' && VALID_MOTIFS.has(raw.motif as MotifSelection)
      ? (raw.motif as MotifSelection)
      : defaults.motif;
  const gridPreset: GridPreset =
    typeof raw.gridPreset === 'string' &&
    VALID_GRID_PRESETS.has(raw.gridPreset as GridPreset)
      ? (raw.gridPreset as GridPreset)
      : defaults.gridPreset;
  const pageCount: WorksheetPageCount =
    typeof raw.pageCount === 'number' &&
    VALID_PAGE_COUNTS.includes(raw.pageCount as WorksheetPageCount)
      ? (raw.pageCount as WorksheetPageCount)
      : defaults.pageCount;
  const includeAnswerKey =
    typeof raw.includeAnswerKey === 'boolean'
      ? raw.includeAnswerKey
      : defaults.includeAnswerKey;
  const showNameDate =
    typeof raw.showNameDate === 'boolean'
      ? raw.showNameDate
      : defaults.showNameDate;
  const seed =
    typeof raw.seed === 'number' && Number.isInteger(raw.seed) && raw.seed > 0
      ? raw.seed
      : defaults.seed;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    instruction,
    directionMode,
    motif,
    gridPreset,
    pageCount,
    includeAnswerKey,
    showNameDate,
    seed,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    instruction,
    directionMode,
    motif,
    gridPreset,
    pageCount,
    includeAnswerKey,
    showNameDate,
    seed,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof DirectionWorksheetFormState>(
      field: K,
      value: DirectionWorksheetFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const worksheetPages = useMemo(
    () =>
      generateWorksheetPages({
        directionMode,
        motif,
        gridPreset,
        pageCount,
        seed,
      }),
    [directionMode, motif, gridPreset, pageCount, seed]
  );

  const totalRenderedPages = worksheetPages.length + (includeAnswerKey ? 1 : 0);

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly whenever total page count changes
  useEffect(() => {
    svgRefs.current.length = totalRenderedPages;
  }, [totalRenderedPages]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleShuffle = useCallback(() => {
    setFormState((prev) => {
      const nextSeed = ((prev.seed * 1664525 + 1013904223) >>> 0) % 999983 + 1;
      return {
        ...prev,
        seed: nextSeed === prev.seed ? prev.seed + 7 : nextSeed,
      };
    });
    showToast({
      tone: 'info',
      title: 'Layout shuffled',
      detail: 'Generated a fresh balanced direction arrangement for every worksheet page.',
    });
  }, [setFormState, showToast]);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail:
        'Restored default Left & Right whale worksheet, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;
    const exportPageCount = totalRenderedPages;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount: exportPageCount,
      paperLabel: activePaper.shortLabel,
    };

    // Wait two frames so the loading spinner and disabled button paint before synchronous
    // SVG serialization or window.print() runs.
    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, exportPageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Worksheet Content */}
      <section aria-labelledby="section-content" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-content" className="text-xs font-semibold text-slate-900">
            1. Worksheet Content
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="worksheet-title" className="text-xs font-medium text-slate-700">
              Worksheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/70
            </span>
          </div>
          <input
            id="worksheet-title"
            type="text"
            value={title}
            maxLength={70}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Count the Pictures by Direction"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="worksheet-instruction"
              className="text-xs font-medium text-slate-700"
            >
              Instructions Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instruction.length}/95
            </span>
          </div>
          <input
            id="worksheet-instruction"
            type="text"
            value={instruction}
            maxLength={95}
            onChange={(e) => updateFormField('instruction', e.target.value)}
            placeholder="Optional short prompt under the title"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <label className="flex items-center justify-between gap-3 pt-0.5 cursor-pointer select-none">
          <span className="text-xs font-medium text-slate-700">
            Show Name &amp; Date header line
          </span>
          <input
            type="checkbox"
            checked={showNameDate}
            onChange={(e) => updateFormField('showNameDate', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
          />
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Directions & Pictures */}
      <section aria-labelledby="section-directions" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-directions" className="text-xs font-semibold text-slate-900">
            2. Directions &amp; Pictures
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Pure vector art
          </span>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">
            Direction Mode
          </span>
          <div
            role="group"
            aria-label="Direction mode"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {DIRECTION_MODE_OPTIONS.map((option) => {
              const isSelected = directionMode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('directionMode', option.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">
            Picture Motif
          </span>
          <div
            role="radiogroup"
            aria-label="Picture motif"
            className="grid grid-cols-4 gap-2"
          >
            {MOTIF_OPTIONS.map((option) => {
              const isSelected = motif === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('motif', option.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-xl border-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50/50 hover:text-slate-900'
                  }`}
                >
                  <div className="h-[22px] flex items-center justify-center">
                    {option.id === 'mixed' ? (
                      <LayoutGrid className="w-4 h-4 text-slate-700" aria-hidden="true" />
                    ) : (
                      <MotifThumbSvg motifId={option.id} />
                    )}
                  </div>
                  <span className="text-[11px] font-medium leading-tight whitespace-nowrap">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Layout & Pages */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            3. Layout &amp; Pages
          </h2>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Shuffle Layout</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">
            Grid Size &amp; Difficulty
          </span>
          <div
            role="group"
            aria-label="Grid size and difficulty"
            className="grid grid-cols-3 gap-1.5"
          >
            {GRID_PRESET_OPTIONS.map((option) => {
              const isSelected = gridPreset === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('gridPreset', option.id)}
                  className={`py-2 px-2 rounded-xl border-2 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">
                    {option.label}
                  </span>
                  <span className="block mt-0.5 text-[11px] text-slate-500 font-tabular leading-tight">
                    {option.dimensionsLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">
              Worksheet Pages
            </span>
            <span className="text-[11px] text-slate-500 font-tabular">
              {totalRenderedPages} {totalRenderedPages === 1 ? 'total sheet' : 'total sheets'}
            </span>
          </div>
          <div
            role="group"
            aria-label="Worksheet page count"
            className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {VALID_PAGE_COUNTS.map((count) => {
              const isSelected = pageCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('pageCount', count)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {count} {count === 1 ? 'Page' : 'Pages'}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 pt-0.5 cursor-pointer select-none">
          <div>
            <span className="block text-xs font-medium text-slate-700">
              Include Answer Key page
            </span>
            <span className="block text-[11px] text-slate-500 leading-snug">
              Appends exact direction counts and a mini grid map
            </span>
          </div>
          <input
            type="checkbox"
            checked={includeAnswerKey}
            onChange={(e) => updateFormField('includeAnswerKey', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
          />
        </label>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Classroom Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 20–28 lb (75–105 gsm) copy paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Choose &ldquo;Actual Size&rdquo; in your PDF viewer so the 36 pt safe margins and
          answer boxes stay crisp and evenly proportioned.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Low-Ink Coloring Practice
          </strong>
          Use the free Ink Saver theme for classroom handouts—students can color left- and
          right-facing pictures in two different crayons as they count.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Reusable Learning Centers
          </strong>
          Slip printed sheets into clear dry-erase pockets so early learners can circle,
          count, wipe clean, and repeat at math stations.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Direction Counting Worksheet Generator"
      toolSubtitle="Customize directions, illustrations, grid size & answer key"
      paper={paper}
      pageCount={totalRenderedPages}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <DirectionWorksheetCanvas
          title={title}
          instruction={instruction}
          showNameDate={showNameDate}
          includeAnswerKey={includeAnswerKey}
          pages={worksheetPages}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
