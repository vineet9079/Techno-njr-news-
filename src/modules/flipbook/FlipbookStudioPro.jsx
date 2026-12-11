import React, { useState } from 'react';
import {
  Plus,
  Copy,
  Trash2,
  Upload,
  FileUp,
  Sparkles,
  Monitor,
  Smartphone,
  Save,
  Send,
  EyeOff,
  Download,
  GripVertical,
  Image as ImageIcon,
  Calendar,
} from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { generateId, downloadTextFile } from '../../utils/helpers';
import { renderPdfFileToPages } from '../../utils/pdfRenderer';
import FlipbookReader3D from './FlipbookReader3D';

const PAGE_TEMPLATES = [
  {
    name: 'Editorial Feature',
    type: 'feature',
    bgColor: '#FAF8F4',
    textColor: '#111827',
    accentColor: '#BD4221',
    fontFamily: 'Playfair Display',
    fontSize: 13,
    textAlign: 'left',
  },
  {
    name: 'Warm Sand Essay',
    type: 'editorial',
    bgColor: '#F3EFE9',
    textColor: '#0F172A',
    accentColor: '#C27829',
    fontFamily: 'Inter',
    fontSize: 13,
    textAlign: 'left',
  },
  {
    name: 'Dark Navy Cover',
    type: 'cover',
    bgColor: '#0F172A',
    textColor: '#FAF8F4',
    accentColor: '#C27829',
    fontFamily: 'Playfair Display',
    fontSize: 15,
    textAlign: 'left',
  },
  {
    name: 'Poetry / Campus Voice',
    type: 'voice',
    bgColor: '#FAF8F4',
    textColor: '#0F172A',
    accentColor: '#C27829',
    fontFamily: 'Playfair Display',
    fontSize: 14,
    textAlign: 'center',
  },
];

const MAGAZINE_THEMES = {
  'Heritage Editorial': { coverBg: '#0F172A', pageBg: '#FAF8F4', accent: '#BD4221', font: 'Playfair Display' },
  'Warm Sand Chronicle': { coverBg: '#1E293B', pageBg: '#F3EFE9', accent: '#C27829', font: 'Inter' },
  'Modern Gazette': { coverBg: '#111827', pageBg: '#FFFFFF', accent: '#BD4221', font: 'Playfair Display' },
};

export default function FlipbookStudioPro() {
  const { magazines, upsertMagazine, addNotification, articles } = useAppStore();
  const [selectedMagId, setSelectedMagId] = useState(magazines[0]?.id || '');
  const activeMag = magazines.find((m) => m.id === selectedMagId) || magazines[0];

  const [selectedPageIdx, setSelectedPageIdx] = useState(0);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [dragIdx, setDragIdx] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfProgress, setPdfProgress] = useState('');
  const [showAutoGen, setShowAutoGen] = useState(false);
  const [autoRawText, setAutoRawText] = useState(
    `# Techno NJR Innovation Report 2026\n\n## Autonomous Robotics Wing\nStudents across CSE and ECE built solar-assisted agricultural monitoring drones with edge AI.\n\n## Campus Cultural Highlights\nRangmanch 2026 brings 28 student clubs together for classical fusion, theatre, and photography.\n\n## Student Voices\nBuilding open-source campus tools helps first-year engineers gain practical confidence.`
  );
  const [autoTheme, setAutoTheme] = useState('Heritage Editorial');
  const [statusBanner, setStatusBanner] = useState('');

  if (!activeMag) return null;

  const selectedPage = activeMag.pages[selectedPageIdx] || activeMag.pages[0];

  const updateActiveMag = (updater) => {
    const next = typeof updater === 'function' ? updater(activeMag) : { ...activeMag, ...updater };
    upsertMagazine(next);
  };

  const updateSelectedPage = (patch) => {
    updateActiveMag((mag) => ({
      ...mag,
      pages: mag.pages.map((p, idx) => (idx === selectedPageIdx ? { ...p, ...patch } : p)),
    }));
  };

  const createNewProject = () => {
    const newMag = {
      id: generateId('mag'),
      title: `TECHNO CHRONICLE — Draft ${magazines.length + 1}`,
      subtitle: 'New Digital Magazine Project',
      issueNumber: `Vol. ${12 + magazines.length} • Draft`,
      editor: 'Editorial Desk',
      status: 'Draft',
      publishedDate: '',
      scheduledDate: '',
      theme: 'Heritage Editorial',
      coverImage: '/images/campus-building.png',
      pageSize: { width: 440, height: 600 },
      pages: [
        {
          id: generateId('pg'),
          type: 'cover',
          section: 'Front Cover',
          title: 'NEW EDITION TITLE',
          subtitle: 'TECHNO NJR NEWS',
          body: 'Add your lead cover story summary here.',
          caption: 'Techno India NJR Institute of Technology, Udaipur',
          image: '/images/campus-gate.png',
          bgColor: '#0F172A',
          textColor: '#FAF8F4',
          accentColor: '#BD4221',
          fontFamily: 'Playfair Display',
          fontSize: 15,
          textAlign: 'left',
          lineHeight: 1.5,
          padding: 28,
          showPageNumber: false,
          headerText: 'TECHNO NJR NEWS',
          footerText: 'Digital Edition',
          borderStyle: '1px solid #C27829',
          shadowStyle: 'lg',
        },
        {
          id: generateId('pg'),
          type: 'feature',
          section: 'Feature',
          title: 'Opening Feature Story',
          subtitle: 'Campus Spotlight',
          body: 'Edit this page directly in the Design & Properties inspector on the right.',
          caption: '',
          image: '',
          bgColor: '#FAF8F4',
          textColor: '#111827',
          accentColor: '#BD4221',
          fontFamily: 'Inter',
          fontSize: 13,
          textAlign: 'left',
          lineHeight: 1.6,
          padding: 28,
          showPageNumber: true,
          headerText: 'TECHNO CHRONICLE',
          footerText: 'Page',
          borderStyle: 'none',
          shadowStyle: 'md',
        },
      ],
    };
    upsertMagazine(newMag);
    setSelectedMagId(newMag.id);
    setSelectedPageIdx(0);
    setStatusBanner('Created new magazine project and saved locally.');
  };

  const addPage = (template = PAGE_TEMPLATES[0]) => {
    const newPage = {
      id: generateId('pg'),
      type: template.type,
      section: template.name,
      title: 'Untitled Magazine Page',
      subtitle: 'Section Kicker',
      body: 'Start writing editorial copy or attach a campus photograph from the inspector.',
      caption: '',
      image: '',
      bgColor: template.bgColor,
      textColor: template.textColor,
      accentColor: template.accentColor,
      fontFamily: template.fontFamily,
      fontSize: template.fontSize,
      textAlign: template.textAlign,
      lineHeight: 1.6,
      padding: 28,
      showPageNumber: template.type !== 'cover',
      headerText: activeMag.title.toUpperCase(),
      footerText: 'TECHNO NJR NEWS',
      borderStyle: 'none',
      shadowStyle: 'md',
    };
    updateActiveMag((mag) => ({ ...mag, pages: [...mag.pages, newPage] }));
    setSelectedPageIdx(activeMag.pages.length);
  };

  const duplicatePage = (idx) => {
    const copy = { ...activeMag.pages[idx], id: generateId('pg'), title: `${activeMag.pages[idx].title} (Copy)` };
    const nextPages = [...activeMag.pages];
    nextPages.splice(idx + 1, 0, copy);
    updateActiveMag({ pages: nextPages });
    setSelectedPageIdx(idx + 1);
  };

  const deletePage = (idx) => {
    if (activeMag.pages.length <= 2) {
      setStatusBanner('A flipbook requires at least 2 pages.');
      return;
    }
    const nextPages = activeMag.pages.filter((_, i) => i !== idx);
    updateActiveMag({ pages: nextPages });
    setSelectedPageIdx(Math.max(0, idx - 1));
  };

  const handleDropReorder = (targetIdx) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const nextPages = [...activeMag.pages];
    const [moved] = nextPages.splice(dragIdx, 1);
    nextPages.splice(targetIdx, 0, moved);
    updateActiveMag({ pages: nextPages });
    setSelectedPageIdx(targetIdx);
    setDragIdx(null);
  };

  // Real PDF.js import
  const handlePdfImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfLoading(true);
    setPdfProgress('Initializing PDF.js renderer...');
    try {
      const rendered = await renderPdfFileToPages(file, {
        scale: 1.4,
        maxPages: 30,
        onProgress: (done, total) => setPdfProgress(`Rendering real PDF page ${done} of ${total}...`),
      });
      const pdfPages = rendered.pages.map((p, idx) => ({
        id: generateId('pdfpg'),
        type: 'pdf-page',
        section: idx === 0 ? 'PDF Cover' : `PDF Page ${p.pageNumber}`,
        title: `${file.name} — Page ${p.pageNumber}`,
        subtitle: '',
        body: p.extractedText || '',
        caption: `${file.name} • Page ${p.pageNumber}`,
        image: p.imageDataUrl,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        accentColor: '#BD4221',
        fontFamily: 'Inter',
        fontSize: 12,
        textAlign: 'left',
        lineHeight: 1.5,
        padding: 0,
        showPageNumber: true,
        headerText: '',
        footerText: file.name,
        borderStyle: 'none',
        shadowStyle: 'md',
      }));

      const importedMag = {
        id: generateId('mag-pdf'),
        title: file.name.replace(/\.pdf$/i, ''),
        subtitle: `Imported PDF Magazine (${rendered.renderedCount} rendered pages)`,
        issueNumber: `PDF Import • ${new Date().toLocaleDateString('en-IN')}`,
        editor: 'PDF.js Direct Import',
        status: 'Draft',
        publishedDate: '',
        scheduledDate: '',
        theme: 'PDF Native',
        coverImage: pdfPages[0]?.image || '/images/campus-building.png',
        pageSize: { width: 440, height: 600 },
        pages: pdfPages,
      };
      upsertMagazine(importedMag);
      setSelectedMagId(importedMag.id);
      setSelectedPageIdx(0);
      setStatusBanner(`Successfully rendered ${rendered.renderedCount} actual PDF pages into 3D Flipbook.`);
      addNotification(`PDF "${file.name}" imported (${rendered.renderedCount} pages).`);
    } catch (err) {
      setStatusBanner(`PDF import failed: ${err?.message || 'Unable to parse file'}`);
    } finally {
      setPdfLoading(false);
      setPdfProgress('');
      e.target.value = '';
    }
  };

  // Real Image-page import
  const handleImagePageImport = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const imgPage = {
          id: generateId('imgpg'),
          type: 'image-page',
          section: 'Photo Page',
          title: file.name,
          subtitle: '',
          body: '',
          caption: file.name,
          image: reader.result,
          bgColor: '#FAF8F4',
          textColor: '#111827',
          accentColor: '#BD4221',
          fontFamily: 'Inter',
          fontSize: 12,
          textAlign: 'center',
          lineHeight: 1.5,
          padding: 0,
          showPageNumber: true,
          headerText: '',
          footerText: 'Imported Image',
          borderStyle: 'none',
          shadowStyle: 'md',
        };
        updateActiveMag((mag) => ({ ...mag, pages: [...mag.pages, imgPage] }));
      };
      reader.readAsDataURL(file);
    });
    setStatusBanner(`Added ${files.length} image page(s) to the flipbook.`);
    e.target.value = '';
  };

  // Deterministic Local Auto Magazine Generator (clearly identified as simulated AI)
  const runDeterministicAutoGenerator = () => {
    const themeSpec = MAGAZINE_THEMES[autoTheme] || MAGAZINE_THEMES['Heritage Editorial'];
    const blocks = autoRawText.split(/\n(?=##\s)/g).map((b) => b.trim()).filter(Boolean);
    const titleMatch = autoRawText.match(/^#\s+(.+)/m);
    const magTitle = titleMatch ? titleMatch[1].trim() : 'Auto-Arranged Campus Issue';

    const generatedPages = [
      {
        id: generateId('auto-cov'),
        type: 'cover',
        section: 'Front Cover',
        title: magTitle,
        subtitle: `AUTO-LAYOUT • ${autoTheme.toUpperCase()}`,
        body: `Structured from ${blocks.length} detected content sections using local deterministic layout rules.`,
        caption: 'Generated in Flipbook Studio PRO (Simulated AI Layout Engine)',
        image: '/images/campus-building.png',
        bgColor: themeSpec.coverBg,
        textColor: '#FAF8F4',
        accentColor: themeSpec.accent,
        fontFamily: themeSpec.font,
        fontSize: 15,
        textAlign: 'left',
        lineHeight: 1.5,
        padding: 28,
        showPageNumber: false,
        headerText: 'TECHNO NJR NEWS',
        footerText: 'Auto-Generated Cover',
        borderStyle: `1px solid ${themeSpec.accent}`,
        shadowStyle: 'lg',
      },
    ];

    blocks.forEach((blk, idx) => {
      const lines = blk.split('\n').filter(Boolean);
      const heading = lines[0].replace(/^#+\s*/, '');
      const body = lines.slice(1).join('\n\n') || blk;
      const lower = blk.toLowerCase();
      const detectedCat = lower.includes('robot') || lower.includes('ai')
        ? 'Tech Radar'
        : lower.includes('rangmanch') || lower.includes('cultural')
        ? 'Campus Culture'
        : 'Campus Voice';

      generatedPages.push({
        id: generateId(`auto-p-${idx}`),
        type: 'feature',
        section: detectedCat,
        title: heading,
        subtitle: `Detected Category: ${detectedCat}`,
        body,
        caption: `Local Rule Layout • Section ${idx + 1}`,
        image: idx === 0 ? '/images/campus-gate.png' : '',
        bgColor: themeSpec.pageBg,
        textColor: '#111827',
        accentColor: themeSpec.accent,
        fontFamily: themeSpec.font,
        fontSize: 13,
        textAlign: 'left',
        lineHeight: 1.6,
        padding: 28,
        showPageNumber: true,
        headerText: magTitle.toUpperCase(),
        footerText: detectedCat,
        borderStyle: 'none',
        shadowStyle: 'md',
      });
    });

    generatedPages.push({
      id: generateId('auto-back'),
      type: 'backcover',
      section: 'Back Cover',
      title: 'TECHNO NJR NEWS',
      subtitle: 'End of Issue',
      body: 'Published via Techno NJR Flipbook Studio PRO.',
      caption: '© 2026 Techno India NJR Institute of Technology',
      image: '/images/techno-njr-logo.png',
      bgColor: themeSpec.coverBg,
      textColor: '#FAF8F4',
      accentColor: themeSpec.accent,
      fontFamily: 'Inter',
      fontSize: 12,
      textAlign: 'center',
      lineHeight: 1.6,
      padding: 28,
      showPageNumber: false,
      headerText: '',
      footerText: 'UDAIPUR',
      borderStyle: 'none',
      shadowStyle: 'lg',
    });

    const newMag = {
      id: generateId('mag-auto'),
      title: magTitle,
      subtitle: `Auto-structured (${autoTheme})`,
      issueNumber: `Auto Issue • ${new Date().toLocaleDateString('en-IN')}`,
      editor: 'Flipbook Auto-Layout',
      status: 'Draft',
      publishedDate: '',
      scheduledDate: '',
      theme: autoTheme,
      coverImage: '/images/campus-building.png',
      pageSize: { width: 440, height: 600 },
      pages: generatedPages,
    };

    upsertMagazine(newMag);
    setSelectedMagId(newMag.id);
    setSelectedPageIdx(0);
    setShowAutoGen(false);
    setStatusBanner('Auto-arranged magazine created with deterministic local rules. Ready for manual editing.');
  };

  const importFromPortalArticles = () => {
    const top = articles.slice(0, 3);
    const md = `# Techno NJR Weekly Compilation\n\n${top
      .map((a) => `## ${a.title}\n${a.excerpt}\n${a.content.slice(0, 260)}...`)
      .join('\n\n')}`;
    setAutoRawText(md);
  };

  const handlePublishAction = (newStatus) => {
    const patch = {
      status: newStatus,
      publishedDate:
        newStatus === 'Published'
          ? new Date().toISOString().slice(0, 10)
          : activeMag.publishedDate,
    };
    updateActiveMag(patch);
    setStatusBanner(`Magazine "${activeMag.title}" status updated to ${newStatus}.`);
    addNotification(`Magazine "${activeMag.title}" is now ${newStatus}.`);
  };

  const handlePageImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateSelectedPage({ image: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      {/* Top Studio Command Strip */}
      <div className="bg-navy border border-white/10 rounded p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={activeMag.id}
            onChange={(e) => {
              setSelectedMagId(e.target.value);
              setSelectedPageIdx(0);
            }}
            className="bg-[#0B1120] border border-white/15 rounded px-3 py-1.5 text-xs font-semibold text-ivory max-w-[240px]"
          >
            {magazines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title} [{m.status}]
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={createNewProject}
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-ivory text-xs px-2.5 py-1.5 rounded"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Issue</span>
          </button>

          <label className="inline-flex items-center gap-1 bg-terracotta hover:bg-terracotta/90 text-ivory text-xs font-semibold px-2.5 py-1.5 rounded cursor-pointer">
            <FileUp className="w-3.5 h-3.5" />
            <span>{pdfLoading ? 'Rendering PDF...' : 'Import PDF (PDF.js)'}</span>
            <input type="file" accept="application/pdf" onChange={handlePdfImport} className="hidden" />
          </label>

          <label className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-ivory text-xs px-2.5 py-1.5 rounded cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Import Image Pages</span>
            <input type="file" accept="image/*" multiple onChange={handleImagePageImport} className="hidden" />
          </label>

          <button
            type="button"
            onClick={() => setShowAutoGen((s) => !s)}
            className="inline-flex items-center gap-1 bg-gold/20 border border-gold/50 text-gold hover:bg-gold/30 text-xs font-semibold px-2.5 py-1.5 rounded"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Auto Magazine Generator</span>
          </button>
        </div>

        {/* Publish & Export Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handlePublishAction('Draft')}
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-xs px-2.5 py-1.5 rounded"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft</span>
          </button>
          {activeMag.status === 'Published' ? (
            <button
              type="button"
              onClick={() => handlePublishAction('Draft')}
              className="inline-flex items-center gap-1 bg-amber-600/80 hover:bg-amber-600 text-xs font-semibold px-2.5 py-1.5 rounded"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Unpublish</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handlePublishAction('Published')}
              className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold px-2.5 py-1.5 rounded"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publish to Library</span>
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                `${activeMag.title.toLowerCase().replace(/\s+/g, '-')}.json`,
                JSON.stringify(activeMag, null, 2),
                'application/json'
              )
            }
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-xs px-2.5 py-1.5 rounded"
            title="Export Magazine Project JSON"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Project</span>
          </button>
        </div>
      </div>

      {(statusBanner || pdfProgress) && (
        <div className="bg-gold/15 border border-gold/40 text-gold text-xs px-3 py-2 rounded flex items-center justify-between">
          <span>{pdfProgress || statusBanner}</span>
          {statusBanner && (
            <button type="button" onClick={() => setStatusBanner('')} className="underline ml-3">
              Dismiss
            </button>
          )}
        </div>
      )}

      {/* Auto Magazine Generator Drawer */}
      {showAutoGen && (
        <div className="bg-navy border border-gold/40 rounded p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-editorial text-base font-bold text-gold">
                Automatic Magazine Generator (Deterministic Local Rules — Simulated AI)
              </h3>
              <p className="text-xs text-ivory/70">
                Detects headings (# / ##), paragraphs, and categories locally to build a multi-page 3D flipbook. No external AI API is called.
              </p>
            </div>
            <button
              type="button"
              onClick={importFromPortalArticles}
              className="text-xs bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded"
            >
              Load Latest Portal Articles
            </button>
          </div>

          <textarea
            rows={5}
            value={autoRawText}
            onChange={(e) => setAutoRawText(e.target.value)}
            className="w-full bg-[#0B1120] border border-white/15 rounded p-2.5 text-xs font-mono text-ivory"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-ivory/70">Theme:</span>
              {Object.keys(MAGAZINE_THEMES).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setAutoTheme(t)}
                  className={`px-2.5 py-1 rounded border ${
                    autoTheme === t ? 'bg-terracotta border-terracotta text-ivory' : 'border-white/15 text-ivory/70'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAutoGen(false)}
                className="px-3 py-1.5 rounded bg-white/10 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={runDeterministicAutoGenerator}
                className="px-3.5 py-1.5 rounded bg-terracotta hover:bg-terracotta/90 text-xs font-semibold"
              >
                Generate Live 3D Flipbook
              </button>
            </div>
          </div>
        </div>
      )}

      {/* THREE-PANEL FLIPBOOK PRODUCTION WORKSPACE */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT PANEL — PAGE MANAGER */}
        <div className="xl:col-span-3 bg-navy border border-white/10 rounded p-3 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Page Manager ({activeMag.pages.length})
            </h3>
            <button
              type="button"
              onClick={() => addPage(PAGE_TEMPLATES[0])}
              className="inline-flex items-center gap-1 bg-terracotta text-ivory text-[11px] font-semibold px-2 py-1 rounded"
            >
              <Plus className="w-3 h-3" /> Add Page
            </button>
          </div>

          {/* Quick Templates */}
          <div className="grid grid-cols-2 gap-1.5">
            {PAGE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.name}
                type="button"
                onClick={() => addPage(tpl)}
                className="text-[10px] text-left px-2 py-1.5 rounded bg-white/5 hover:bg-white/15 border border-white/10 truncate"
                title={`Add ${tpl.name} page`}
              >
                + {tpl.name}
              </button>
            ))}
          </div>

          {/* Draggable Page Thumbnails */}
          <div className="space-y-1.5 max-h-[540px] overflow-y-auto studio-scroll pr-1">
            {activeMag.pages.map((pg, idx) => (
              <div
                key={pg.id}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDropReorder(idx)}
                onClick={() => setSelectedPageIdx(idx)}
                className={`p-2 rounded border cursor-pointer transition flex items-center gap-2 ${
                  selectedPageIdx === idx
                    ? 'bg-terracotta/20 border-terracotta'
                    : 'bg-[#0B1120] border-white/10 hover:border-white/25'
                }`}
              >
                <GripVertical className="w-3.5 h-3.5 text-ivory/40 shrink-0 cursor-grab" />
                <div
                  className="w-8 h-10 rounded-xs border border-white/20 shrink-0 overflow-hidden flex items-center justify-center text-[9px] font-bold"
                  style={{ backgroundColor: pg.bgColor || '#FAF8F4', color: pg.textColor || '#111827' }}
                >
                  {pg.image ? (
                    <img src={pg.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    idx + 1
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold truncate">{pg.title || `Page ${idx + 1}`}</div>
                  <div className="text-[10px] text-ivory/55 truncate">
                    #{idx + 1} • {pg.section || pg.type}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicatePage(idx);
                    }}
                    className="p-1 rounded hover:bg-white/10 text-ivory/70"
                    title="Duplicate Page"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deletePage(idx);
                    }}
                    className="p-1 rounded hover:bg-red-500/20 text-red-400"
                    title="Delete Page"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CENTRE PANEL — LIVE 3D PREVIEW */}
        <div className="xl:col-span-6 space-y-2">
          <div className="bg-navy border border-white/10 rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gold uppercase tracking-wider">Live 3D Preview</span>
              <span className="text-ivory/50">•</span>
              <span className="text-ivory/75">{activeMag.title}</span>
            </div>
            <div className="flex items-center gap-1 bg-[#0B1120] p-0.5 rounded border border-white/10">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] ${
                  previewDevice === 'desktop' ? 'bg-terracotta text-ivory' : 'text-ivory/60'
                }`}
              >
                <Monitor className="w-3 h-3" /> Desktop Spread
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] ${
                  previewDevice === 'mobile' ? 'bg-terracotta text-ivory' : 'text-ivory/60'
                }`}
              >
                <Smartphone className="w-3 h-3" /> Mobile Single
              </button>
            </div>
          </div>

          <FlipbookReader3D
            magazine={activeMag}
            forceMobile={previewDevice === 'mobile'}
            initialPage={selectedPageIdx}
            onPageChange={(idx) => setSelectedPageIdx(idx)}
          />
        </div>

        {/* RIGHT PANEL — DESIGN & PROPERTIES */}
        <div className="xl:col-span-3 bg-navy border border-white/10 rounded p-3 space-y-4 max-h-[690px] overflow-y-auto studio-scroll">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold border-b border-white/10 pb-2 mb-2.5">
              Edition Metadata
            </h3>
            <div className="space-y-2 text-xs">
              <input
                type="text"
                value={activeMag.title}
                onChange={(e) => updateActiveMag({ title: e.target.value })}
                placeholder="Edition Title"
                className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
              />
              <input
                type="text"
                value={activeMag.issueNumber}
                onChange={(e) => updateActiveMag({ issueNumber: e.target.value })}
                placeholder="Issue Number"
                className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
              />
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                <input
                  type="date"
                  value={activeMag.scheduledDate || ''}
                  onChange={(e) => updateActiveMag({ scheduledDate: e.target.value, status: e.target.value ? 'Scheduled' : activeMag.status })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1 text-xs"
                  title="Schedule Publication Date"
                />
              </div>
            </div>
          </div>

          {selectedPage && (
            <div className="space-y-3 text-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gold border-b border-white/10 pb-2">
                Page #{selectedPageIdx + 1} Properties
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Section</label>
                  <input
                    type="text"
                    value={selectedPage.section || ''}
                    onChange={(e) => updateSelectedPage({ section: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Page Type</label>
                  <select
                    value={selectedPage.type}
                    onChange={(e) => updateSelectedPage({ type: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                  >
                    <option value="cover">Front Cover</option>
                    <option value="editorial">Editorial</option>
                    <option value="feature">Feature</option>
                    <option value="voice">Campus Voice</option>
                    <option value="backcover">Back Cover</option>
                    <option value="pdf-page">PDF Page</option>
                    <option value="image-page">Image Page</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-ivory/60 block mb-1">Headline / Title</label>
                <input
                  type="text"
                  value={selectedPage.title || ''}
                  onChange={(e) => updateSelectedPage({ title: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1.5"
                />
              </div>

              <div>
                <label className="text-[10px] text-ivory/60 block mb-1">Subtitle / Kicker</label>
                <input
                  type="text"
                  value={selectedPage.subtitle || ''}
                  onChange={(e) => updateSelectedPage({ subtitle: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1.5"
                />
              </div>

              <div>
                <label className="text-[10px] text-ivory/60 block mb-1">Body Copy</label>
                <textarea
                  rows={4}
                  value={selectedPage.body || ''}
                  onChange={(e) => updateSelectedPage({ body: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded p-2"
                />
              </div>

              <div>
                <label className="text-[10px] text-ivory/60 block mb-1">Caption</label>
                <input
                  type="text"
                  value={selectedPage.caption || ''}
                  onChange={(e) => updateSelectedPage({ caption: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="text-[10px] text-ivory/60 block mb-1">Page Image</label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 px-2 py-1.5 rounded cursor-pointer">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input type="file" accept="image/*" onChange={handlePageImageUpload} className="hidden" />
                  </label>
                  {selectedPage.image && (
                    <button
                      type="button"
                      onClick={() => updateSelectedPage({ image: '' })}
                      className="px-2 py-1.5 rounded bg-red-500/20 text-red-300"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Colors */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Background</label>
                  <input
                    type="color"
                    value={selectedPage.bgColor || '#FAF8F4'}
                    onChange={(e) => updateSelectedPage({ bgColor: e.target.value })}
                    className="w-full h-7 rounded bg-transparent cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Text</label>
                  <input
                    type="color"
                    value={selectedPage.textColor || '#111827'}
                    onChange={(e) => updateSelectedPage({ textColor: e.target.value })}
                    className="w-full h-7 rounded bg-transparent cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Accent</label>
                  <input
                    type="color"
                    value={selectedPage.accentColor || '#BD4221'}
                    onChange={(e) => updateSelectedPage({ accentColor: e.target.value })}
                    className="w-full h-7 rounded bg-transparent cursor-pointer"
                  />
                </div>
              </div>

              {/* Typography & Spacing */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Font Family</label>
                  <select
                    value={selectedPage.fontFamily || 'Inter'}
                    onChange={(e) => updateSelectedPage({ fontFamily: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                  >
                    <option value="Playfair Display">Playfair Display</option>
                    <option value="Inter">Inter Sans</option>
                    <option value="JetBrains Mono">JetBrains Mono</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Alignment</label>
                  <select
                    value={selectedPage.textAlign || 'left'}
                    onChange={(e) => updateSelectedPage({ textAlign: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                    <option value="justify">Justify</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Size ({selectedPage.fontSize}px)</label>
                  <input
                    type="range"
                    min={10}
                    max={22}
                    value={selectedPage.fontSize || 13}
                    onChange={(e) => updateSelectedPage({ fontSize: Number(e.target.value) })}
                    className="w-full accent-terracotta"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Leading ({selectedPage.lineHeight})</label>
                  <input
                    type="range"
                    min={1.2}
                    max={2.2}
                    step={0.1}
                    value={selectedPage.lineHeight || 1.6}
                    onChange={(e) => updateSelectedPage({ lineHeight: Number(e.target.value) })}
                    className="w-full accent-terracotta"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-ivory/60 block mb-1">Margin ({selectedPage.padding}px)</label>
                  <input
                    type="range"
                    min={12}
                    max={48}
                    value={selectedPage.padding ?? 28}
                    onChange={(e) => updateSelectedPage({ padding: Number(e.target.value) })}
                    className="w-full accent-terracotta"
                  />
                </div>
              </div>

              {/* Header, Footer & Page Numbering */}
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={selectedPage.headerText || ''}
                  onChange={(e) => updateSelectedPage({ headerText: e.target.value })}
                  placeholder="Running Header"
                  className="bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                />
                <input
                  type="text"
                  value={selectedPage.footerText || ''}
                  onChange={(e) => updateSelectedPage({ footerText: e.target.value })}
                  placeholder="Running Footer"
                  className="bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(selectedPage.showPageNumber)}
                  onChange={(e) => updateSelectedPage({ showPageNumber: e.target.checked })}
                  className="accent-terracotta"
                />
                <span>Show Page Number on Footer</span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
