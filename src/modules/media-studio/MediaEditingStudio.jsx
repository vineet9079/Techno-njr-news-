import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  Scissors,
  Trash2,
  Undo2,
  Redo2,
  Upload,
  Film,
  Image as ImageIcon,
  Type,
  Music,
  Volume2,
  VolumeX,
  Download,
  Sliders,
  Layers,
  MousePointer2,
  ZoomIn,
  ZoomOut,
  Plus,
} from 'lucide-react';
import { generateId } from '../../utils/helpers';

const ASPECT_PRESETS = {
  '16:9': { w: 640, h: 360, label: '16:9 Broadcast HD' },
  '9:16': { w: 360, h: 640, label: '9:16 Campus Reel' },
  '1:1': { w: 480, h: 480, label: '1:1 Square Feed' },
  '4:5': { w: 400, h: 500, label: '4:5 Editorial Portrait' },
};

const INITIAL_CLIPS = [
  {
    id: 'clip-v1',
    track: 'V1',
    type: 'image',
    name: 'Campus Building Establishing',
    src: '/images/campus-building.png',
    start: 0,
    duration: 5,
    transitionIn: 'fadeIn',
    transitionOut: 'dissolve',
    props: {
      brightness: 100,
      contrast: 105,
      saturation: 100,
      temperature: 0,
      exposure: 100,
      blur: 0,
      opacity: 100,
      scale: 100,
      rotation: 0,
      posX: 0,
      posY: 0,
      crop: 0,
    },
  },
  {
    id: 'clip-v2',
    track: 'V1',
    type: 'image',
    name: 'Techno NJR Main Gate',
    src: '/images/campus-gate.png',
    start: 5,
    duration: 5,
    transitionIn: 'slide',
    transitionOut: 'fadeOut',
    props: {
      brightness: 102,
      contrast: 100,
      saturation: 105,
      temperature: 5,
      exposure: 100,
      blur: 0,
      opacity: 100,
      scale: 100,
      rotation: 0,
      posX: 0,
      posY: 0,
      crop: 0,
    },
  },
  {
    id: 'clip-t1',
    track: 'T1',
    type: 'text',
    name: 'News Lower Third',
    text: 'BREAKING: Robotics Lab Secures ₹45L Drone Research Grant',
    subtext: 'TECHNO NJR NEWS • UDAIPUR CAMPUS DESK',
    stylePreset: 'lower-third',
    start: 0.5,
    duration: 6,
    transitionIn: 'slide',
    transitionOut: 'fadeOut',
    props: { opacity: 100, scale: 100, posX: 0, posY: 0, rotation: 0 },
  },
  {
    id: 'clip-a1',
    track: 'A1',
    type: 'audio',
    name: 'Newsroom Bed (Sample Track)',
    src: '',
    start: 0,
    duration: 10,
    volume: 80,
    muted: false,
    fadeIn: 1,
    fadeOut: 1.5,
    waveform: [22, 48, 65, 42, 78, 88, 54, 62, 70, 44, 58, 82, 66, 38, 52, 75, 48, 30, 60, 40],
  },
];

const INITIAL_BIN = [
  { id: 'bin-1', name: 'campus-building.png', type: 'image', src: '/images/campus-building.png' },
  { id: 'bin-2', name: 'campus-gate.png', type: 'image', src: '/images/campus-gate.png' },
  { id: 'bin-3', name: 'techno-njr-logo.png', type: 'image', src: '/images/techno-njr-logo.png' },
];

export default function MediaEditingStudio() {
  const [mediaBin, setMediaBin] = useState(INITIAL_BIN);
  const [clips, setClips] = useState(INITIAL_CLIPS);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const [selectedClipId, setSelectedClipId] = useState('clip-v1');
  const [previewBinItem, setPreviewBinItem] = useState(INITIAL_BIN[0]);
  const [activeTool, setActiveTool] = useState('select');
  const [playhead, setPlayhead] = useState(1.2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timelineZoom, setTimelineZoom] = useState(52); // px per second
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [exportRes, setExportRes] = useState('720p');
  const [exportFps, setExportFps] = useState(30);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportNotice, setExportNotice] = useState('');

  const canvasRef = useRef(null);
  const imageCacheRef = useRef({});
  const totalDuration = Math.max(12, ...clips.map((c) => c.start + c.duration));
  const selectedClip = clips.find((c) => c.id === selectedClipId) || clips[0];

  const pushHistory = useCallback((nextClips) => {
    setHistory((h) => [...h.slice(-19), clips]);
    setFuture([]);
    setClips(nextClips);
  }, [clips]);

  const handleUndo = () => {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setFuture((f) => [clips, ...f]);
    setHistory((h) => h.slice(0, -1));
    setClips(prev);
  };

  const handleRedo = () => {
    if (!future.length) return;
    const next = future[0];
    setHistory((h) => [...h, clips]);
    setFuture((f) => f.slice(1));
    setClips(next);
  };

  // Playback loop
  useEffect(() => {
    if (!isPlaying) return undefined;
    const startWall = performance.now();
    const startPos = playhead;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = (now - startWall) / 1000;
      const next = startPos + elapsed;
      if (next >= totalDuration) {
        setPlayhead(0);
        setIsPlaying(false);
        return;
      }
      setPlayhead(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDuration]);

  // Program Monitor real Canvas renderer
  const renderFrameToCanvas = useCallback(
    (timeSec) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const preset = ASPECT_PRESETS[aspectRatio] || ASPECT_PRESETS['16:9'];
      if (canvas.width !== preset.w || canvas.height !== preset.h) {
        canvas.width = preset.w;
        canvas.height = preset.h;
      }
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw visual tracks V1 then V2
      const activeVisuals = clips.filter(
        (c) => (c.track === 'V1' || c.track === 'V2') && timeSec >= c.start && timeSec <= c.start + c.duration
      );

      activeVisuals.forEach((clip) => {
        const p = clip.props || {};
        const localT = timeSec - clip.start;
        let alpha = (p.opacity ?? 100) / 100;

        if (clip.transitionIn === 'fadeIn' && localT < 0.7) {
          alpha *= Math.max(0, localT / 0.7);
        }
        if (clip.transitionOut === 'fadeOut' && clip.duration - localT < 0.7) {
          alpha *= Math.max(0, (clip.duration - localT) / 0.7);
        }

        let slideOffsetX = 0;
        if (clip.transitionIn === 'slide' && localT < 0.6) {
          slideOffsetX = (1 - localT / 0.6) * canvas.width * 0.25;
        }
        let zoomBoost = 1;
        if (clip.transitionIn === 'zoom' && localT < 0.8) {
          zoomBoost = 0.85 + 0.15 * (localT / 0.8);
        }

        const img = imageCacheRef.current[clip.src];
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          const tempFilter = p.temperature > 0 ? `sepia(${Math.min(50, p.temperature)}%)` : '';
          const effBright = ((p.brightness ?? 100) * (p.exposure ?? 100)) / 100;
          ctx.filter = `brightness(${effBright}%) contrast(${p.contrast ?? 100}%) saturate(${p.saturation ?? 100}%) blur(${p.blur ?? 0}px) ${tempFilter}`.trim();

          ctx.translate(canvas.width / 2 + (p.posX || 0) + slideOffsetX, canvas.height / 2 + (p.posY || 0));
          ctx.rotate(((p.rotation || 0) * Math.PI) / 180);
          const sc = ((p.scale ?? 100) / 100) * zoomBoost * (clip.track === 'V2' ? 0.35 : 1);
          ctx.scale(sc, sc);

          const cropInset = ((p.crop || 0) / 100) * Math.min(img.naturalWidth, img.naturalHeight) * 0.4;
          const sx = cropInset;
          const sy = cropInset;
          const sw = Math.max(10, img.naturalWidth - cropInset * 2);
          const sh = Math.max(10, img.naturalHeight - cropInset * 2);

          ctx.drawImage(img, sx, sy, sw, sh, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
          ctx.restore();
        } else if (clip.src && !imageCacheRef.current[clip.src]) {
          const loader = new window.Image();
          loader.crossOrigin = 'anonymous';
          loader.src = clip.src;
          loader.onload = () => {
            imageCacheRef.current[clip.src] = loader;
            renderFrameToCanvas(timeSec);
          };
          imageCacheRef.current[clip.src] = loader;
        }
      });

      // Draw Text / Lower Thirds / News Graphics (Track T1)
      const activeTexts = clips.filter(
        (c) => c.track === 'T1' && timeSec >= c.start && timeSec <= c.start + c.duration
      );
      activeTexts.forEach((tClip) => {
        ctx.save();
        ctx.globalAlpha = (tClip.props?.opacity ?? 100) / 100;
        if (tClip.stylePreset === 'headline') {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
          ctx.fillRect(24, 24, canvas.width - 48, 66);
          ctx.fillStyle = '#BD4221';
          ctx.fillRect(24, 24, 6, 66);
          ctx.fillStyle = '#FAF8F4';
          ctx.font = 'bold 18px Georgia, serif';
          ctx.fillText(tClip.text || 'NEWS HEADLINE', 42, 54, canvas.width - 80);
          ctx.fillStyle = '#C27829';
          ctx.font = '600 11px Inter, sans-serif';
          ctx.fillText(tClip.subtext || 'TECHNO NJR NEWS', 42, 76, canvas.width - 80);
        } else {
          // Lower-third broadcast graphic
          const barY = canvas.height - 86;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
          ctx.fillRect(20, barY, canvas.width - 40, 64);
          ctx.fillStyle = '#BD4221';
          ctx.fillRect(20, barY, canvas.width - 40, 4);
          ctx.fillStyle = '#FAF8F4';
          ctx.font = 'bold 15px Georgia, serif';
          ctx.fillText(tClip.text || 'Lower Third Title', 34, barY + 30, canvas.width - 68);
          ctx.fillStyle = '#C27829';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.fillText(tClip.subtext || 'TECHNO NJR NEWS', 34, barY + 50, canvas.width - 68);
        }
        ctx.restore();
      });

      // Timecode watermark overlay in monitor
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(canvas.width - 86, 10, 76, 22);
      ctx.fillStyle = '#FAF8F4';
      ctx.font = '11px monospace';
      ctx.fillText(`00:${timeSec.toFixed(1).padStart(4, '0')}`, canvas.width - 78, 25);
    },
    [clips, aspectRatio]
  );

  useEffect(() => {
    renderFrameToCanvas(playhead);
  }, [playhead, renderFrameToCanvas]);

  const handleUploadMedia = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('audio/')
        ? 'audio'
        : file.type.startsWith('video/')
        ? 'video'
        : 'image';
      const item = { id: generateId('bin'), name: file.name, type, src: url };
      setMediaBin((prev) => [item, ...prev]);
      setPreviewBinItem(item);
    });
    e.target.value = '';
  };

  const addBinItemToTimeline = (item) => {
    const track = item.type === 'audio' ? 'A1' : item.type === 'image' ? 'V1' : 'V1';
    const newClip = {
      id: generateId('clip'),
      track,
      type: item.type === 'video' ? 'image' : item.type,
      name: item.name,
      src: item.src,
      start: Number(playhead.toFixed(1)),
      duration: 4,
      transitionIn: 'fadeIn',
      transitionOut: 'none',
      volume: 85,
      muted: false,
      fadeIn: 0.5,
      fadeOut: 0.5,
      waveform: [30, 55, 70, 45, 80, 60, 40, 65, 50, 72],
      props: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        temperature: 0,
        exposure: 100,
        blur: 0,
        opacity: 100,
        scale: 100,
        rotation: 0,
        posX: 0,
        posY: 0,
        crop: 0,
      },
    };
    pushHistory([...clips, newClip]);
    setSelectedClipId(newClip.id);
  };

  const addTextOverlayClip = (stylePreset = 'lower-third') => {
    const newClip = {
      id: generateId('txt'),
      track: 'T1',
      type: 'text',
      name: stylePreset === 'headline' ? 'Headline Banner' : 'Lower Third Graphic',
      text: stylePreset === 'headline' ? 'CAMPUS NEWS SPECIAL REPORT' : 'Student Innovation Spotlight',
      subtext: 'TECHNO NJR NEWS • UDAIPUR',
      stylePreset,
      start: Number(playhead.toFixed(1)),
      duration: 4,
      transitionIn: 'slide',
      transitionOut: 'fadeOut',
      props: { opacity: 100, scale: 100, posX: 0, posY: 0, rotation: 0 },
    };
    pushHistory([...clips, newClip]);
    setSelectedClipId(newClip.id);
  };

  const splitSelectedClip = () => {
    if (!selectedClip) return;
    if (playhead <= selectedClip.start + 0.3 || playhead >= selectedClip.start + selectedClip.duration - 0.3) {
      setExportNotice('Move playhead inside the selected clip before splitting.');
      return;
    }
    const firstDur = Number((playhead - selectedClip.start).toFixed(2));
    const secondDur = Number((selectedClip.duration - firstDur).toFixed(2));
    const firstHalf = { ...selectedClip, duration: firstDur };
    const secondHalf = {
      ...selectedClip,
      id: generateId('clip-split'),
      name: `${selectedClip.name} (Part 2)`,
      start: Number(playhead.toFixed(2)),
      duration: secondDur,
    };
    pushHistory(clips.flatMap((c) => (c.id === selectedClip.id ? [firstHalf, secondHalf] : [c])));
  };

  const deleteSelectedClip = () => {
    if (!selectedClip) return;
    const next = clips.filter((c) => c.id !== selectedClip.id);
    pushHistory(next);
    setSelectedClipId(next[0]?.id || '');
  };

  const updateSelectedClip = (patch) => {
    if (!selectedClip) return;
    setClips((prev) => prev.map((c) => (c.id === selectedClip.id ? { ...c, ...patch } : c)));
  };

  const updateSelectedClipProp = (propKey, value) => {
    if (!selectedClip) return;
    setClips((prev) =>
      prev.map((c) =>
        c.id === selectedClip.id ? { ...c, props: { ...(c.props || {}), [propKey]: value } } : c
      )
    );
  };

  // Real browser Canvas MediaRecorder WebM Export
  const handleRealWebmExport = async () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      setExportNotice(
        'Browser codec limitation: MediaRecorder / canvas.captureStream is not supported in this browser. Try Chrome or Edge for WebM export.'
      );
      return;
    }

    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : MediaRecorder.isTypeSupported('video/webm')
      ? 'video/webm'
      : '';

    if (!mimeType) {
      setExportNotice('No supported WebM video encoder found in this browser.');
      return;
    }

    setIsExporting(true);
    setExportProgress(0);
    setExportNotice(`Encoding real-time ${exportRes} WebM (${mimeType}) via browser MediaRecorder...`);

    const stream = canvas.captureStream(exportFps);
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    const exportDuration = Math.min(totalDuration, 10);
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `techno-njr-edit-${aspectRatio.replace(':', 'x')}.webm`;
      a.click();
      URL.revokeObjectURL(url);
      setIsExporting(false);
      setExportProgress(100);
      setExportNotice(
        `Exported real WebM video (${(blob.size / 1024).toFixed(1)} KB). Note: Browser-native MediaRecorder outputs WebM; MP4 H.264 requires server/FFmpeg transcoding.`
      );
    };

    recorder.start();
    const stepMs = 1000 / 20;
    let t = 0;
    const interval = setInterval(() => {
      t += stepMs / 1000;
      renderFrameToCanvas(t);
      setPlayhead(t);
      setExportProgress(Math.min(99, Math.round((t / exportDuration) * 100)));
      if (t >= exportDuration) {
        clearInterval(interval);
        recorder.stop();
      }
    }, stepMs);
  };

  const tracks = [
    { id: 'T1', label: 'T1 • Titles & Graphics', icon: Type, color: 'bg-gold/80' },
    { id: 'V2', label: 'V2 • PiP / Overlays', icon: Layers, color: 'bg-indigo-500/80' },
    { id: 'V1', label: 'V1 • Video / Visuals', icon: Film, color: 'bg-terracotta/85' },
    { id: 'A1', label: 'A1 • Audio / Voiceover', icon: Music, color: 'bg-emerald-600/80' },
  ];

  return (
    <div className="space-y-3 text-xs">
      {/* Top NLE Toolbar */}
      <div className="bg-navy border border-white/10 rounded p-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-gold uppercase tracking-wider mr-2">
            Media Editing Studio
          </span>
          <button
            type="button"
            onClick={() => setActiveTool('select')}
            className={`p-1.5 rounded ${activeTool === 'select' ? 'bg-terracotta text-ivory' : 'bg-white/5 hover:bg-white/15'}`}
            title="Selection Tool (V)"
          >
            <MousePointer2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={splitSelectedClip}
            className="p-1.5 rounded bg-white/5 hover:bg-white/15"
            title="Split Selected Clip at Playhead (Razor)"
          >
            <Scissors className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={deleteSelectedClip}
            className="p-1.5 rounded bg-white/5 hover:bg-red-500/30 text-red-300"
            title="Delete Selected Clip"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <div className="h-4 w-px bg-white/15 mx-1" />
          <button
            type="button"
            onClick={handleUndo}
            disabled={!history.length}
            className="p-1.5 rounded bg-white/5 hover:bg-white/15 disabled:opacity-35"
            title="Undo"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={!future.length}
            className="p-1.5 rounded bg-white/5 hover:bg-white/15 disabled:opacity-35"
            title="Redo"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => addTextOverlayClip('lower-third')}
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded"
          >
            <Plus className="w-3 h-3 text-gold" /> Lower Third
          </button>
          <button
            type="button"
            onClick={() => addTextOverlayClip('headline')}
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded"
          >
            <Plus className="w-3 h-3 text-terracotta" /> News Headline
          </button>
          <select
            value={aspectRatio}
            onChange={(e) => setAspectRatio(e.target.value)}
            className="bg-[#0B1120] border border-white/15 rounded px-2 py-1.5"
          >
            {Object.entries(ASPECT_PRESETS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Upper 3-Column Monitor & Inspector Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3">
        {/* Project / Media Bin & Source Preview */}
        <div className="xl:col-span-3 bg-navy border border-white/10 rounded p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold uppercase tracking-wider text-gold">Project Media Bin</span>
            <label className="inline-flex items-center gap-1 bg-terracotta hover:bg-terracotta/90 px-2 py-1 rounded cursor-pointer font-semibold">
              <Upload className="w-3 h-3" /> Import
              <input
                type="file"
                accept="image/*,video/*,audio/*"
                multiple
                onChange={handleUploadMedia}
                className="hidden"
              />
            </label>
          </div>

          {/* Source Preview Monitor */}
          <div className="bg-[#0B1120] border border-white/10 rounded p-2">
            <div className="text-[10px] uppercase tracking-wider text-ivory/50 mb-1">
              Source Monitor
            </div>
            {previewBinItem && previewBinItem.type === 'image' ? (
              <img
                src={previewBinItem.src}
                alt={previewBinItem.name}
                className="w-full h-24 object-cover rounded"
              />
            ) : (
              <div className="h-24 flex items-center justify-center text-ivory/50">
                {previewBinItem?.name || 'Select media asset'}
              </div>
            )}
          </div>

          {/* Media List */}
          <div className="space-y-1.5 max-h-48 overflow-y-auto studio-scroll">
            {mediaBin.map((item) => (
              <div
                key={item.id}
                onClick={() => setPreviewBinItem(item)}
                className="flex items-center justify-between gap-2 p-1.5 rounded bg-[#0B1120] border border-white/10 hover:border-gold/50 cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {item.type === 'audio' ? (
                    <Music className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <ImageIcon className="w-3.5 h-3.5 text-gold shrink-0" />
                  )}
                  <span className="truncate">{item.name}</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addBinItemToTimeline(item);
                  }}
                  className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-terracotta text-[10px] shrink-0"
                >
                  + Track
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Center Program Monitor */}
        <div className="xl:col-span-6 bg-navy border border-white/10 rounded p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
            <span className="font-bold uppercase tracking-wider text-gold">Program Monitor</span>
            <span className="font-mono text-[11px] text-ivory/75">
              TC 00:{playhead.toFixed(2).padStart(5, '0')} / 00:{totalDuration.toFixed(1).padStart(4, '0')}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center bg-[#060912] rounded border border-white/10 p-2 min-h-[260px]">
            <canvas
              ref={canvasRef}
              className="max-w-full max-h-[300px] rounded shadow-lg border border-white/10"
            />
          </div>

          {/* Transport Controls */}
          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPlayhead(0);
              }}
              className="p-2 rounded bg-white/10 hover:bg-white/20"
              title="Return to Start"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="px-4 py-2 rounded bg-terracotta hover:bg-terracotta/90 font-semibold inline-flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Play Sequence'}</span>
            </button>
          </div>
        </div>

        {/* Right Properties Inspector & Export Panel */}
        <div className="xl:col-span-3 bg-navy border border-white/10 rounded p-3 space-y-3 max-h-[410px] overflow-y-auto studio-scroll">
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 font-bold uppercase tracking-wider text-gold">
            <Sliders className="w-3.5 h-3.5" />
            <span>Clip Inspector</span>
          </div>

          {selectedClip ? (
            <div className="space-y-2.5">
              <div className="font-semibold text-ivory truncate">{selectedClip.name}</div>

              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-[10px] text-ivory/60">Start (s)</span>
                  <input
                    type="number"
                    step={0.5}
                    min={0}
                    value={selectedClip.start}
                    onChange={(e) => updateSelectedClip({ start: Math.max(0, Number(e.target.value)) })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1 mt-0.5"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] text-ivory/60">Duration (s)</span>
                  <input
                    type="number"
                    step={0.5}
                    min={0.5}
                    value={selectedClip.duration}
                    onChange={(e) => updateSelectedClip({ duration: Math.max(0.5, Number(e.target.value)) })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1 mt-0.5"
                  />
                </label>
              </div>

              {selectedClip.type === 'text' && (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={selectedClip.text || ''}
                    onChange={(e) => updateSelectedClip({ text: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                    placeholder="Headline text"
                  />
                  <input
                    type="text"
                    value={selectedClip.subtext || ''}
                    onChange={(e) => updateSelectedClip({ subtext: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1"
                    placeholder="Subtext"
                  />
                </div>
              )}

              {selectedClip.type === 'audio' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Volume ({selectedClip.volume}%)</span>
                    <button
                      type="button"
                      onClick={() => updateSelectedClip({ muted: !selectedClip.muted })}
                      className="p-1 rounded bg-white/10"
                    >
                      {selectedClip.muted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedClip.volume ?? 80}
                    onChange={(e) => updateSelectedClip({ volume: Number(e.target.value) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <label>
                      <span className="text-[10px] text-ivory/60">Transition In</span>
                      <select
                        value={selectedClip.transitionIn || 'none'}
                        onChange={(e) => updateSelectedClip({ transitionIn: e.target.value })}
                        className="w-full bg-[#0B1120] border border-white/15 rounded px-1.5 py-1 mt-0.5"
                      >
                        <option value="none">None</option>
                        <option value="fadeIn">Fade In</option>
                        <option value="dissolve">Dissolve</option>
                        <option value="slide">Slide</option>
                        <option value="zoom">Zoom</option>
                      </select>
                    </label>
                    <label>
                      <span className="text-[10px] text-ivory/60">Transition Out</span>
                      <select
                        value={selectedClip.transitionOut || 'none'}
                        onChange={(e) => updateSelectedClip({ transitionOut: e.target.value })}
                        className="w-full bg-[#0B1120] border border-white/15 rounded px-1.5 py-1 mt-0.5"
                      >
                        <option value="none">None</option>
                        <option value="fadeOut">Fade Out</option>
                        <option value="dissolve">Dissolve</option>
                      </select>
                    </label>
                  </div>

                  {[
                    ['brightness', 'Brightness', 50, 160],
                    ['contrast', 'Contrast', 50, 160],
                    ['saturation', 'Saturation', 0, 200],
                    ['exposure', 'Exposure', 60, 150],
                    ['temperature', 'Warmth', 0, 50],
                    ['blur', 'Blur (px)', 0, 10],
                    ['opacity', 'Opacity (%)', 10, 100],
                    ['scale', 'Scale (%)', 40, 180],
                    ['rotation', 'Rotation (°)', -180, 180],
                    ['crop', 'Crop (%)', 0, 50],
                  ].map(([key, label, min, max]) => (
                    <div key={key}>
                      <div className="flex justify-between text-[10px] text-ivory/65">
                        <span>{label}</span>
                        <span className="font-mono">{selectedClip.props?.[key] ?? 0}</span>
                      </div>
                      <input
                        type="range"
                        min={min}
                        max={max}
                        value={selectedClip.props?.[key] ?? (key === 'opacity' || key === 'scale' || key === 'brightness' || key === 'contrast' || key === 'saturation' || key === 'exposure' ? 100 : 0)}
                        onChange={(e) => updateSelectedClipProp(key, Number(e.target.value))}
                        className="w-full accent-terracotta h-1.5"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-ivory/50">Select a clip on the timeline to inspect.</p>
          )}

          {/* Export Panel */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <div className="font-bold uppercase tracking-wider text-gold">Export Sequence</div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={exportRes}
                onChange={(e) => setExportRes(e.target.value)}
                className="bg-[#0B1120] border border-white/15 rounded px-2 py-1"
              >
                <option value="720p">720p HD</option>
                <option value="1080p">1080p Full HD</option>
              </select>
              <select
                value={exportFps}
                onChange={(e) => setExportFps(Number(e.target.value))}
                className="bg-[#0B1120] border border-white/15 rounded px-2 py-1"
              >
                <option value={24}>24 fps</option>
                <option value={30}>30 fps</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleRealWebmExport}
              disabled={isExporting}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-terracotta hover:bg-terracotta/90 disabled:opacity-50 text-ivory font-semibold py-2 rounded"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExporting ? `Encoding ${exportProgress}%...` : 'Export WebM Video'}</span>
            </button>
            {exportNotice && <p className="text-[10px] text-gold leading-relaxed">{exportNotice}</p>}
          </div>
        </div>
      </div>

      {/* MULTI-TRACK TIMELINE */}
      <div className="bg-navy border border-white/10 rounded p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-3">
            <span className="font-bold uppercase tracking-wider text-gold">Multi-Track Timeline</span>
            <input
              type="range"
              min={0}
              max={totalDuration}
              step={0.1}
              value={playhead}
              onChange={(e) => setPlayhead(Number(e.target.value))}
              className="w-44 accent-terracotta"
              title="Scrub Playhead"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTimelineZoom((z) => Math.max(28, z - 8))}
              className="p-1 rounded bg-white/10"
              title="Zoom Out Timeline"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] text-ivory/60 font-mono">{timelineZoom}px/s</span>
            <button
              type="button"
              onClick={() => setTimelineZoom((z) => Math.min(96, z + 8))}
              className="p-1 rounded bg-white/10"
              title="Zoom In Timeline"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto studio-scroll">
          <div
            className="relative space-y-1.5 pb-2"
            style={{ minWidth: `${Math.max(700, totalDuration * timelineZoom + 180)}px` }}
          >
            {/* Playhead vertical needle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-terracotta z-20 pointer-events-none"
              style={{ left: `${160 + playhead * timelineZoom}px` }}
            />

            {tracks.map((tr) => {
              const Icon = tr.icon;
              const trackClips = clips.filter((c) => c.track === tr.id);
              return (
                <div key={tr.id} className="flex items-center h-11 bg-[#0B1120] rounded border border-white/10">
                  <div className="w-40 shrink-0 px-2.5 h-full flex items-center gap-1.5 border-r border-white/10 text-[11px] font-medium text-ivory/80 bg-navy/60">
                    <Icon className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="truncate">{tr.label}</span>
                  </div>
                  <div className="relative flex-1 h-full">
                    {trackClips.map((clip) => (
                      <div
                        key={clip.id}
                        onClick={() => setSelectedClipId(clip.id)}
                        className={`absolute top-1 bottom-1 rounded px-2 flex items-center justify-between overflow-hidden cursor-pointer border transition ${tr.color} ${
                          selectedClipId === clip.id
                            ? 'ring-2 ring-ivory border-white'
                            : 'border-white/20 opacity-90 hover:opacity-100'
                        }`}
                        style={{
                          left: `${clip.start * timelineZoom}px`,
                          width: `${Math.max(46, clip.duration * timelineZoom)}px`,
                        }}
                      >
                        <span className="text-[10px] font-semibold text-ivory truncate">{clip.name}</span>
                        {clip.type === 'audio' && clip.waveform && (
                          <div className="flex items-end gap-0.5 h-5 ml-2 opacity-75">
                            {clip.waveform.slice(0, 12).map((bar, i) => (
                              <span
                                key={i}
                                className="w-0.5 bg-ivory rounded-t"
                                style={{ height: `${Math.max(20, bar)}%` }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
