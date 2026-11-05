'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { ResumeDocument } from '../templates/ResumeDocument';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Printer, FileText } from 'lucide-react';

export const EditorPreview: React.FC = () => {
  const { content, customization, language, templateId, title } = useResumeStore();
  const [scale, setScale] = useState<number>(0.85);

  const handleZoomIn = () => setScale((prev) => Math.min(1.3, Number((prev + 0.1).toFixed(2))));
  const handleZoomOut = () => setScale((prev) => Math.max(0.4, Number((prev - 0.1).toFixed(2))));
  const handleResetZoom = () => setScale(0.85);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-100 overflow-hidden relative">
      {/* Top Preview Toolbar */}
      <div className="h-11 border-b border-slate-200 bg-white/90 backdrop-blur-xs px-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <FileText className="w-4 h-4 text-blue-600" />
          <span>A4 Live Preview</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {language.toUpperCase()} • {language === 'ar' ? 'RTL' : 'LTR'}
          </span>
          <span className="text-[10px] font-medium text-slate-500 hidden sm:inline">
            Template: {templateId}
          </span>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 text-slate-600 hover:text-slate-900 hover:bg-white rounded transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono font-semibold px-1.5 text-slate-700 min-w-[42px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1 text-slate-600 hover:text-slate-900 hover:bg-white rounded transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-1 text-slate-600 hover:text-slate-900 hover:bg-white rounded transition-colors"
            title="Reset zoom"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="flex-1 overflow-auto p-6 sm:p-10 flex justify-center items-start">
        <div
          className="transition-transform duration-100 ease-out origin-top shadow-xl rounded-sm"
          style={{ width: '210mm' }}
        >
          <ResumeDocument
            content={content}
            customization={customization}
            language={language}
            templateId={templateId}
            scale={scale}
          />
        </div>
      </div>
    </div>
  );
};

