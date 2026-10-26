import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  MapPin, 
  Maximize2, 
  Subtitles, 
  ArrowRight,
  ShieldCheck,
  Scale
} from 'lucide-react';
import { ClientFeedback } from '../data/testimonialsData';

interface VideoModalProps {
  testimonial: ClientFeedback | null;
  onClose: () => void;
  onEnquire: (service?: string, location?: string) => void;
}

export const TestimonialVideoModal: React.FC<VideoModalProps> = ({
  testimonial,
  onClose,
  onEnquire
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Simulate video playback progress
  useEffect(() => {
    if (!testimonial || !testimonial.videoSnippet) return;
    
    // Parse duration to seconds (e.g. "0:48" -> 48s)
    const [mins, secs] = testimonial.videoSnippet.duration.split(':').map(Number);
    const totalSeconds = (mins * 60 + secs) || 45;

    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + (100 / totalSeconds) * 0.2; // update every 200ms
        });
      }, 200);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, testimonial]);

  // Reset progress when a new testimonial opens
  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
  }, [testimonial]);

  if (!testimonial || !testimonial.videoSnippet) return null;

  const { videoSnippet } = testimonial;

  const togglePlay = () => setIsPlaying(!isPlaying);
  const restart = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl shadow-2xl border border-slate-700/80 overflow-hidden flex flex-col text-white">
        {/* Top Header */}
        <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <h3 id="video-modal-title" className="text-sm font-bold text-white flex items-center gap-2">
                <span>{testimonial.clientName}</span>
                <span className="text-[11px] font-normal text-slate-400">· {testimonial.clientRole}</span>
              </h3>
              <p className="text-[11px] text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-500" />
                <span>{testimonial.locality}</span>
                <span className="text-slate-600">·</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified Case Study
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close video player"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Display Area */}
        <div className="relative aspect-video bg-black flex flex-col justify-between overflow-hidden group">
          {/* External video iframe if an actual YouTube or external URL is configured */}
          {videoSnippet.videoUrl ? (
            <iframe
              src={videoSnippet.videoUrl}
              title={`Video testimonial from ${testimonial.clientName}`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              {/* High-fidelity Authentic Video Story Visualizer */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-blue-950 flex flex-col items-center justify-center cursor-pointer select-none"
                onClick={togglePlay}
              >
                {/* Visual Backdrop Patterns & Ambient Light */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
                <div className="absolute w-72 h-72 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

                {/* Animated Audio Waveform & Speaker Icon */}
                <div className="relative z-10 flex flex-col items-center text-center px-6">
                  <div className="w-16 h-16 rounded-full bg-slate-800/90 border-2 border-amber-500/60 shadow-xl flex items-center justify-center text-white mb-3 group-hover:scale-105 transition-transform">
                    {isPlaying ? (
                      <Pause className="w-7 h-7 text-amber-400" />
                    ) : (
                      <Play className="w-7 h-7 text-amber-400 fill-current translate-x-0.5" />
                    )}
                  </div>

                  <span className="text-xs font-semibold text-slate-200 tracking-wide">
                    {testimonial.scenario}
                  </span>

                  {/* Audio visualization bar animation when playing */}
                  <div className="flex items-center gap-1 mt-4 h-6">
                    {[40, 75, 55, 90, 60, 85, 45, 95, 70, 50, 80, 65, 40, 90, 60].map((height, idx) => (
                      <div
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          isPlaying ? 'bg-amber-400 animate-pulse' : 'bg-slate-600'
                        }`}
                        style={{
                          height: isPlaying ? `${Math.max(20, (height * (1 + (idx % 3) * 0.2)) % 100)}%` : '20%',
                          animationDelay: `${idx * 75}ms`
                        }}
                      />
                    ))}
                  </div>

                  <span className="text-[11px] text-slate-400 mt-2 font-mono">
                    Client Audio Verification · {videoSnippet.duration}
                  </span>
                </div>

                {/* Live Closed-Captions Subtitles Bar */}
                {showCaptions && (
                  <div className="absolute bottom-14 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-lg border border-slate-700/70 text-center animate-in fade-in">
                    <p className="text-xs text-amber-200 font-medium leading-relaxed">
                      "{videoSnippet.transcriptSnippet}"
                    </p>
                  </div>
                )}
              </div>

              {/* Player Overlay Controls */}
              <div className="relative z-20 mt-auto bg-gradient-to-t from-black via-black/80 to-transparent p-3 pt-6 flex flex-col gap-2">
                {/* Scrub / Progress Bar */}
                <div 
                  className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const newPct = (clickX / rect.width) * 100;
                    setProgress(Math.min(100, Math.max(0, newPct)));
                  }}
                >
                  <div 
                    className="h-full bg-amber-400 rounded-full transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Buttons Row */}
                <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="p-1 hover:text-white transition"
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                      {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 fill-current text-amber-400" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1 hover:text-white transition"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                    </button>

                    <span className="text-[11px] font-mono text-slate-400">
                      {Math.floor((progress / 100) * 45)}s / {videoSnippet.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCaptions(!showCaptions)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider transition ${
                        showCaptions ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      CC Subtitles
                    </button>

                    <button
                      type="button"
                      onClick={restart}
                      className="text-[11px] text-slate-400 hover:text-white underline ml-1"
                    >
                      Replay
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Video Narrative & Action Footer */}
        <div className="p-5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block">
              Service Provided: {testimonial.serviceType}
            </span>
            <p className="text-xs text-slate-300 max-w-md line-clamp-2">
              {videoSnippet.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire(testimonial.serviceType, testimonial.locality);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition shrink-0"
          >
            <span>Request Same Service</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
