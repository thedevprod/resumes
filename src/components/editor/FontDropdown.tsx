'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';
import { FontFamily } from '@/lib/types/resume';

export interface FontOption {
  id: FontFamily;
  name: string;
  fontClass: string;
  badge: string;
  category?: 'sans' | 'serif' | 'mono' | 'kufi' | 'naskh' | 'display';
}

interface FontDropdownProps {
  label: string;
  subLabel?: string;
  fonts: FontOption[];
  selectedFontId: FontFamily;
  disabled?: boolean;
  onSelect: (fontId: FontFamily) => void;
  onPreviewChange?: (previewFontId: FontFamily | null) => void;
  className?: string;
}

export const FontDropdown: React.FC<FontDropdownProps> = ({
  label,
  subLabel,
  fonts,
  selectedFontId,
  disabled = false,
  onSelect,
  onPreviewChange,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [hoveredFontId, setHoveredFontId] = useState<FontFamily | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedFont = fonts.find((f) => f.id === selectedFontId) || fonts[0];

  // Close dropdown on outside click and restore latest selected font
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        if (isOpen) {
          setIsOpen(false);
          setHoveredFontId(null);
          onPreviewChange?.(null); // Fallback to latest selected font
        }
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen, onPreviewChange]);

  const handleFontHover = (fontId: FontFamily) => {
    setHoveredFontId(fontId);
    onPreviewChange?.(fontId);
  };

  const handleDropdownMouseLeave = () => {
    setHoveredFontId(null);
    onPreviewChange?.(null); // Fallback to latest selected font
  };

  const handleFontClick = (fontId: FontFamily) => {
    onSelect(fontId);
    setHoveredFontId(null);
    onPreviewChange?.(null);
    setIsOpen(false);
    setSearch('');
  };

  const filteredFonts = fonts.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.badge.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Header / Button */}
      <div className="flex items-center justify-between mb-1.5">
        <span className={`text-[11px] font-bold ${disabled ? 'text-slate-400' : 'text-slate-700'}`}>
          {label}
        </span>
        {subLabel && (
          <span className="text-[10px] text-blue-600 font-semibold">{subLabel}</span>
        )}
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (!disabled) {
            setIsOpen((prev) => !prev);
            setSearch('');
          }
        }}
        className={`w-full px-3 py-2 text-start rounded-xl border transition-all flex items-center justify-between shadow-2xs ${
          disabled
            ? 'bg-slate-100/70 border-slate-200 text-slate-400 cursor-not-allowed opacity-60'
            : isOpen
            ? 'border-blue-600 ring-2 ring-blue-500/20 bg-white text-slate-900'
            : 'border-slate-300 hover:border-slate-400 bg-white text-slate-800 cursor-pointer'
        }`}
      >
        <div className="flex items-center gap-2 truncate min-w-0">
          <span className={`text-xs font-bold truncate ${selectedFont.fontClass}`}>
            {selectedFont.name}
          </span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-sans shrink-0">
            {selectedFont.badge}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && !disabled && (
        <div
          onMouseLeave={handleDropdownMouseLeave}
          className="absolute z-50 left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Search Header */}
          <div className="p-2 border-b border-slate-100 bg-slate-50/80">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search typeface name or style..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                autoFocus
              />
            </div>
          </div>

          {/* Font List */}
          <div className="max-h-64 overflow-y-auto p-1.5 space-y-1">
            {filteredFonts.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No matching typefaces found
              </div>
            ) : (
              filteredFonts.map((f) => {
                const isSelected = selectedFontId === f.id;
                const isHovered = hoveredFontId === f.id;

                return (
                  <button
                    key={f.id}
                    type="button"
                    onMouseEnter={() => handleFontHover(f.id)}
                    onClick={() => handleFontClick(f.id)}
                    className={`w-full px-3 py-2 text-start rounded-xl text-xs transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-50 text-blue-900 font-black'
                        : isHovered
                        ? 'bg-slate-100 text-slate-900 font-bold'
                        : 'text-slate-700 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate min-w-0">
                      <span className={`text-xs truncate ${f.fontClass}`}>
                        {f.name}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-sans shrink-0">
                        {f.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isHovered && !isSelected && (
                        <span className="text-[9px] text-blue-600 font-sans font-bold bg-blue-50 px-1.5 py-0.5 rounded">
                          Live Preview
                        </span>
                      )}
                      {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 flex items-center justify-between">
            <span>Hover to preview • Click to select</span>
            <span>{fonts.length} Fonts available</span>
          </div>
        </div>
      )}
    </div>
  );
};
