'use client';

import React, { useRef, useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { AvatarFilter } from '@/lib/types/resume';
import {
  Upload,
  User,
  Loader2,
  X,
  Crop,
} from 'lucide-react';
import { ImageCropModal } from './ImageCropModal';

export const PersonalInfoForm: React.FC = () => {
  const { content, updatePersonalInfo, uiLanguage, customization } = useResumeStore();
  const { personalInfo } = content;
  const t = translations[uiLanguage];
  const [isUploading, setIsUploading] = useState(false);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [tempImageForCrop, setTempImageForCrop] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const style = customization.style || {};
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

  const handleCropApply = async (croppedDataUrl: string, _selectedFilter: AvatarFilter) => {
    updatePersonalInfo({ avatarUrl: croppedDataUrl });

    // Also attempt remote upload in background if user is authenticated
    try {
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
      {/* Profile Photo Management (Strictly Content Focused) */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-200 border-2 border-slate-300 shrink-0 flex items-center justify-center shadow-xs">
            {hasPhoto ? (
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName ? `${personalInfo.fullName} resume profile photo` : 'Candidate resume profile photo'}
                className="w-full h-full object-cover"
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
              JPG, PNG or WebP. Photo framing, shape, scale and filters are customized in the <strong>Design</strong> tab.
            </p>
          </div>
        </div>
      </div>

      {/* Content Form Fields */}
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
