'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { ResumeDocument } from '../templates/ResumeDocument';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  Layers,
  Keyboard,
  Info,
  Sliders,
} from 'lucide-react';

export const EditorPreview: React.FC = () => {
  const { content, customization, language, templateId } = useResumeStore();
  const [scale, setScale] = useState<number>(0.85);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const isLetter = customization?.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperFormatLabel = isLetter ? 'US Letter' : 'A4';

  const handleZoomIn = useCallback(() => {
    setScale((prev) => Math.min(2.0, Number((prev + 0.1).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((prev) => Math.max(0.3, Number((prev - 0.1).toFixed(2))));
  }, []);

  const handleResetZoom = useCallback(() => {
    setScale(0.85);
  }, []);

  // 1. Override Ctrl + Wheel (and Cmd + Wheel) on the viewport:
  // Intercept the browser's default entire-page zoom and ONLY zoom the resume document viewport!
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        // Prevent default browser whole-page zoom
        e.preventDefault();
        e.stopPropagation();

        // Calculate zoom direction and delta
        const step = 0.05;
        const delta = e.deltaY < 0 ? step : -step;
        setScale((prev) => {
          const next = Number((prev + delta).toFixed(2));
          return Math.min(2.0, Math.max(0.3, next));
        });
      }
    };

    // Note: { passive: false } is strictly required to allow e.preventDefault() on wheel events
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

  // 2. Keyboard shortcuts: Ctrl/Cmd + Plus, Minus, Zero to zoom viewport
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;

      if (e.key === '=' || e.key === '+' || e.code === 'NumpadAdd') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0' || e.code === 'Numpad0') {
        e.preventDefault();
        handleResetZoom();
      }
    };

    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown, { capture: true });
    };
  }, [handleZoomIn, handleZoomOut, handleResetZoom]);

  return (
    <div
      ref={containerRef}
      className="flex-1 flex flex-col h-full bg-slate-100/90 overflow-hidden relative select-none"
    >
      {/* Top Preview Toolbar */}
      <div className="h-12 border-b border-slate-200 bg-white/95 backdrop-blur-xs px-4 flex items-center justify-between z-10 shrink-0 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
          <FileText className="w-4 h-4 text-blue-600" />
          <span className="hidden sm:inline">Live Document Preview</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
            {paperFormatLabel} • {language.toUpperCase()} {language === 'ar' ? '(RTL)' : '(LTR)'}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
            <Layers className="w-3 h-3 text-slate-500" />
            <span>
              {totalPages} {totalPages === 1 ? 'Page' : 'Pages'}
            </span>
          </span>
          <span className="text-[10px] font-semibold text-slate-500 hidden md:inline capitalize">
            Model: {templateId}
          </span>
        </div>

        {/* Zoom & Keyboard navigation controls */}
        <div className="flex items-center gap-2">
          {/* Keyboard shortcut hint badge */}
          <div className="hidden xl:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-[11px] font-semibold text-slate-600">
            <Keyboard className="w-3.5 h-3.5 text-blue-600" />
            <span>Ctrl + Wheel to zoom</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
              title="Zoom out (Ctrl + -)"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span
              className="text-[11px] font-mono font-bold px-2 text-slate-800 min-w-[44px] text-center cursor-pointer hover:text-blue-600"
              onClick={handleResetZoom}
              title="Click to reset zoom (Ctrl + 0)"
            >
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
              title="Zoom in (Ctrl + +)"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
              title="Reset zoom to 85% (Ctrl + 0)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Shortcuts Info Button */}
          <button
            type="button"
            onClick={() => setShowShortcutsHelp(!showShortcutsHelp)}
            className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
              showShortcutsHelp
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-white hover:text-slate-900'
            }`}
            title="Keyboard Shortcuts & Navigation"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Shortcuts Help Popover */}
      {showShortcutsHelp && (
        <div className="absolute top-14 right-4 z-40 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-200 max-w-xs text-xs space-y-2.5 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
            <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <Keyboard className="w-3.5 h-3.5 text-blue-600" />
              Keyboard Navigation & Controls
            </span>
            <button
              type="button"
              onClick={() => setShowShortcutsHelp(false)}
              className="text-slate-400 hover:text-slate-600 font-bold"
            >
              ✕
            </button>
          </div>
          <ul className="space-y-2 text-[11px] text-slate-600">
            <li className="flex justify-between items-center">
              <span className="font-medium">Zoom Viewport</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Ctrl + Wheel
              </kbd>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Zoom In</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Ctrl + Plus (+)
              </kbd>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Zoom Out</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Ctrl + Minus (-)
              </kbd>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Reset Zoom</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Ctrl + 0
              </kbd>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Save Resume</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Ctrl + S
              </kbd>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium">Switch Editor Tabs</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[10px] font-bold text-slate-800">
                Alt + 1 / 2 / 3
              </kbd>
            </li>
          </ul>
        </div>
      )}

      {/* Canvas Viewport (Scrollable with keyboard and mouse) */}
      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label="Resume Canvas Viewport"
        className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start focus:outline-none focus:ring-1 focus:ring-blue-500/20"
      >
        <div
          className="transition-transform duration-100 ease-out origin-top shadow-2xl rounded-sm ring-1 ring-slate-900/10 mb-12"
          style={{ width: paperWidth }}
        >
          <ResumeDocument
            content={content}
            customization={customization}
            language={language}
            templateId={templateId}
            scale={scale}
            onPageCountChange={setTotalPages}
          />
        </div>
      </div>
    </div>
  );
};
