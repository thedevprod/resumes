'use client';

import React, { useRef, useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { PhotoShape, AvatarFilter, PersonalInfoLayout, PersonalInfoDirection } from '@/lib/types/resume';
import {
  Upload,
  User,
  Loader2,
  X,
  Sliders,
  Crop,
  Layers,
  AlignLeft,
  AlignCenter,
  Split,
  Maximize2,
  RotateCw,
  Eye,
  EyeOff,
  Sparkles,
  ArrowLeftRight,
} from 'lucide-react';
import { ImageCropModal } from './ImageCropModal';

export const PersonalInfoForm: React.FC = () => {
  const { content, updatePersonalInfo, uiLanguage, customization, updateStyle } = useResumeStore();
  const { personalInfo } = content;
  const t = translations[uiLanguage];
  const [isUploading, setIsUploading] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [tempImageForCrop, setTempImageForCrop] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const style = customization.style || {};
  const isPhotoHidden = style.photoShape === 'hidden';
  const hasPhoto = Boolean(personalInfo.avatarUrl);

  const getFilterCss = (flt?: string): string | undefined => {
    switch (flt) {
      case 'grayscale': return 'grayscale(100%)';
      case 'warm': return 'sepia(30%) saturate(125%) brightness(102%)';
      case 'cool': return 'hue-rotate(185deg) saturate(95%) brightness(105%)';
      case 'contrast': return 'contrast(130%) brightness(102%)';
      case 'sepia': return 'sepia(75%) contrast(105%) brightness(95%)';
      case 'vintage': return 'sepia(35%) contrast(110%) brightness(95%) saturate(115%)';
      case 'dramatic': return 'contrast(145%) brightness(92%) saturate(115%)';
      case 'noir': return 'grayscale(100%) contrast(160%) brightness(88%)';
      case 'vivid': return 'saturate(155%) contrast(112%) brightness(103%)';
      default: return undefined;
    }
  };
  const activeFilterCss = getFilterCss(style.avatarFilter);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset input value so re-selecting same file triggers onChange
    e.target.value = '';

    // Read immediately into local FileReader to launch the Image Editor / Cropper
    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = reader.result as string;
      setTempImageForCrop(resultStr);
      setIsCropModalOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCropApply = async (croppedDataUrl: string, selectedFilter: AvatarFilter) => {
    updatePersonalInfo({ avatarUrl: croppedDataUrl });
    updateStyle({
      // Filter is baked directly into the croppedDataUrl pixels via canvas
      avatarFilter: 'none',
      // If photo was previously hidden, unhide it automatically when user applies an image
      photoShape: isPhotoHidden ? 'circle' : (style.photoShape || 'circle'),
    });

    // Also attempt remote upload in background if user is authenticated
    try {
      // Convert base64 Data URL to Blob
      const fetchRes = await fetch(croppedDataUrl);
      const blob = await fetchRes.blob();
      const formData = new FormData();
      formData.append('file', blob, 'avatar.jpg');

      fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
        .then((r) => r.json())
        .then((data) => {
          if (data?.url) {
            updatePersonalInfo({ avatarUrl: data.url });
          }
        })
        .catch(() => {});
    } catch {}
  };

  return (
    <div className="space-y-5">
      {/* 1. Header Layout & Text Direction Studio Controls */}
      <div className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-blue-600" />
            <span>Personal Information Layout & Direction</span>
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 capitalize">
            {style.personalInfoLayout || style.headerLayout || 'classic'}
          </span>
        </div>

        {/* Layout Presets */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-600 block">Header Presentation Layout</span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
            {[
              { id: 'classic', label: 'Classic', sub: 'Photo + Title', icon: <AlignLeft className="w-3.5 h-3.5" /> },
              { id: 'split', label: 'Split', sub: 'Name & Contact', icon: <Split className="w-3.5 h-3.5" /> },
              { id: 'centered', label: 'Centered', sub: 'Balanced Axis', icon: <AlignCenter className="w-3.5 h-3.5" /> },
              { id: 'banner', label: 'Banner', sub: 'High Contrast', icon: <Maximize2 className="w-3.5 h-3.5" /> },
              { id: 'compact-inline', label: 'Compact', sub: '1-Line Flow', icon: <Sliders className="w-3.5 h-3.5" /> },
            ].map((layout) => {
              const activeLayout = style.personalInfoLayout || style.headerLayout || 'classic';
              const isSelected = activeLayout === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() =>
                    updateStyle({
                      personalInfoLayout: layout.id as PersonalInfoLayout,
                      headerLayout: (layout.id === 'compact-inline' ? 'classic' : layout.id) as any,
                    })
                  }
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-2xs font-black ring-1 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={isSelected ? 'text-blue-600' : 'text-slate-400'}>{layout.icon}</span>
                    <span className="text-[11px] font-bold leading-tight">{layout.label}</span>
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1">{layout.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Direction Controls */}
        <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[11px] font-bold text-slate-700">Text Reading Direction</span>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[11px] font-bold">
            {[
              { id: 'auto', label: 'Auto (Lang)' },
              { id: 'ltr', label: 'LTR (Left)' },
              { id: 'rtl', label: 'RTL (Right)' },
            ].map((d) => {
              const isSelected = (style.personalInfoDirection || 'auto') === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => updateStyle({ personalInfoDirection: d.id as PersonalInfoDirection })}
                  className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white font-black shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Avatar Studio & Image Uploader */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-blue-600" />
            <span>Profile Photo & Avatar Studio</span>
          </span>
          {hasPhoto && (
            <button
              type="button"
              onClick={() =>
                updateStyle({
                  photoShape: isPhotoHidden ? 'circle' : 'hidden',
                })
              }
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                isPhotoHidden
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-800'
              }`}
            >
              {isPhotoHidden ? <EyeOff className="w-3 h-3 text-amber-600" /> : <Eye className="w-3 h-3 text-emerald-600" />}
              <span>{isPhotoHidden ? 'Photo Hidden (Layout Fills)' : 'Photo Visible'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-200 border-2 border-slate-300 shrink-0 flex items-center justify-center shadow-xs">
            {hasPhoto ? (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} resume profile photo` : 'Candidate resume profile photo'}
                className={`w-full h-full object-cover ${isPhotoHidden ? 'opacity-40 grayscale' : ''}`}
                style={activeFilterCss ? { filter: activeFilterCss } : undefined}
              />
            ) : (
              <User className="w-8 h-8 text-slate-400" />
            )}
            {isUploading && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              </div>
            )}
            {isPhotoHidden && hasPhoto && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-[9px] font-bold text-white uppercase text-center px-1">
                Hidden
              </div>
            )}
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <input
              type="file"
              id="avatar-photo-upload"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              aria-label="Upload resume portrait photo"
            />
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="px-3 py-1.5 text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg shadow-2xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-blue-600" />
                <span>{hasPhoto ? 'Change Photo' : t.fields.uploadPhoto}</span>
              </button>

              {hasPhoto && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setTempImageForCrop(personalInfo.avatarUrl || '');
                      setIsCropModalOpen(true);
                    }}
                    className="px-3 py-1.5 text-xs font-bold bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 rounded-lg shadow-2xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Crop className="w-3.5 h-3.5 text-blue-600" />
                    <span>Crop & Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updatePersonalInfo({ avatarUrl: '' })}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Remove photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              JPG, PNG or WebP. Photo can be added, cropped, or hidden at any time without losing position.
            </p>
          </div>
        </div>

        {/* Avatar Shape & 10 Pro Filters Quick Strip */}
        {hasPhoto && (
          <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Photo Shapes */}
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-600 block">Photo Frame Shape</span>
                <div className="grid grid-cols-4 gap-1 text-xs">
                  {[
                    { id: 'circle', label: 'Circle' },
                    { id: 'rounded', label: 'Rounded' },
                    { id: 'square', label: 'Square' },
                    { id: 'hidden', label: 'Hidden' },
                  ].map((ps) => (
                    <button
                      key={ps.id}
                      type="button"
                      onClick={() => updateStyle({ photoShape: ps.id as PhotoShape })}
                      className={`py-1 text-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                        (style.photoShape || 'circle') === ps.id
                          ? 'border-blue-600 bg-blue-600 text-white shadow-2xs font-black'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {ps.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Size Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-600">Avatar Scale Size</span>
                  <span className="font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                    {style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : 88)}px
                  </span>
                </div>
                <input
                  type="range"
                  min="48"
                  max="160"
                  step="4"
                  value={style.customAvatarSizePx || (style.avatarSize === 'sm' ? 64 : style.avatarSize === 'lg' ? 112 : 88)}
                  onChange={(e) => updateStyle({ customAvatarSizePx: parseInt(e.target.value, 10) })}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Quick 10 Filters Strip */}
            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-bold text-slate-600 block">10 Pro Color & Lighting Filters</span>
              <div className="grid grid-cols-5 gap-1 text-[10px]">
                {[
                  { id: 'none', label: 'Natural' },
                  { id: 'grayscale', label: 'B & W' },
                  { id: 'warm', label: 'Warm' },
                  { id: 'cool', label: 'Cool' },
                  { id: 'contrast', label: 'Crisp' },
                  { id: 'sepia', label: 'Sepia' },
                  { id: 'vintage', label: 'Vintage' },
                  { id: 'dramatic', label: 'Dramatic' },
                  { id: 'noir', label: 'Noir' },
                  { id: 'vivid', label: 'Vivid' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => updateStyle({ avatarFilter: f.id as AvatarFilter })}
                    className={`py-1 text-center rounded-md border font-bold transition-all cursor-pointer ${
                      (style.avatarFilter || 'none') === f.id
                        ? 'border-blue-600 bg-blue-100 text-blue-900 font-black ring-1 ring-blue-500/20'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Text Fields (Full Name, Title, Contact Info) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="field-fullname" className="block text-xs font-bold text-slate-700 mb-1">
            {t.fields.fullName}
          </label>
          <input
            id="field-fullname"
            type="text"
            value={personalInfo.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
            placeholder="e.g. John Doe / طارق المنصوري"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="field-jobtitle" className="block text-xs font-bold text-slate-700 mb-1">
            {t.fields.jobTitle}
          </label>
          <input
            id="field-jobtitle"
            type="text"
            value={personalInfo.jobTitle}
            onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
            placeholder="e.g. Lead Software Engineer"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="field-email" className="block text-xs font-bold text-slate-700 mb-1">
            {t.fields.email}
          </label>
          <input
            id="field-email"
            type="email"
            value={personalInfo.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
            placeholder="e.g. email@domain.com"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="field-phone" className="block text-xs font-bold text-slate-700 mb-1">
            {t.fields.phone}
          </label>
          <input
            id="field-phone"
            type="text"
            value={personalInfo.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
            placeholder="e.g. +1 555 123 4567"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="field-location" className="block text-xs font-bold text-slate-700 mb-1">
            {t.fields.location}
          </label>
          <input
            id="field-location"
            type="text"
            value={personalInfo.location}
            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
            placeholder="e.g. Dubai, UAE / Paris, France"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">{t.fields.website}</label>
          <input
            type="text"
            value={personalInfo.website || ''}
            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
            placeholder="e.g. https://portfolio.dev"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900"
          />
        </div>
      </div>

      {/* Summary */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">{t.fields.summary}</label>
        <textarea
          rows={4}
          value={personalInfo.summary}
          onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
          placeholder="Brief professional profile, core competencies, and career goals..."
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-hidden bg-white text-slate-900 leading-relaxed"
        />
      </div>

      {/* Image Crop & Filter Studio Modal */}
      <ImageCropModal
        isOpen={isCropModalOpen}
        imageSrc={tempImageForCrop}
        initialFilter={style.avatarFilter}
        onClose={() => setIsCropModalOpen(false)}
        onApply={handleCropApply}
      />
    </div>
  );
};
