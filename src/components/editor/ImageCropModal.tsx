'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Crop,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Check,
  Sliders,
  RefreshCw,
  Sun,
  Contrast,
  Sparkles,
} from 'lucide-react';
import { AvatarFilter } from '@/lib/types/resume';

interface ImageCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  initialFilter?: AvatarFilter;
  onClose: () => void;
  onApply: (croppedDataUrl: string, selectedFilter: AvatarFilter) => void;
}

const CROP_BOX_SIZE = 224; // Screen crop box diameter in px
const EXPORT_SIZE = 512;    // High-resolution export canvas in px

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
  const [baseSize, setBaseSize] = useState({ width: 224, height: 224 });

  const imageRef = useRef<HTMLImageElement | null>(null);

  // Initialize and load image
  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      imageRef.current = img;

      // Fit natural image within a 260px preview frame while preserving exact aspect ratio
      const maxPreviewDim = 260;
      const aspect = img.naturalWidth / img.naturalHeight;
      let w = maxPreviewDim;
      let h = maxPreviewDim;
      if (aspect >= 1) {
        w = maxPreviewDim;
        h = maxPreviewDim / aspect;
      } else {
        h = maxPreviewDim;
        w = maxPreviewDim * aspect;
      }

      setBaseSize({ width: w, height: h });
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
      setFilter(initialFilter);
      setBrightness(100);
      setContrastVal(100);
    };
  }, [isOpen, imageSrc, initialFilter]);

  // Mouse Drag / Pan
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

  // Touch Drag for mobile / trackpad
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      setDragStart({ x: touch.clientX - offset.x, y: touch.clientY - offset.y });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setOffset({
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y,
    });
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.max(0.5, Math.min(3.5, z - e.deltaY * 0.002)));
  };

  // CSS Filter string for the live interactive preview
  const getFilterCss = (flt: AvatarFilter): string => {
    switch (flt) {
      case 'grayscale':
        return 'grayscale(100%)';
      case 'warm':
        return 'sepia(30%) saturate(125%) brightness(102%)';
      case 'cool':
        return 'hue-rotate(185deg) saturate(95%) brightness(105%)';
      case 'contrast':
        return 'contrast(130%) brightness(102%)';
      case 'sepia':
        return 'sepia(75%) contrast(105%) brightness(95%)';
      case 'vintage':
        return 'sepia(35%) contrast(110%) brightness(95%) saturate(115%)';
      case 'dramatic':
        return 'contrast(145%) brightness(92%) saturate(115%)';
      case 'noir':
        return 'grayscale(100%) contrast(160%) brightness(88%)';
      case 'vivid':
        return 'saturate(155%) contrast(112%) brightness(103%)';
      case 'none':
      default:
        return 'none';
    }
  };

  // Pure JavaScript Pixel Filter Engine (guarantees 100% identical filters across all browsers)
  const applyPixelFilters = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    targetFilter: AvatarFilter,
    targetBrightness: number,
    targetContrast: number
  ) => {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    const bFactor = targetBrightness / 100;
    const cFactor = targetContrast / 100;

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      // 1. Brightness
      if (targetBrightness !== 100) {
        r = r * bFactor;
        g = g * bFactor;
        b = b * bFactor;
      }

      // 2. Contrast
      if (targetContrast !== 100) {
        r = ((r - 128) * cFactor) + 128;
        g = ((g - 128) * cFactor) + 128;
        b = ((b - 128) * cFactor) + 128;
      }

      // 3. Pro Filter / Tone
      switch (targetFilter) {
        case 'grayscale': {
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          r = g = b = gray;
          break;
        }
        case 'noir': {
          let gray = 0.299 * r + 0.587 * g + 0.114 * b;
          gray = ((gray - 128) * 1.55) + 128; // High-contrast black and white
          r = g = b = gray;
          break;
        }
        case 'sepia': {
          const sr = (r * 0.393) + (g * 0.769) + (b * 0.189);
          const sg = (r * 0.349) + (g * 0.686) + (b * 0.168);
          const sb = (r * 0.272) + (g * 0.534) + (b * 0.131);
          r = sr;
          g = sg;
          b = sb;
          break;
        }
        case 'warm': {
          // Warm golden studio tone: boosted reds & amber warmth, reduced harsh blue
          r = r * 1.12 + 10;
          g = g * 1.05 + 4;
          b = b * 0.86 - 4;
          break;
        }
        case 'cool': {
          // Crisp executive cyan-blue tone
          r = r * 0.90 - 4;
          g = g * 0.98;
          b = b * 1.14 + 10;
          break;
        }
        case 'vintage': {
          // Muted cinematic film tone
          const vr = (r * 0.393) + (g * 0.769) + (b * 0.189);
          const vg = (r * 0.349) + (g * 0.686) + (b * 0.168);
          const vb = (r * 0.272) + (g * 0.534) + (b * 0.131);
          r = r * 0.55 + vr * 0.45;
          g = g * 0.55 + vg * 0.45;
          b = b * 0.55 + vb * 0.45;
          break;
        }
        case 'dramatic': {
          // Rich shadows and punchy contrast
          r = ((r - 128) * 1.4) + 128;
          g = ((g - 128) * 1.4) + 128;
          b = ((b - 128) * 1.4) + 128;
          break;
        }
        case 'contrast': {
          // Crisp clarity
          r = ((r - 128) * 1.25) + 128;
          g = ((g - 128) * 1.25) + 128;
          b = ((b - 128) * 1.25) + 128;
          break;
        }
        case 'vivid': {
          // High saturation studio vibrance
          const avg = (r + g + b) / 3;
          r = avg + (r - avg) * 1.5;
          g = avg + (g - avg) * 1.5;
          b = avg + (b - avg) * 1.5;
          break;
        }
        case 'none':
        default:
          break;
      }

      // Clamp to 0..255
      data[i] = Math.min(255, Math.max(0, r));
      data[i + 1] = Math.min(255, Math.max(0, g));
      data[i + 2] = Math.min(255, Math.max(0, b));
    }

    ctx.putImageData(imgData, 0, 0);
  };

  // Perform Exact Pixel-Aligned Crop & Export
  const handleApply = () => {
    const img = imageRef.current;
    if (!img) return;

    const canvas = document.createElement('canvas');
    canvas.width = EXPORT_SIZE;
    canvas.height = EXPORT_SIZE;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Scale factor from screen preview crop box (224px) to high-res export (512px)
    const exportScale = EXPORT_SIZE / CROP_BOX_SIZE;

    // Scaled dimensions and offset on the export canvas
    const drawWidth = baseSize.width * zoom * exportScale;
    const drawHeight = baseSize.height * zoom * exportScale;
    const drawOffsetX = offset.x * exportScale;
    const drawOffsetY = offset.y * exportScale;

    // Fill canvas background with clean white in case transparent png
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);

    // Coordinate transformation:
    // 1. Move to canvas center + user dragged offset
    ctx.translate(EXPORT_SIZE / 2 + drawOffsetX, EXPORT_SIZE / 2 + drawOffsetY);
    // 2. Rotate around image center
    ctx.rotate((rotation * Math.PI) / 180);
    // 3. Draw image centered
    ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);

    // Reset transformation matrix before pixel manipulation
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Apply pixel filters (bakes filter, brightness, and contrast directly into pixel values)
    applyPixelFilters(ctx, EXPORT_SIZE, EXPORT_SIZE, filter, brightness, contrastVal);

    // Export high-quality JPEG (94% quality)
    const croppedUrl = canvas.toDataURL('image/jpeg', 0.94);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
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
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Crop Viewport */}
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
          onWheel={handleWheel}
          className="relative bg-slate-950 flex items-center justify-center h-76 overflow-hidden select-none cursor-grab active:cursor-grabbing"
        >
          {/* Circular Crop Overlay Guide */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            <div
              className="rounded-full border-2 border-white/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] relative"
              style={{ width: `${CROP_BOX_SIZE}px`, height: `${CROP_BOX_SIZE}px` }}
            >
              {/* Subtle alignment crosshair ticks */}
              <div className="absolute top-1/3 left-0 right-0 border-t border-white/20" />
              <div className="absolute top-2/3 left-0 right-0 border-t border-white/20" />
              <div className="absolute left-1/3 top-0 bottom-0 border-l border-white/20" />
              <div className="absolute left-2/3 top-0 bottom-0 border-l border-white/20" />
            </div>
          </div>

          {/* Interactive Image Frame (Centered + Offset + Rotated + Scaled) */}
          <div
            className="absolute flex items-center justify-center pointer-events-none"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
              filter: `${getFilterCss(filter)} brightness(${brightness}%) contrast(${contrastVal}%)`,
              transformOrigin: 'center center',
            }}
          >
            <img
              src={imageSrc}
              alt="Crop target"
              className="max-w-none pointer-events-none"
              style={{
                width: `${baseSize.width}px`,
                height: `${baseSize.height}px`,
                objectFit: 'contain',
              }}
            />
          </div>

          <div className="absolute bottom-2 text-center text-[10px] text-white/80 bg-black/60 px-3 py-1 rounded-full pointer-events-none z-20">
            Drag photo to frame inside circle • Scroll or slider to zoom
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
            <Sparkles className="w-3.5 h-3.5" />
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
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.5, Math.round((z - 0.1) * 10) / 10))}
                  className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                  title="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.1) * 10) / 10))}
                  className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                  title="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Rotate 90° ({rotation}°)</span>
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
