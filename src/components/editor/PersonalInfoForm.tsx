'use client';

import React, { useRef, useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { Upload, User, Loader2, Sparkles, X } from 'lucide-react';

export const PersonalInfoForm: React.FC = () => {
  const { content, updatePersonalInfo, uiLanguage } = useResumeStore();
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
          <p className="text-[11px] text-slate-500">
            JPG, PNG or WebP (max 2MB). Only necessary data, deleted upon account request.
          </p>
        </div>
      </div>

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

