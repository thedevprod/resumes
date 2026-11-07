'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/lib/store/useResumeStore';
import { translations } from '@/lib/i18n/translations';
import { SectionColumnAssignment } from '@/lib/types/resume';
import { splitSectionsForColumns } from '@/lib/utils/templateHelpers';
import {
  ArrowUp,
  ArrowDown,
  GripVertical,
  Edit2,
  Check,
  RotateCcw,
  Sparkles,
  Columns,
  List,
  Maximize2,
  FileText,
} from 'lucide-react';

export const SectionReorder: React.FC = () => {
  const {
    customization,
    moveSection,
    reorderSections,
    resetSectionOrder,
    setCustomSectionTitle,
    setSectionColumn,
    setSectionPage,
    updateStyle,
    uiLanguage,
  } = useResumeStore();

  const pageCount = useResumeStore((state) => state.pageCount || 1);

  const t = translations[uiLanguage];
  const { sectionOrder, customSectionTitles, sectionColumns, sectionPages, style } = customization;

  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  const [selectedPageTab, setSelectedPageTab] = useState<number | 'all'>('all');
  const [draggedKey, setDraggedKey] = useState<string | null>(null);
  const [dragOverZone, setDragOverZone] = useState<SectionColumnAssignment | null>(null);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editTitleValue, setEditTitleValue] = useState<string>('');

  // Strictly determine the true column count applied to the document
  const isMultiColumn = style?.pageColumns && style.pageColumns !== 'single';
  const appliedColumnCount = !isMultiColumn
    ? 1
    : (style?.columnCount && style.columnCount > 1
        ? style.columnCount
        : (style?.pageColumns === 'three-column' ? 3 : 2));

  const activeSections = sectionOrder.filter((k) => k !== 'personal');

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
      case 'certifications':
        return 'Certifications';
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

  // Drag and drop handlers for cross-column placement
  const handleDragStart = (e: React.DragEvent, sectionKey: string) => {
    setDraggedKey(sectionKey);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', sectionKey);
  };

  const handleZoneDragOver = (e: React.DragEvent, zone: SectionColumnAssignment) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverZone !== zone) {
      setDragOverZone(zone);
    }
  };

  const handleZoneDrop = (
    e: React.DragEvent,
    targetZone: SectionColumnAssignment,
    targetPage?: number
  ) => {
    e.preventDefault();
    const sectionKey = draggedKey || e.dataTransfer.getData('text/plain');
    if (!sectionKey) return;

    setSectionColumn(sectionKey, targetZone);
    if (targetPage !== undefined) {
      setSectionPage(sectionKey, targetPage);
    }
    setDraggedKey(null);
    setDragOverZone(null);
  };

  const handleDragEnd = () => {
    setDraggedKey(null);
    setDragOverZone(null);
  };

  const renderSectionCard = (
    sectionKey: string,
    currentZone: SectionColumnAssignment,
    zoneSections?: string[]
  ) => {
    const isEditing = editingKey === sectionKey;
    const isDragging = draggedKey === sectionKey;
    const hasCustomTitle = Boolean(customSectionTitles?.[sectionKey]);
    const currentSectionPage = sectionPages?.[sectionKey] || 1;

    const zoneIdx = zoneSections ? zoneSections.indexOf(sectionKey) : -1;
    const canMoveUp = zoneSections ? zoneIdx > 0 : false;
    const canMoveDown = zoneSections ? zoneIdx >= 0 && zoneIdx < zoneSections.length - 1 : false;

    const moveWithinZone = (direction: 'up' | 'down') => {
      if (!zoneSections) return;
      const targetZoneIdx = direction === 'up' ? zoneIdx - 1 : zoneIdx + 1;
      if (targetZoneIdx < 0 || targetZoneIdx >= zoneSections.length) return;
      const targetKey = zoneSections[targetZoneIdx];

      const currentGlobalIdx = sectionOrder.indexOf(sectionKey);
      const targetGlobalIdx = sectionOrder.indexOf(targetKey);
      if (currentGlobalIdx === -1 || targetGlobalIdx === -1) return;

      const newOrder = [...sectionOrder];
      newOrder[currentGlobalIdx] = targetKey;
      newOrder[targetGlobalIdx] = sectionKey;
      reorderSections(newOrder);
    };

    return (
      <div
        key={sectionKey}
        draggable
        onDragStart={(e) => handleDragStart(e, sectionKey)}
        onDragEnd={handleDragEnd}
        className={`p-3 bg-white border rounded-xl transition-all cursor-grab active:cursor-grabbing shadow-2xs hover:shadow-xs space-y-2 ${
          isDragging
            ? 'opacity-40 border-blue-400 bg-blue-50/50 scale-[0.98]'
            : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <GripVertical className="w-4 h-4 text-slate-400 shrink-0 cursor-grab" />
            {isEditing ? (
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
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
                  className="p-1 rounded bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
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
                  className="p-1 text-slate-400 hover:text-blue-600 rounded hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Edit title"
                >
                  <Edit2 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Quick up / down mover within this column zone */}
          {zoneSections && zoneSections.length > 1 && (
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                disabled={!canMoveUp}
                onClick={(e) => {
                  e.stopPropagation();
                  moveWithinZone('up');
                }}
                className="p-1 rounded text-slate-400 hover:text-slate-800 hover:bg-slate-100 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                title="Move up in this column"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!canMoveDown}
                onClick={(e) => {
                  e.stopPropagation();
                  moveWithinZone('down');
                }}
                className="p-1 rounded text-slate-400 hover:text-slate-800 hover:bg-slate-100 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                title="Move down in this column"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Multi-Column Controls (Only shown when multiple columns are applied) */}
        {appliedColumnCount > 1 && (
          <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px]">
            <span className="text-slate-400 font-medium">Column:</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSectionColumn(sectionKey, 'full')}
                className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                  currentZone === 'full'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="Span full width across all columns"
              >
                Full Width
              </button>
              <button
                type="button"
                onClick={() => setSectionColumn(sectionKey, 'col1')}
                className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                  currentZone === 'col1'
                    ? 'bg-blue-100 text-blue-900 border-blue-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="Assign to Column 1"
              >
                Col 1
              </button>
              <button
                type="button"
                onClick={() => setSectionColumn(sectionKey, 'col2')}
                className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                  currentZone === 'col2'
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="Assign to Column 2"
              >
                Col 2
              </button>
              {appliedColumnCount === 3 && (
                <button
                  type="button"
                  onClick={() => setSectionColumn(sectionKey, 'col3')}
                  className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                    currentZone === 'col3'
                      ? 'bg-purple-100 text-purple-900 border-purple-300'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                  title="Assign to Column 3"
                >
                  Col 3
                </button>
              )}
            </div>
          </div>
        )}

        {/* Page Mover Controls: Allows instant assignment to Page 1, Page 2, or Page 3 */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px]">
          <span className="text-slate-400 font-medium">Page:</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(4, Math.max(2, pageCount)) }).map((_, pIdx) => {
              const pageNum = pIdx + 1;
              const active = currentSectionPage === pageNum;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setSectionPage(sectionKey, pageNum)}
                  className={`px-2 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Page {pageNum}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Render a column board layout for a given set of sections
  const renderColumnBoard = (sections: string[], pageTitle?: string, pageNum?: number) => {
    const split = splitSectionsForColumns(
      sections,
      style?.pageColumns || 'single',
      sectionColumns
    );

    if (appliedColumnCount === 1) {
      // Single Column Page Layout
      return (
        <div className="space-y-3">
          {pageTitle && (
            <div className="flex items-center justify-between text-xs font-black text-slate-700 bg-slate-100/90 px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>{pageTitle} — Single Column Flow</span>
              </span>
              <span className="text-[10px] font-bold text-slate-500">
                {sections.length} {sections.length === 1 ? 'section' : 'sections'}
              </span>
            </div>
          )}

          <div
            onDragOver={(e) => handleZoneDragOver(e, 'col1')}
            onDrop={(e) => handleZoneDrop(e, 'col1', pageNum)}
            className={`p-3 rounded-2xl border-2 border-dashed transition-all ${
              dragOverZone === 'col1'
                ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                : 'border-blue-200/80 bg-blue-50/20 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-blue-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>Single Column Layout (100% Page Width)</span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
                1 Column
              </span>
            </div>
            {sections.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
                Drop sections here for this page
              </div>
            ) : (
              <div className="space-y-2">
                {sections.map((key) => renderSectionCard(key, 'col1', sections))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Multi-Column Page Layout (2 or 3 Columns)
    return (
      <div className="space-y-3">
        {pageTitle && (
          <div className="flex items-center justify-between text-xs font-black text-slate-700 bg-slate-100/90 px-3 py-1.5 rounded-xl border border-slate-200">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>{pageTitle} Columns</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500">
              {sections.length} {sections.length === 1 ? 'section' : 'sections'}
            </span>
          </div>
        )}

        {/* Full-Width Spanning Sections Drop Zone */}
        <div
          onDragOver={(e) => handleZoneDragOver(e, 'full')}
          onDrop={(e) => handleZoneDrop(e, 'full', pageNum)}
          className={`p-3 rounded-2xl border-2 border-dashed transition-all ${
            dragOverZone === 'full'
              ? 'border-amber-500 bg-amber-50/70 shadow-sm'
              : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black text-slate-800 flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Full-Width Spanning Sections</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400">
              {split.fullSections.length} {split.fullSections.length === 1 ? 'section' : 'sections'}
            </span>
          </div>
          {split.fullSections.length === 0 ? (
            <div className="py-3 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
              Drag sections here to span 100% width across columns
            </div>
          ) : (
            <div className="space-y-2">
              {split.fullSections.map((key) => renderSectionCard(key, 'full', split.fullSections))}
            </div>
          )}
        </div>

        {/* Side-by-Side Columns */}
        <div
          className={`grid gap-3 ${
            appliedColumnCount === 3
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {/* Column 1 */}
          <div
            onDragOver={(e) => handleZoneDragOver(e, 'col1')}
            onDrop={(e) => handleZoneDrop(e, 'col1', pageNum)}
            className={`p-3 rounded-2xl border-2 border-dashed transition-all ${
              dragOverZone === 'col1'
                ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                : 'border-blue-200/80 bg-blue-50/20 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-blue-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>Column 1 (Left / Primary)</span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
                {style?.columnSizeRatio || (style?.pageColumns === 'two-left-sidebar' ? 33 : 50)}%
              </span>
            </div>
            {split.col1Sections.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
                Drop sections for Column 1 here
              </div>
            ) : (
              <div className="space-y-2">
                {split.col1Sections.map((key) => renderSectionCard(key, 'col1', split.col1Sections))}
              </div>
            )}
          </div>

          {/* Column 2 */}
          <div
            onDragOver={(e) => handleZoneDragOver(e, 'col2')}
            onDrop={(e) => handleZoneDrop(e, 'col2', pageNum)}
            className={`p-3 rounded-2xl border-2 border-dashed transition-all ${
              dragOverZone === 'col2'
                ? 'border-emerald-500 bg-emerald-50/70 shadow-sm'
                : 'border-emerald-200/80 bg-emerald-50/20 hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Column 2 (Right / Secondary)</span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                {100 - (style?.columnSizeRatio || (style?.pageColumns === 'two-left-sidebar' ? 33 : 50))}%
              </span>
            </div>
            {split.col2Sections.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
                Drop sections for Column 2 here
              </div>
            ) : (
              <div className="space-y-2">
                {split.col2Sections.map((key) => renderSectionCard(key, 'col2', split.col2Sections))}
              </div>
            )}
          </div>

          {/* Column 3 (if 3-column layout) */}
          {appliedColumnCount === 3 && (
            <div
              onDragOver={(e) => handleZoneDragOver(e, 'col3')}
              onDrop={(e) => handleZoneDrop(e, 'col3', pageNum)}
              className={`p-3 rounded-2xl border-2 border-dashed transition-all ${
                dragOverZone === 'col3'
                  ? 'border-purple-500 bg-purple-50/70 shadow-sm'
                  : 'border-purple-200/80 bg-purple-50/20 hover:border-purple-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-purple-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-600" />
                  <span>Column 3 (Third Rail)</span>
                </span>
              </div>
              {split.col3Sections.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl bg-white/50">
                  Drop sections for Column 3 here
                </div>
              ) : (
                <div className="space-y-2">
                  {split.col3Sections.map((key) => renderSectionCard(key, 'col3', split.col3Sections))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between text-xs text-slate-600 pb-2 border-b border-slate-200 flex-wrap gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('board')}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              viewMode === 'board'
                ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Column Board</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Sequential List</span>
          </button>
        </div>

        <button
          type="button"
          onClick={resetSectionOrder}
          className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 text-xs hover:underline cursor-pointer"
          title="Reset to default layout order"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Order</span>
        </button>
      </div>

      {/* Multi-Page Scope Switcher (shown when multi-page document) */}
      {pageCount > 1 && (
        <div className="flex items-center justify-between bg-slate-50 border border-slate-200/90 rounded-xl p-2 gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-bold text-slate-700 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Page Scope:</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedPageTab('all')}
                className={`px-2 py-0.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  selectedPageTab === 'all'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                All Pages ({pageCount})
              </button>
              {Array.from({ length: pageCount }).map((_, idx) => {
                const pageNum = idx + 1;
                const active = selectedPageTab === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setSelectedPageTab(pageNum)}
                    className={`px-2 py-0.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Page {pageNum}
                  </button>
                );
              })}
            </div>
          </div>
          <span className="text-[10px] text-slate-500 font-medium">
            {selectedPageTab === 'all'
              ? `Columns shown across all ${pageCount} pages separated by page`
              : `Showing Page ${selectedPageTab} columns`}
          </span>
        </div>
      )}

      {/* View Mode 1: Multi-Column Placement Board */}
      {viewMode === 'board' ? (
        <div className="space-y-4">
          {/* Informational banner if 1-column layout is active */}
          {appliedColumnCount === 1 && (
            <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-xl text-xs flex items-center justify-between">
              <span className="text-blue-900 font-medium">
                Document is configured with a <strong>1-Column layout</strong>. The board shows a single column flow matching your page.
              </span>
              <button
                type="button"
                onClick={() =>
                  updateStyle({
                    pageColumns: 'two-left-sidebar',
                    columnCount: 2,
                    columnSizeRatio: 33,
                  })
                }
                className="px-2.5 py-1 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shrink-0 ms-2 cursor-pointer"
              >
                Switch to 2 Columns
              </button>
            </div>
          )}

          {/* If multi-page and 'all' is selected: render columns of all pages separated by page */}
          {pageCount > 1 && selectedPageTab === 'all' ? (
            <div className="space-y-5">
              {Array.from({ length: pageCount }).map((_, pIdx) => {
                const pageNum = pIdx + 1;
                const pageSections = activeSections.filter(
                  (k) => (sectionPages?.[k] || 1) === pageNum
                );
                return (
                  <div
                    key={pageNum}
                    className="p-3.5 bg-slate-50/90 border border-slate-200/90 rounded-2xl space-y-3 shadow-2xs"
                  >
                    {renderColumnBoard(pageSections, `Page ${pageNum}`, pageNum)}
                  </div>
                );
              })}
            </div>
          ) : (
            // Single page view or specific page filtered
            renderColumnBoard(
              selectedPageTab === 'all'
                ? activeSections
                : activeSections.filter((k) => (sectionPages?.[k] || 1) === selectedPageTab),
              selectedPageTab !== 'all' ? `Page ${selectedPageTab}` : undefined,
              selectedPageTab !== 'all' ? selectedPageTab : undefined
            )
          )}
        </div>
      ) : (
        /* View Mode 2: Sequential List */
        <div className="space-y-2">
          {sectionOrder.map((sectionKey, index) => {
            const isFirst = index === 0;
            const isLast = index === sectionOrder.length - 1;
            const isEditing = editingKey === sectionKey;
            const hasCustomTitle = Boolean(customSectionTitles?.[sectionKey]);

            return (
              <div
                key={sectionKey}
                className="flex items-center justify-between p-3 bg-white border border-slate-200 hover:border-slate-300 rounded-xl shadow-2xs hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1 me-2">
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
      )}
    </div>
  );
};
