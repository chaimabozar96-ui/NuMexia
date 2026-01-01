
import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Upload, 
  RefreshCw, 
  Sparkles, 
  Video as VideoIcon, 
  AlertCircle,
  Clock,
  Settings,
  X,
  Plus,
  Download,
  Layers,
  Zap,
  Cpu
} from 'lucide-react';
import { generateVideo } from '../services/geminiService';
import { useAppContext } from '../context/AppContext';
import { GenerationStatus } from '../types';

const LOADING_STATUSES = [
  "Deconstructing visual metadata...",
  "Mapping spatial trajectories...",
  "Initializing temporal coherence...",
  "Synthesizing motion vectors...",
  "Rendering neural frames...",
  "Finalizing cinematic export..."
];

const VideoGenerator: React.FC = () => {
  const { user, useCredits, addHistoryItem } = useAppContext();
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulation of generation progress for UX
  useEffect(() => {
    let interval: number;
    if (status === GenerationStatus.GENERATING) {
      setProgress(0);
      setStatusIndex(0);
      
      interval = window.setInterval(() => {
        setProgress(prev => {
          if (prev >= 98) return prev;
          // Progress slows down as it gets closer to 100
          const increment = prev < 30 ? 2 : prev < 70 ? 0.8 : 0.2;
          return Math.min(prev + increment, 98);
        });
      }, 200);

      const statusInterval = window.setInterval(() => {
        setStatusIndex(prev => (prev + 1) % LOADING_STATUSES.length);
      }, 4000);

      return () => {
        window.clearInterval(interval);
        window.clearInterval(statusInterval);
      };
    }
  }, [status]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() && !image) return;
    if (user.credits < 2) {
      setError("Video generation requires 2 credits.");
      return;
    }

    setStatus(GenerationStatus.GENERATING);
    setError(null);

    try {
      // Check if user has an API key selected (simulated check for Veo requirement)
      if (typeof window.aistudio !== 'undefined' && !await window.aistudio.hasSelectedApiKey()) {
        await window.aistudio.openSelectKey();
      }

      const videoUrl = await generateVideo(prompt || "Cinematic motion", image || undefined, aspectRatio);
      setProgress(100);
      setResult(videoUrl);
      useCredits(2);
      addHistoryItem({
        id: Date.now().toString(),
        type: 'video',
        prompt: prompt || "Image to motion",
        url: videoUrl,
        createdAt: Date.now()
      });
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("entity was not found")) {
        setError("API Key verification failed. Please re-select your key.");
        if (typeof window.aistudio !== 'undefined') {
          await window.aistudio.openSelectKey();
        }
      } else {
        setError("Generation failed. Veo processing can take 1-3 minutes.");
      }
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4 space-y-8">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20">
              <VideoIcon className="text-white w-6 h-6" />
            </div>
            <h1 className="text-3xl font-display font-bold">Motion Studio</h1>
          </div>
          <p className="text-gray-400 text-sm">Convert imagery to cinematic 1080p video.</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Start Image (Optional)</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`group relative w-full h-48 glass rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
                image ? 'border-indigo-500/50' : 'border-white/10 hover:border-white/30'
              }`}
            >
              {image ? (
                <>
                  <img src={image} className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-40 group-hover:opacity-60 transition-opacity" alt="Preview" />
                  <div className="relative z-10 text-white font-bold flex flex-col items-center">
                    <RefreshCw className="w-8 h-8 mb-2" />
                    <span>Change Image</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setImage(null); }}
                    className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black rounded-lg text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-600 mb-2 group-hover:text-gray-400 transition-colors" />
                  <span className="text-gray-500 group-hover:text-gray-300 text-sm font-medium">Upload source frame</span>
                  <span className="text-[10px] text-gray-600 mt-1 uppercase tracking-widest font-bold">JPG, PNG up to 10MB</span>
                </>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Motion Description</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe how the scene moves (e.g., 'Slow drone shot panning left, rain falls heavily...')"
              className="w-full h-32 glass rounded-2xl p-4 text-sm focus:ring-2 focus:ring-red-500 border-white/10 resize-none transition-all placeholder:text-gray-600 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Aspect Ratio</label>
            <div className="flex space-x-2">
              <button 
                onClick={() => setAspectRatio("16:9")}
                className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-all ${aspectRatio === "16:9" ? "bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/20" : "glass border-white/10 text-gray-400 hover:bg-white/5"}`}
              >
                16:9 Landscape
              </button>
              <button 
                onClick={() => setAspectRatio("9:16")}
                className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-all ${aspectRatio === "9:16" ? "bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/20" : "glass border-white/10 text-gray-400 hover:bg-white/5"}`}
              >
                9:16 Portrait
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={status === GenerationStatus.GENERATING || (!prompt.trim() && !image)}
            className="w-full py-5 bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold rounded-2xl shadow-xl shadow-red-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {status === GenerationStatus.GENERATING ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                <span>Generate Video (2 Credits)</span>
              </>
            )}
          </button>

          {error && (
            <div className="flex items-center space-x-2 text-red-400 text-sm p-4 glass rounded-xl border-red-500/20">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="glass rounded-[2.5rem] p-4 min-h-[550px] flex flex-col items-center justify-center relative overflow-hidden border-white/5 shadow-2xl">
          {status === GenerationStatus.IDLE && !result && (
            <div className="text-center space-y-4 max-w-sm px-6">
              <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-red-500/10 blur-xl rounded-full" />
                <VideoIcon className="text-gray-500 w-8 h-8 relative z-10" />
              </div>
              <h3 className="text-2xl font-display font-bold">NuMexia Veo Preview</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Upload an image or describe a scene to generate high-fidelity cinematic video motion using our advanced temporal diffusion engine.</p>
            </div>
          )}

          {status === GenerationStatus.GENERATING && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#030712]/90 backdrop-blur-xl">
              {/* Animated Neural Background Pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-red-600 via-transparent to-rose-600 rounded-full animate-[spin_20s_linear_infinite] blur-[120px]" />
              </div>

              <div className="relative w-full max-w-md px-8 text-center">
                <div className="relative inline-block mb-12">
                   <div className="absolute inset-0 bg-red-500/20 blur-2xl animate-pulse rounded-full" />
                   <div className="relative w-24 h-24 glass rounded-[2rem] flex items-center justify-center border-white/10">
                     <Cpu className="w-10 h-10 text-red-500 animate-[bounce_2s_infinite]" />
                   </div>
                </div>

                <h3 className="text-3xl font-display font-bold mb-3 tracking-tight">Dreaming in Motion</h3>
                
                <div className="space-y-6">
                  {/* Custom Progress Bar */}
                  <div className="relative w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-rose-500 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                    <span className="animate-pulse">{LOADING_STATUSES[statusIndex]}</span>
                    <span className="text-red-500">{Math.floor(progress)}%</span>
                  </div>

                  <p className="text-gray-500 text-xs max-w-xs mx-auto leading-relaxed italic">
                    "NuMexia is calculating millions of temporal intersections to ensure fluid cinematic coherence."
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4">
                  <div className="glass p-4 rounded-2xl flex flex-col items-center space-y-2 border-white/5 group hover:border-red-500/20 transition-all">
                    <Layers className="w-5 h-5 text-red-500/60" />
                    <span className="text-[9px] font-bold uppercase text-gray-500">Volumetric Grid</span>
                  </div>
                  <div className="glass p-4 rounded-2xl flex flex-col items-center space-y-2 border-white/5 group hover:border-red-500/20 transition-all">
                    <Zap className="w-5 h-5 text-red-500/60" />
                    <span className="text-[9px] font-bold uppercase text-gray-500">Latent Synthesis</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="w-full h-full flex flex-col p-2">
              <div className="relative flex-grow group/player overflow-hidden rounded-[1.5rem] bg-black shadow-2xl">
                <video 
                  src={result} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-6 flex justify-center space-x-4">
                <a 
                  href={result} 
                  download={`numexia-motion-${Date.now()}.mp4`} 
                  className="px-8 py-4 bg-white text-black font-bold rounded-2xl flex items-center space-x-3 hover:bg-gray-200 transition-all shadow-xl shadow-white/5 active:scale-95"
                >
                  <Download className="w-5 h-5" />
                  <span>Export 1080p</span>
                </a>
                <button className="px-8 py-4 glass text-white font-bold rounded-2xl flex items-center space-x-3 border border-white/20 hover:bg-white/10 transition-all active:scale-95">
                  <Plus className="w-5 h-5" />
                  <span>Chain Motion</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 glass p-8 rounded-[2rem] border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[50px] -z-10 transition-all group-hover:bg-red-600/10" />
          <h4 className="font-bold mb-4 flex items-center text-gray-200">
            <Settings className="w-4 h-4 mr-2 text-red-500" />
            Veo 3.1 Advanced Protocols
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-500">
            <div className="space-y-2">
              <h5 className="text-gray-300 font-bold text-xs uppercase tracking-wider">Temporal Fidelity</h5>
              <p className="leading-relaxed">Maintain scene logic by keeping your prompts focused on consistent physics. Describe lighting changes and environmental reactions for more "grounded" results.</p>
            </div>
            <div className="space-y-2">
              <h5 className="text-gray-300 font-bold text-xs uppercase tracking-wider">Camera Language</h5>
              <p className="leading-relaxed">Use professional terminology: "Tracking shot", "Dolly zoom", "Dutch angle", or "Low-angle pan" to direct the neural camera with precision.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;
