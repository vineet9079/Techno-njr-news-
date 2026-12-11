import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, Volume2, Globe } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function AudioNewsPage() {
  const { articles } = useAppStore();
  const published = articles.filter((a) => a.status === 'Published');
  const [activeId, setActiveId] = useState(published[0]?.id || '');
  const [audioLang, setAudioLang] = useState('en');
  const [rate, setRate] = useState(1);
  const [status, setStatus] = useState('idle'); // idle | playing | paused
  const [progress, setProgress] = useState(0);

  const activeArticle = published.find((a) => a.id === activeId) || published[0];

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const getSpokenText = (art) => {
    if (!art) return '';
    return audioLang === 'hi' && art.contentHi
      ? `${art.titleHi || art.title}. ${art.contentHi}`
      : `${art.title}. ${art.content}`;
  };

  const handlePlay = () => {
    if (!window.speechSynthesis || !activeArticle) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }
    window.speechSynthesis.cancel();
    const text = getSpokenText(activeArticle);
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = audioLang === 'hi' ? 'hi-IN' : 'en-IN';
    utter.rate = rate;
    utter.onboundary = (ev) => {
      if (text.length > 0 && typeof ev.charIndex === 'number') {
        setProgress(Math.min(100, Math.round((ev.charIndex / text.length) * 100)));
      }
    };
    utter.onend = () => {
      setStatus('idle');
      setProgress(100);
    };
    setProgress(5);
    setStatus('playing');
    window.speechSynthesis.speak(utter);
  };

  const handlePause = () => {
    if (window.speechSynthesis && status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  };

  const handleStop = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setStatus('idle');
    setProgress(0);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta inline-flex items-center gap-1.5">
          <Volume2 className="w-4 h-4" /> Spoken Newsroom
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Audio News</h1>
        <p className="text-sm text-ink/70 mt-1">
          Listen to campus reports with browser text-to-speech, adjustable playback speed, and English / Hindi support.
        </p>
      </div>

      {activeArticle && (
        <div className="bg-navy text-ivory rounded p-6 border-t-4 border-terracotta space-y-4 shadow-editorial">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-gold font-bold uppercase tracking-wider">Now Playing Desk</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  handleStop();
                  setAudioLang((l) => (l === 'en' ? 'hi' : 'en'));
                }}
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded"
              >
                <Globe className="w-3.5 h-3.5 text-gold" />
                {audioLang === 'en' ? 'English (en-IN)' : 'हिंदी (hi-IN)'}
              </button>
              <select
                value={rate}
                onChange={(e) => {
                  setRate(Number(e.target.value));
                  handleStop();
                }}
                className="bg-[#0B1120] border border-white/15 rounded px-2 py-1 text-ivory"
              >
                <option value={0.75}>0.75x</option>
                <option value={1}>1.0x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2.0x</option>
              </select>
            </div>
          </div>

          <h2 className="font-editorial text-2xl font-bold leading-snug">
            {audioLang === 'hi' && activeArticle.titleHi ? activeArticle.titleHi : activeArticle.title}
          </h2>

          <div className="space-y-1.5">
            <div className="h-2 bg-white/15 rounded overflow-hidden">
              <div className="h-full bg-terracotta transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex justify-between text-[11px] text-ivory/65">
              <span>Status: {status}</span>
              <span>{progress}%</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {status === 'playing' ? (
              <button type="button" onClick={handlePause} className="inline-flex items-center gap-1.5 bg-gold text-navy font-bold px-4 py-2 rounded text-xs">
                <Pause className="w-4 h-4" /> Pause
              </button>
            ) : (
              <button type="button" onClick={handlePlay} className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory font-semibold px-4 py-2 rounded text-xs">
                <Play className="w-4 h-4" /> {status === 'paused' ? 'Resume' : 'Play Article'}
              </button>
            )}
            <button type="button" onClick={handleStop} className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-ivory px-3 py-2 rounded text-xs">
              <Square className="w-3.5 h-3.5" /> Stop
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {published.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() => {
              handleStop();
              setActiveId(art.id);
            }}
            className={`text-left p-4 rounded border transition ${
              activeId === art.id
                ? 'bg-sand border-terracotta'
                : 'bg-ivory border-navy/15 hover:bg-sand/50'
            }`}
          >
            <div className="text-[10px] font-bold uppercase text-terracotta">{art.category}</div>
            <div className="font-editorial font-bold text-base text-navy mt-0.5">{art.title}</div>
            <div className="text-xs text-ink/60 mt-1">{art.readTime} • {art.author}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
