'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import {
  ArrowUp,
  ArrowDown,
  GripVertical,
  Edit2,
  Check,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export const SectionReorder: React.FC = () => {
  const {
    customization,
    moveSection,
    reorderSections,
    resetSectionOrder,
    setCustomSectionTitle,
    uiLanguage,
  } = useResumeStore();

  const t = translations[uiLanguage];
  const { sectionOrder, customSectionTitles } = customization;

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editTitleValue, setEditTitleValue] = useState<string>('');

  const getDefaultTitle = (key: string) => {
    switch (key) {
      case 'personal':
        return t.sections.personal;
      case 'experience':
        return t.sections.experience;
      case 'education':
        return t.sections.education;
      case 'skills':
        return t.sections.skills;
      case 'languages':
        return t.sections.languages;
      case 'projects':
        return t.sections.projects;
      case 'custom':
        return t.sections.custom;
      default:
        return key;
    }
  };

  const getDisplayTitle = (key: string) => {
    return customSectionTitles?.[key]?.trim() || getDefaultTitle(key);
  };

  const startEditing = (key: string) => {
    setEditingKey(key);
    setEditTitleValue(customSectionTitles?.[key] || getDefaultTitle(key));
  };

  const saveEditing = (key: string) => {
    setCustomSectionTitle(key, editTitleValue.trim());
    setEditingKey(null);
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newOrder = [...sectionOrder];
    const [movedItem] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, movedItem);

    reorderSections(newOrder);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
        <span>Drag & drop or use arrows to reorganize document sections.</span>
        <button
          type="button"
          onClick={resetSectionOrder}
          className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 hover:underline cursor-pointer"
          title="Reset to default layout order"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Order</span>
        </button>
      </div>

      <div className="space-y-2">
        {sectionOrder.map((sectionKey, index) => {
          const isFirst = index === 0;
          const isLast = index === sectionOrder.length - 1;
          const isDragging = draggedIndex === index;
          const isDragTarget = dragOverIndex === index && draggedIndex !== index;
          const isEditing = editingKey === sectionKey;
          const hasCustomTitle = Boolean(customSectionTitles?.[sectionKey]);

          return (
            <div
              key={sectionKey}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={`flex items-center justify-between p-3 bg-white border rounded-xl transition-all cursor-grab active:cursor-grabbing ${
                isDragging
                  ? 'opacity-40 border-blue-400 bg-blue-50/50 scale-[0.98]'
                  : isDragTarget
                  ? 'border-blue-600 shadow-md ring-2 ring-blue-500/20 bg-blue-50/30'
                  : 'border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1 me-2">
                <GripVertical className="w-4 h-4 text-slate-400 shrink-0 cursor-grab" />
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>

                {isEditing ? (
                  <div className="flex items-center gap-1.5 flex-1">
                    <input
                      type="text"
                      value={editTitleValue}
                      onChange={(e) => setEditTitleValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEditing(sectionKey)}
                      className="px-2 py-1 text-xs font-bold border border-blue-500 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => saveEditing(sectionKey)}
                      className="p-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {getDisplayTitle(sectionKey)}
                    </span>
                    {hasCustomTitle && (
                      <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 shrink-0">
                        Custom
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => startEditing(sectionKey)}
                      className="p-1 text-slate-400 hover:text-blue-600 rounded hover:bg-slate-100 transition-colors"
                      title="Edit section title"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* Up / Down Controls */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={isFirst}
                  onClick={() => moveSection(index, 'up')}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  title={t.moveUp}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  disabled={isLast}
                  onClick={() => moveSection(index, 'down')}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer"
                  title={t.moveDown}
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
