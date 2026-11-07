'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Crop, RotateCw, ZoomIn, ZoomOut, Check, Sliders, RefreshCw, Sun, Contrast } from 'lucide-react';
import { AvatarFilter } from '@/lib/types/resume';

interface ImageCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  initialFilter?: AvatarFilter;
  onClose: () => void;
  onApply: (croppedDataUrl: string, selectedFilter: AvatarFilter) => void;
}

export const ImageCropModal: React.FC<ImageCropModalProps> = ({
  isOpen,
  imageSrc,
  initialFilter = 'none',
  onClose,
  onApply,
}) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [filter, setFilter] = useState<AvatarFilter>(initialFilter);
  const [brightness, setBrightness] = useState(100);
  const [contrastVal, setContrastVal] = useState(100);
  const [activeTab, setActiveTab] = useState<'crop' | 'filters' | 'adjust'>('crop');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  // Load Image
  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      imageRef.current = img;
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
      setFilter(initialFilter);
      setBrightness(100);
      setContrastVal(100);
    };
  }, [isOpen, imageSrc, initialFilter]);

  // Handle Drag / Pan
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getFilterCss = (flt: AvatarFilter): string => {
    switch (flt) {
      case 'grayscale':
        return 'grayscale(100%)';
      case 'warm':
        return 'sepia(25%) saturate(120%) brightness(102%)';
      case 'cool':
        return 'hue-rotate(185deg) saturate(90%) brightness(105%)';
      case 'contrast':
        return 'contrast(125%) brightness(102%)';
      case 'sepia':
        return 'sepia(70%) contrast(105%) brightness(95%)';
      case 'vintage':
        return 'sepia(35%) contrast(110%) brightness(95%) saturate(115%)';
      case 'dramatic':
        return 'contrast(140%) brightness(95%) saturate(110%)';
      case 'noir':
        return 'grayscale(100%) contrast(150%) brightness(90%)';
      case 'vivid':
        return 'saturate(150%) contrast(110%) brightness(103%)';
      case 'none':
      default:
        return 'none';
    }
  };

  // Perform Final Crop & Export via Canvas
  const handleApply = () => {
    const img = imageRef.current;
    if (!img) return;

    const exportSize = 400; // High-res avatar export (400x400)
    const canvas = document.createElement('canvas');
    canvas.width = exportSize;
    canvas.height = exportSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Apply Filters & Adjustments
    const filterString = `${getFilterCss(filter)} brightness(${brightness}%) contrast(${contrastVal}%)`;
    ctx.filter = filterString;

    // Center pivot
    ctx.translate(exportSize / 2, exportSize / 2);
    ctx.rotate((rotation * Math.PI) / 180);

    // Compute scaled dimensions based on viewport crop frame (220px display box)
    const scaleFactor = exportSize / 220;
    const drawWidth = img.width * zoom * scaleFactor;
    const drawHeight = img.height * zoom * scaleFactor;
    const drawX = -drawWidth / 2 + offset.x * scaleFactor;
    const drawY = -drawHeight / 2 + offset.y * scaleFactor;

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

    const croppedUrl = canvas.toDataURL('image/jpeg', 0.92);
    onApply(croppedUrl, filter);
    onClose();
  };

  if (!isOpen) return null;

  const filtersList: { id: AvatarFilter; label: string }[] = [
    { id: 'none', label: 'Natural' },
    { id: 'grayscale', label: 'B & W' },
    { id: 'warm', label: 'Warm Glow' },
    { id: 'cool', label: 'Cool Executive' },
    { id: 'contrast', label: 'Crisp Punch' },
    { id: 'sepia', label: 'Sepia Classic' },
    { id: 'vintage', label: 'Vintage Film' },
    { id: 'dramatic', label: 'Dramatic' },
    { id: 'noir', label: 'Noir Contrast' },
    { id: 'vivid', label: 'Vivid Studio' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col border border-slate-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2">
            <Crop className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-800">Photo Editor & Studio Crop</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Crop Viewport */}
        <div className="relative bg-slate-950 flex items-center justify-center h-72 overflow-hidden select-none cursor-move">
          {/* Circular Crop Overlay Mask */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            <div className="w-56 h-56 rounded-full border-2 border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.55)]" />
          </div>

          {/* Interactive Image Frame */}
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="absolute flex items-center justify-center transition-transform duration-75"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
              filter: `${getFilterCss(filter)} brightness(${brightness}%) contrast(${contrastVal}%)`,
            }}
          >
            <img
              src={imageSrc}
              alt="Crop target"
              className="max-w-none pointer-events-none"
              style={{ maxHeight: '280px', objectFit: 'contain' }}
            />
          </div>

          <div className="absolute bottom-2 text-center text-[10px] text-white/70 bg-black/50 px-3 py-1 rounded-full pointer-events-none z-20">
            Drag photo to position inside circle
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
          <button
            type="button"
            onClick={() => setActiveTab('crop')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'crop'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Crop className="w-3.5 h-3.5" />
            <span>Crop & Rotate</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('filters')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'filters'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>10 Pro Filters</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('adjust')}
            className={`flex-1 py-2.5 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'adjust'
                ? 'border-blue-600 text-blue-600 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Tone Adjust</span>
          </button>
        </div>

        {/* Tab Controls Content */}
        <div className="p-4 space-y-3 bg-white">
          {activeTab === 'crop' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-slate-500" />
                  <span>Zoom Scale</span>
                </span>
                <span className="font-mono text-slate-500 text-[11px]">{Math.round(zoom * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.6"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Rotate 90°</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setRotation(0);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-600 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
                  <span>Reset Frame</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'filters' && (
            <div className="grid grid-cols-5 gap-1.5 max-h-40 overflow-y-auto">
              {filtersList.map((flt) => (
                <button
                  key={flt.id}
                  type="button"
                  onClick={() => setFilter(flt.id)}
                  className={`p-2 rounded-xl border text-[10px] font-bold text-center transition-all cursor-pointer ${
                    filter === flt.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs font-black ring-1 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50/50'
                  }`}
                >
                  <div
                    className="w-full h-8 rounded-md mb-1 bg-slate-300 overflow-hidden"
                    style={{ filter: getFilterCss(flt.id) }}
                  >
                    <img src={imageSrc} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="truncate block">{flt.label}</span>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'adjust' && (
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>Brightness</span>
                  </span>
                  <span className="font-mono text-slate-500 text-[11px]">{brightness}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="140"
                  value={brightness}
                  onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <Contrast className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Contrast</span>
                  </span>
                  <span className="font-mono text-slate-500 text-[11px]">{contrastVal}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="150"
                  value={contrastVal}
                  onChange={(e) => setContrastVal(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2.5 px-5 py-3 border-t border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply to Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
};
