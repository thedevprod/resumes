'use client';

import React, { useEffect } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { Resume } from '@/lib/db/schema';
import { ResumeContent, ResumeCustomization, ResumeLanguage } from '@/lib/types/resume';
import { ResumeEditor } from './ResumeEditor';

interface Props {
  resume: Resume;
}

export const EditorInitializer: React.FC<Props> = ({ resume }) => {
  const initResume = useResumeStore((state) => state.initResume);

  useEffect(() => {
    try {
      const content: ResumeContent = JSON.parse(resume.contentJson);
      const customization: ResumeCustomization = JSON.parse(resume.customizationJson);

      initResume({
        id: resume.id,
        title: resume.title,
        language: resume.language as ResumeLanguage,
        templateId: resume.templateId,
        content,
        customization,
      });
    } catch (err) {
      console.error('Failed to parse resume JSON data:', err);
    }
  }, [resume, initResume]);

  return <ResumeEditor />;
};

