import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  FileImage,
  Presentation,
  RotateCw,
  ZoomIn,
  ZoomOut,
  History,
  Download,
  Sparkles,
  CheckCircle2,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { generateId, downloadTextFile } from '../../utils/helpers';
import { renderPdfFileToPages } from '../../utils/pdfRenderer';

function detectFormat(fileName = '') {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'docx' || ext === 'doc') return 'docx';
  if (ext === 'pptx' || ext === 'ppt') return 'pptx';
  if (['png', 'jpg', 'jpeg', 'webp', 'svg'].includes(ext)) return 'image';
  if (ext === 'md' || ext === 'markdown') return 'markdown';
  return 'txt';
}

export default function SmartDocumentStudio() {
  const { documentDrafts, setDocumentDrafts, addNotification } = useAppStore();
  const [activeFormat, setActiveFormat] = useState('markdown');
  const [fileName, setFileName] = useState(documentDrafts[0]?.name || 'Winter-Editorial-Brief.md');
  const [originalFileUrl, setOriginalFileUrl] = useState('');
  const [viewMode, setViewMode] = useState('article'); // article | magazine
  const [docText, setDocText] = useState(documentDrafts[0]?.content || '');
  const [fontFamily, setFontFamily] = useState('Playfair Display');
  const [fontSize, setFontSize] = useState(15);
  const [versions, setVersions] = useState(documentDrafts[0]?.versions || []);
  const [smartFeedback, setSmartFeedback] = useState('');

  // PDF workspace state
  const [pdfPages, setPdfPages] = useState([]);
  const [pdfZoom, setPdfZoom] = useState(1);
  const [pdfLoading, setPdfLoading] = useState(false);

  // PPTX slide workspace state
  const [slides, setSlides] = useState([
    { id: 'sl-1', title: 'TECHNO NJR NEWS — Editorial Strategy', body: 'Digital-first campus journalism for Winter 2026.', layout: 'title' },
    { id: 'sl-2', title: 'Key Publishing Modules', body: '• 3D Flipbook Studio PRO\n• Premiere-inspired Media Studio\n• Student Campus Voice', layout: 'bullets' },
  ]);
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);

  // Image workspace state
  const [imgSrc, setImgSrc] = useState('/images/campus-building.png');
  const [imgBrightness, setImgBrightness] = useState(100);
  const [imgContrast, setImgContrast] = useState(100);
  const [imgCaption, setImgCaption] = useState('Techno India NJR Institute of Technology — Main Academic Block');
  const [imgWidth, setImgWidth] = useState(1200);
  const imgCanvasRef = useRef(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fmt = detectFormat(file.name);
    setFileName(file.name);
    setActiveFormat(fmt);
    setOriginalFileUrl(URL.createObjectURL(file));
    setSmartFeedback('');

    if (fmt === 'pdf') {
      setPdfLoading(true);
      try {
        const res = await renderPdfFileToPages(file, { scale: 1.25, maxPages: 20 });
        setPdfPages(res.pages);
        setSmartFeedback(`Detected PDF (${res.renderedCount} pages rendered via PDF.js). Zoom, rotate, reorder, and annotate enabled.`);
      } catch (err) {
        setSmartFeedback(`Could not render PDF: ${err?.message || 'Unknown error'}`);
      } finally {
        setPdfLoading(false);
      }
    } else if (fmt === 'image') {
      const reader = new FileReader();
      reader.onload = () => setImgSrc(reader.result);
      reader.readAsDataURL(file);
      setSmartFeedback('Detected Image format — switched to Image Optimizer & Caption Workspace.');
    } else if (fmt === 'txt' || fmt === 'markdown') {
      const text = await file.text();
      setDocText(text);
      setSmartFeedback(`Loaded ${fmt.toUpperCase()} document directly into the editorial workspace.`);
    } else if (fmt === 'docx') {
      setDocText(
        `# ${file.name.replace(/\.docx?$/i, '')}\n\n[Browser Limitation Notice: Binary .docx XML containers require a server or specialized parser for full fidelity. Original file "${file.name}" is retained for download. Edit structured headings, paragraphs, and tables below for web/magazine export.]\n\n## Section 1\nStart drafting or paste formatted content here.`
      );
      setSmartFeedback('Detected DOCX — original file retained; structured editorial editor opened with clear browser-parsing disclosure.');
    } else if (fmt === 'pptx') {
      setSlides([
        {
          id: generateId('sl'),
          title: file.name.replace(/\.pptx?$/i, ''),
          body: 'Original PPTX binary retained. Browser-native editing of binary PowerPoint themes is limited; manage slide sequence, text, and layouts below.',
          layout: 'title',
        },
        {
          id: generateId('sl'),
          title: 'Key Takeaways',
          body: '• Add campus highlights\n• Reorder slides using arrows\n• Export structured deck notes',
          layout: 'bullets',
        },
      ]);
      setSelectedSlideIdx(0);
      setSmartFeedback('Detected PPTX — switched to Slide Deck Workspace (original file preserved).');
    }
    e.target.value = '';
  };

  const saveVersionSnapshot = () => {
    const snap = {
      id: generateId('ver'),
      timestamp: new Date().toISOString(),
      label: `Snapshot (${new Date().toLocaleTimeString('en-IN')})`,
      content: docText,
    };
    const nextVersions = [snap, ...versions];
    setVersions(nextVersions);
    setDocumentDrafts((prev) => [
      { id: generateId('doc'), name: fileName, format: activeFormat, content: docText, updatedAt: snap.timestamp, versions: nextVersions },
      ...prev.filter((d) => d.name !== fileName),
    ]);
    addNotification(`Saved document version for ${fileName}`);
    setSmartFeedback('Version snapshot saved locally.');
  };

  const runSmartSpellAndStructureCheck = () => {
    const words = docText.trim().split(/\s+/).filter(Boolean).length;
    const headings = (docText.match(/^#+\s/gm) || []).length;
    const doubleSpaces = (docText.match(/  +/g) || []).length;
    const longSentences = docText.split(/[.!?]+/).filter((s) => s.trim().split(/\s+/).length > 32).length;
    setSmartFeedback(
      `Content Recognition: ${words} words, ${headings} headings detected. Local Grammar/Style Assistant found ${doubleSpaces} spacing issues and ${longSentences} long sentences (>32 words).`
    );
  };

  const applyAutoLayout = () => {
    const cleaned = docText
      .replace(/  +/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    setDocText(cleaned);
    setFontFamily('Playfair Display');
    setViewMode('magazine');
    setSmartFeedback('Auto Layout applied: normalized spacing, switched to Magazine typography hierarchy.');
  };

  const exportOptimizedImage = () => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = imgSrc;
    img.onload = () => {
      const canvas = imgCanvasRef.current || document.createElement('canvas');
      const ratio = img.naturalHeight / img.naturalWidth;
      canvas.width = imgWidth;
      canvas.height = Math.round(imgWidth * ratio);
      const ctx = canvas.getContext('2d');
      ctx.filter = `brightness(${imgBrightness}%) contrast(${imgContrast}%)`;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `optimized-${fileName.replace(/\.[^.]+$/, '')}.jpg`;
      a.click();
      setSmartFeedback(`Exported optimized JPEG (${canvas.width}×${canvas.height}px).`);
    };
  };

  const movePdfPage = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= pdfPages.length) return;
    const next = [...pdfPages];
    [next[idx], next[target]] = [next[target], next[idx]];
    setPdfPages(next);
  };

  const rotatePdfPage = (idx) => {
    setPdfPages((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, rotation: ((p.rotation || 0) + 90) % 360 } : p))
    );
  };

  return (
    <div className="space-y-3 text-xs">
      {/* Top Format Detection & Upload Bar */}
      <div className="bg-navy border border-white/10 rounded p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-gold uppercase tracking-wider">Smart Document Studio</span>
          <span className="px-2 py-0.5 rounded bg-terracotta/25 border border-terracotta text-ivory font-mono uppercase text-[10px]">
            Active Mode: {activeFormat}
          </span>
          <span className="text-ivory/70 truncate max-w-[200px]">{fileName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory font-semibold px-3 py-1.5 rounded cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Open File (DOCX / PDF / PPTX / IMG / MD / TXT)</span>
            <input
              type="file"
              accept=".docx,.doc,.pdf,.pptx,.ppt,.txt,.md,.markdown,image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Quick Format Workspace Switcher */}
          <div className="flex items-center gap-1 bg-[#0B1120] p-1 rounded border border-white/10">
            {[
              ['markdown', 'DOCX / MD', FileText],
              ['pdf', 'PDF', FileText],
              ['pptx', 'PPTX', Presentation],
              ['image', 'Image', FileImage],
            ].map(([fmt, lbl, Icon]) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setActiveFormat(fmt)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] ${
                  activeFormat === fmt ? 'bg-gold text-navy font-bold' : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                <Icon className="w-3 h-3" /> {lbl}
              </button>
            ))}
          </div>

          {originalFileUrl && (
            <a
              href={originalFileUrl}
              download={fileName}
              className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded"
            >
              <Download className="w-3.5 h-3.5" /> Original File
            </a>
          )}
        </div>
      </div>

      {smartFeedback && (
        <div className="bg-gold/15 border border-gold/40 text-gold px-3 py-2 rounded flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{smartFeedback}</span>
        </div>
      )}

      {/* ADAPTIVE WORKSPACE */}
      {(activeFormat === 'markdown' || activeFormat === 'txt' || activeFormat === 'docx') && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-5 bg-navy border border-white/10 rounded p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="font-bold text-gold uppercase">Editor & Smart Tools</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={applyAutoLayout}
                  className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-1 rounded"
                >
                  <Sparkles className="w-3 h-3 text-gold" /> Auto Layout
                </button>
                <button
                  type="button"
                  onClick={runSmartSpellAndStructureCheck}
                  className="bg-white/10 hover:bg-white/20 px-2 py-1 rounded"
                >
                  Check Grammar & Structure
                </button>
                <button
                  type="button"
                  onClick={saveVersionSnapshot}
                  className="bg-terracotta hover:bg-terracotta/90 px-2 py-1 rounded font-semibold"
                >
                  Save Version
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="bg-[#0B1120] border border-white/15 rounded px-2 py-1"
              >
                <option value="Playfair Display">Playfair Display (Editorial)</option>
                <option value="Inter">Inter (Modern Sans)</option>
                <option value="JetBrains Mono">JetBrains Mono</option>
              </select>
              <label className="flex items-center gap-1.5">
                <span className="text-ivory/60">Size:</span>
                <input
                  type="range"
                  min={12}
                  max={22}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-20 accent-terracotta"
                />
              </label>
              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'article' ? 'magazine' : 'article'))}
                className="ml-auto bg-white/10 px-2 py-1 rounded"
              >
                Mode: {viewMode === 'article' ? 'Article' : 'Magazine 2-Col'}
              </button>
            </div>

            <textarea
              rows={15}
              value={docText}
              onChange={(e) => setDocText(e.target.value)}
              className="w-full bg-[#0B1120] border border-white/15 rounded p-3 font-mono text-xs text-ivory leading-relaxed"
            />

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => downloadTextFile(fileName.endsWith('.md') ? fileName : `${fileName}.md`, docText)}
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded"
              >
                <Download className="w-3.5 h-3.5" /> Export Markdown / Text
              </button>
            </div>
          </div>

          {/* Live Layout Preview */}
          <div className="xl:col-span-4 bg-ivory text-ink border border-navy/15 rounded p-6 shadow-editorial overflow-y-auto max-h-[540px]">
            <div className="text-[10px] font-bold uppercase tracking-widest text-terracotta mb-3 border-b border-navy/10 pb-1.5">
              Live {viewMode === 'magazine' ? 'Magazine Spread' : 'Article'} Preview
            </div>
            <div
              className={viewMode === 'magazine' ? 'columns-1 sm:columns-2 gap-6' : 'space-y-3'}
              style={{
                fontFamily: fontFamily === 'Playfair Display' ? '"Playfair Display", Georgia, serif' : fontFamily,
                fontSize: `${fontSize}px`,
                lineHeight: 1.65,
              }}
            >
              {docText.split('\n').map((line, idx) => {
                if (line.startsWith('# ')) {
                  return (
                    <h1 key={idx} className="font-editorial text-2xl font-bold text-navy mb-3 break-inside-avoid">
                      {line.replace(/^#\s+/, '')}
                    </h1>
                  );
                }
                if (line.startsWith('## ')) {
                  return (
                    <h2 key={idx} className="font-editorial text-lg font-bold text-terracotta mt-4 mb-1.5 break-inside-avoid">
                      {line.replace(/^##\s+/, '')}
                    </h2>
                  );
                }
                if (line.startsWith('- ')) {
                  return (
                    <li key={idx} className="ml-4 list-disc">
                      {line.replace(/^-\s+/, '')}
                    </li>
                  );
                }
                return line.trim() ? (
                  <p key={idx} className="mb-2.5">
                    {line}
                  </p>
                ) : null;
              })}
            </div>
          </div>

          {/* Version History */}
          <div className="xl:col-span-3 bg-navy border border-white/10 rounded p-3 space-y-2.5">
            <div className="flex items-center gap-1.5 font-bold text-gold uppercase border-b border-white/10 pb-2">
              <History className="w-3.5 h-3.5" /> Version History ({versions.length})
            </div>
            {versions.length === 0 ? (
              <p className="text-ivory/50">No saved snapshots yet.</p>
            ) : (
              <div className="space-y-2 max-h-[460px] overflow-y-auto studio-scroll">
                {versions.map((v) => (
                  <div key={v.id} className="p-2.5 rounded bg-[#0B1120] border border-white/10 space-y-1">
                    <div className="font-semibold text-ivory">{v.label}</div>
                    <div className="text-[10px] text-ivory/50">
                      {new Date(v.timestamp).toLocaleString('en-IN')}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDocText(v.content);
                        setSmartFeedback(`Restored version "${v.label}".`);
                      }}
                      className="text-[11px] text-gold hover:underline"
                    >
                      Restore this version
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PDF WORKSPACE */}
      {activeFormat === 'pdf' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
            <span className="font-bold text-gold uppercase">PDF Workspace (PDF.js Renderer)</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPdfZoom((z) => Math.max(0.6, z - 0.15))} className="p-1.5 rounded bg-white/10">
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono">{Math.round(pdfZoom * 100)}%</span>
              <button type="button" onClick={() => setPdfZoom((z) => Math.min(1.6, z + 0.15))} className="p-1.5 rounded bg-white/10">
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {pdfLoading ? (
            <div className="py-12 text-center text-gold">Rendering actual PDF pages with PDF.js...</div>
          ) : pdfPages.length === 0 ? (
            <div className="py-12 text-center text-ivory/60">
              Upload any local PDF file above to inspect, zoom, rotate, reorder, and annotate real PDF pages.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pdfPages.map((pg, idx) => (
                <div key={pg.pageNumber} className="bg-[#0B1120] border border-white/10 rounded p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gold">Page {idx + 1} (Orig #{pg.pageNumber})</span>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => movePdfPage(idx, -1)} className="p-1 rounded bg-white/10" title="Move Up">
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button type="button" onClick={() => movePdfPage(idx, 1)} className="p-1 rounded bg-white/10" title="Move Down">
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button type="button" onClick={() => rotatePdfPage(idx)} className="p-1 rounded bg-white/10" title="Rotate 90°">
                        <RotateCw className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-auto bg-white rounded p-2 flex items-center justify-center max-h-72">
                    <img
                      src={pg.imageDataUrl}
                      alt={`PDF Page ${pg.pageNumber}`}
                      style={{ transform: `scale(${pdfZoom}) rotate(${pg.rotation || 0}deg)` }}
                      className="max-h-64 object-contain transition"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Add editorial annotation note..."
                    value={pg.note || ''}
                    onChange={(e) =>
                      setPdfPages((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, note: e.target.value } : item))
                      )
                    }
                    className="w-full bg-navy border border-white/15 rounded px-2 py-1 text-[11px]"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PPTX SLIDE WORKSPACE */}
      {activeFormat === 'pptx' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3 bg-navy border border-white/10 rounded p-3 space-y-2">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-bold text-gold uppercase">Slides ({slides.length})</span>
              <button
                type="button"
                onClick={() =>
                  setSlides((prev) => [
                    ...prev,
                    { id: generateId('sl'), title: `Slide ${prev.length + 1}`, body: 'Add slide content...', layout: 'bullets' },
                  ])
                }
                className="inline-flex items-center gap-1 bg-terracotta px-2 py-1 rounded font-semibold"
              >
                <Plus className="w-3 h-3" /> Slide
              </button>
            </div>
            {slides.map((sl, idx) => (
              <div
                key={sl.id}
                onClick={() => setSelectedSlideIdx(idx)}
                className={`p-2 rounded border cursor-pointer flex items-center justify-between ${
                  selectedSlideIdx === idx ? 'bg-terracotta/25 border-terracotta' : 'bg-[#0B1120] border-white/10'
                }`}
              >
                <span className="truncate">{idx + 1}. {sl.title}</span>
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlides((prev) => prev.filter((_, i) => i !== idx));
                      setSelectedSlideIdx(0);
                    }}
                    className="text-red-400 p-1"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-9 bg-navy border border-white/10 rounded p-4 space-y-3">
            {slides[selectedSlideIdx] && (
              <>
                <div className="aspect-[16/9] max-w-2xl mx-auto bg-ivory text-navy rounded border-t-4 border-terracotta p-8 flex flex-col justify-center shadow-xl">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">
                    TECHNO NJR NEWS • SLIDE {selectedSlideIdx + 1}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold mb-4">
                    {slides[selectedSlideIdx].title}
                  </h2>
                  <p className="whitespace-pre-line text-sm text-ink/80 leading-relaxed">
                    {slides[selectedSlideIdx].body}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <input
                    type="text"
                    value={slides[selectedSlideIdx].title}
                    onChange={(e) =>
                      setSlides((prev) =>
                        prev.map((s, i) => (i === selectedSlideIdx ? { ...s, title: e.target.value } : s))
                      )
                    }
                    className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
                  />
                  <textarea
                    rows={3}
                    value={slides[selectedSlideIdx].body}
                    onChange={(e) =>
                      setSlides((prev) =>
                        prev.map((s, i) => (i === selectedSlideIdx ? { ...s, body: e.target.value } : s))
                      )
                    }
                    className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* IMAGE OPTIMIZER WORKSPACE */}
      {activeFormat === 'image' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 bg-navy border border-white/10 rounded p-4 flex flex-col items-center justify-center">
            <img
              src={imgSrc}
              alt={imgCaption}
              style={{ filter: `brightness(${imgBrightness}%) contrast(${imgContrast}%)` }}
              className="max-h-[380px] object-contain rounded border border-white/15"
            />
            <p className="text-xs text-ivory/75 italic mt-2">{imgCaption}</p>
            <canvas ref={imgCanvasRef} className="hidden" />
          </div>
          <div className="lg:col-span-4 bg-navy border border-white/10 rounded p-4 space-y-3">
            <div className="font-bold text-gold uppercase border-b border-white/10 pb-2">
              Image Editor & Optimizer
            </div>
            <div>
              <label className="text-ivory/65 block mb-1">Brightness ({imgBrightness}%)</label>
              <input type="range" min={50} max={150} value={imgBrightness} onChange={(e) => setImgBrightness(Number(e.target.value))} className="w-full accent-terracotta" />
            </div>
            <div>
              <label className="text-ivory/65 block mb-1">Contrast ({imgContrast}%)</label>
              <input type="range" min={50} max={150} value={imgContrast} onChange={(e) => setImgContrast(Number(e.target.value))} className="w-full accent-terracotta" />
            </div>
            <div>
              <label className="text-ivory/65 block mb-1">Export Width ({imgWidth}px)</label>
              <input type="range" min={400} max={1920} step={80} value={imgWidth} onChange={(e) => setImgWidth(Number(e.target.value))} className="w-full accent-terracotta" />
            </div>
            <div>
              <label className="text-ivory/65 block mb-1">Editorial Caption</label>
              <input type="text" value={imgCaption} onChange={(e) => setImgCaption(e.target.value)} className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5" />
            </div>
            <button
              type="button"
              onClick={exportOptimizedImage}
              className="w-full bg-terracotta hover:bg-terracotta/90 text-ivory font-semibold py-2 rounded inline-flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Export Optimized JPEG
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
