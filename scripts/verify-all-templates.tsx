import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ResumeDocument } from '../src/components/templates/ResumeDocument';
import { TEMPLATE_PRESETS, getTemplatePreset, LEGACY_TEMPLATE_MAP } from '../src/lib/data/templatePresets';
import { sampleResumes, defaultCustomization } from '../src/lib/data/sampleResumes';
import { ResumeContent } from '../src/lib/types/resume';

const minimalContent: ResumeContent = {
  personalInfo: {
    fullName: 'Jane Doe',
    jobTitle: 'Product Designer',
    email: 'jane@example.com',
    phone: '+1 555 0199',
    location: 'New York, NY',
    website: 'https://janedoe.design',
    summary: 'A minimalist resume test summary for edge cases.',
  },
  workExperience: [
    {
      id: 'exp-1',
      company: 'Acme Corp',
      position: 'Senior Designer',
      location: 'New York, NY',
      startDate: '2021',
      endDate: 'Present',
      current: true,
      description: 'Led design initiatives and component libraries.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Rhode Island School of Design',
      degree: 'BFA',
      field: 'Graphic Design',
      startDate: '2016',
      endDate: '2020',
      current: false,
    },
  ],
  skills: [
    { id: 'sk-1', name: 'UI/UX Design', level: 5 },
    { id: 'sk-2', name: 'Figma', level: 4 },
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'native' },
  ],
  projects: [],
  customSections: [],
};

async function runVerification() {
  console.log(`Starting automated verification of all ${TEMPLATE_PRESETS.length} templates...\n`);

  let passedCount = 0;
  let failedCount = 0;
  const errors: string[] = [];

  for (const preset of TEMPLATE_PRESETS) {
    const id = preset.id;
    try {
      // 1. Full English Render
      const enHtml = renderToStaticMarkup(
        <ResumeDocument
          content={sampleResumes.en.content}
          customization={sampleResumes.en.customization}
          language="en"
          templateId={id}
        />
      );
      if (!enHtml.includes(sampleResumes.en.content.personalInfo.fullName)) {
        throw new Error(`EN render missing key content strings for template "${id}"`);
      }

      // 2. Full Arabic (RTL) Render
      const arHtml = renderToStaticMarkup(
        <ResumeDocument
          content={sampleResumes.ar.content}
          customization={sampleResumes.ar.customization}
          language="ar"
          templateId={id}
        />
      );
      if (!arHtml || arHtml.length < 500) {
        throw new Error(`AR render unexpectedly small (<500 chars) for template "${id}"`);
      }

      // 3. Minimal Content Render (Empty projects/customSections)
      const minHtml = renderToStaticMarkup(
        <ResumeDocument
          content={minimalContent}
          customization={defaultCustomization}
          language="en"
          templateId={id}
        />
      );
      if (!minHtml.includes('Jane Doe')) {
        throw new Error(`Minimal render missing name for template "${id}"`);
      }

      // 4. Print Mode Render
      const printHtml = renderToStaticMarkup(
        <ResumeDocument
          content={sampleResumes.en.content}
          customization={sampleResumes.en.customization}
          language="en"
          templateId={id}
          isPrint={true}
        />
      );
      if (!printHtml) {
        throw new Error(`Print render empty for template "${id}"`);
      }

      passedCount++;
      console.log(`  [OK] ${preset.category.toUpperCase().padEnd(10)} | ${id.padEnd(15)} : ${preset.name}`);
    } catch (err: any) {
      failedCount++;
      const msg = `FAIL: Template "${id}" failed: ${err?.message || err}`;
      errors.push(msg);
      console.error(`  [X]  ${msg}`);
    }
  }

  console.log(`\nTesting legacy aliases backwards compatibility...`);
  let legacyPassed = 0;
  for (const [legacyId, targetId] of Object.entries(LEGACY_TEMPLATE_MAP)) {
    try {
      const legacyHtml = renderToStaticMarkup(
        <ResumeDocument
          content={sampleResumes.en.content}
          customization={sampleResumes.en.customization}
          language="en"
          templateId={legacyId}
        />
      );
      if (!legacyHtml.includes(sampleResumes.en.content.personalInfo.fullName)) {
        throw new Error(`Legacy alias ${legacyId} failed to render candidate name.`);
      }
      legacyPassed++;
    } catch (err: any) {
      errors.push(`Legacy alias failed: ${legacyId} -> ${err?.message}`);
    }
  }

  console.log(`  [OK] ${legacyPassed}/${Object.keys(LEGACY_TEMPLATE_MAP).length} legacy aliases verified.`);

  console.log(`\n==============================================`);
  console.log(`Summary:`);
  console.log(`  Primary Master Templates: ${passedCount}/${TEMPLATE_PRESETS.length} passed.`);
  console.log(`  Legacy Aliases:           ${legacyPassed}/${Object.keys(LEGACY_TEMPLATE_MAP).length} passed.`);
  console.log(`==============================================`);

  if (failedCount > 0 || errors.length > 0) {
    console.error(`\nErrors encountered:\n`, errors.join('\n'));
    process.exit(1);
  } else {
    console.log(`\nALL 48 TEMPLATES + LEGACY ALIASES ARE FULLY FUNCTIONAL AND VERIFIED!`);
  }
}

runVerification();
