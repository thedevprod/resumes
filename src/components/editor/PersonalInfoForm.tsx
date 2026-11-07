'use client';

import React, { useRef, useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { PhotoShape, AvatarFilter } from '@/lib/types/resume';
import { Upload, User, Loader2, Sparkles, X, Sliders } from 'lucide-react';

export const PersonalInfoForm: React.FC = () => {
  const { content, updatePersonalInfo, uiLanguage, customization, updateStyle, loadPersona, personaGender } = useResumeStore();
  const { personalInfo } = content;
  const t = translations[uiLanguage];
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      updatePersonalInfo({ avatarUrl: data.url });
    } catch (err) {
      console.error('Avatar upload failed:', err);
      // Fallback to local FileReader object URL
      const reader = new FileReader();
      reader.onload = () => {
        updatePersonalInfo({ avatarUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Avatar upload */}
      <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-200 rounded-xl">
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-200 border-2 border-slate-300 shrink-0 flex items-center justify-center">
          {personalInfo.avatarUrl ? (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName ? `${personalInfo.fullName} resume profile photo` : 'Candidate resume profile photo'}
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-8 h-8 text-slate-400" />
          )}
          {isUploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            </div>
          )}
        </div>

        <div className="space-y-1">
          <input
            type="file"
            id="avatar-photo-upload"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
            aria-label="Upload resume portrait photo"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg shadow-2xs inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-hidden"
              aria-label="Upload photo button"
            >
              <Upload className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.fields.uploadPhoto}</span>
            </button>
            {personalInfo.avatarUrl && (
              <button
                type="button"
                onClick={() => updatePersonalInfo({ avatarUrl: '' })}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-hidden"
                title="Remove photo"
                aria-label="Remove photo"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
            <span className="text-[10px] text-slate-400 font-medium">Sample photos:</span>
            <button
              type="button"
              onClick={() => updatePersonalInfo({ avatarUrl: '/women.webp' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                personalInfo.avatarUrl === '/women.webp'
                  ? 'bg-purple-100 text-purple-700 border-purple-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              👩 Woman
            </button>
            <button
              type="button"
              onClick={() => updatePersonalInfo({ avatarUrl: '/men.webp' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                personalInfo.avatarUrl === '/men.webp'
                  ? 'bg-blue-100 text-blue-700 border-blue-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              👨 Man
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            JPG, PNG or WebP (max 2MB). Only necessary data, deleted upon account request.
          </p>
        </div>
      </div>

      {/* Avatar Style & Frame Studio Quick Controls */}
      {personalInfo.avatarUrl && (
        <div className="p-3.5 bg-blue-50/60 border border-blue-200/80 rounded-2xl space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-600" />
              <span>Avatar Frame & Style Controls</span>
            </span>
            <span className="text-[10px] font-bold text-blue-700 bg-white px-2 py-0.5 rounded-full border border-blue-200">
              Live Preview
            </span>
          </div>

          {/* Quick Shapes */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-600">Photo Shape</span>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {[
                { id: 'circle', label: 'Circle' },
                { id: 'rounded', label: 'Rounded' },
                { id: 'square', label: 'Square' },
                { id: 'hidden', label: 'Hide' },
              ].map((ps) => (
                <button
                  key={ps.id}
                  type="button"
                  onClick={() => updateStyle({ photoShape: ps.id as PhotoShape })}
                  className={`py-1.5 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                    (customization.style.photoShape || 'circle') === ps.id
                      ? 'border-blue-600 bg-blue-600 text-white shadow-2xs font-black'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {ps.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-600">Photo Filter</span>
            <div className="grid grid-cols-5 gap-1 text-[11px]">
              {[
                { id: 'none', label: 'Normal' },
                { id: 'grayscale', label: 'B&W' },
                { id: 'warm', label: 'Warm' },
                { id: 'cool', label: 'Cool' },
                { id: 'contrast', label: 'Punch' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => updateStyle({ avatarFilter: f.id as AvatarFilter })}
                  className={`py-1 text-center rounded-md border font-bold transition-all cursor-pointer ${
                    (customization.style.avatarFilter || 'none') === f.id
                      ? 'border-blue-600 bg-blue-100/80 text-blue-900 font-black'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Scale Slider */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-slate-600">Avatar Scale Size</span>
              <span className="font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                {customization.style.customAvatarSizePx || (customization.style.avatarSize === 'sm' ? 64 : customization.style.avatarSize === 'lg' ? 112 : 88)}px
              </span>
            </div>
            <input
              type="range"
              min="48"
              max="160"
              step="4"
              value={customization.style.customAvatarSizePx || (customization.style.avatarSize === 'sm' ? 64 : customization.style.avatarSize === 'lg' ? 112 : 88)}
              onChange={(e) => updateStyle({ customAvatarSizePx: parseInt(e.target.value, 10) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="field-fullname" className="block text-xs font-bold text-slate-700 mb-1">{t.fields.fullName}</label>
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
          <label htmlFor="field-jobtitle" className="block text-xs font-bold text-slate-700 mb-1">{t.fields.jobTitle}</label>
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
          <label htmlFor="field-email" className="block text-xs font-bold text-slate-700 mb-1">{t.fields.email}</label>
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
          <label htmlFor="field-phone" className="block text-xs font-bold text-slate-700 mb-1">{t.fields.phone}</label>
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
          <label htmlFor="field-location" className="block text-xs font-bold text-slate-700 mb-1">{t.fields.location}</label>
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
    </div>
  );
};

