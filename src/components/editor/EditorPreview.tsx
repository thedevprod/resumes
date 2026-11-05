'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { ResumeDocument } from '../templates/ResumeDocument';
import { ZoomIn, ZoomOut, RotateCcw, FileText, Layers } from 'lucide-react';

export const EditorPreview: React.FC = () => {
  const { content, customization, language, templateId } = useResumeStore();
  const [scale, setScale] = useState<number>(0.85);
  const [totalPages, setTotalPages] = useState<number>(1);

  const isLetter = customization?.style?.paperFormat === 'letter';
  const paperWidth = isLetter ? '215.9mm' : '210mm';
  const paperFormatLabel = isLetter ? 'US Letter' : 'A4';

  const handleZoomIn = () => setScale((prev) => Math.min(1.4, Number((prev + 0.1).toFixed(2))));
  const handleZoomOut = () => setScale((prev) => Math.max(0.4, Number((prev - 0.1).toFixed(2))));
  const handleResetZoom = () => setScale(0.85);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-100/90 overflow-hidden relative">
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
            <span>{totalPages} {totalPages === 1 ? 'Page' : 'Pages'}</span>
          </span>
          <span className="text-[10px] font-semibold text-slate-500 hidden md:inline capitalize">
            Model: {templateId}
          </span>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono font-bold px-2 text-slate-800 min-w-[44px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
            title="Reset zoom to 85%"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start">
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
