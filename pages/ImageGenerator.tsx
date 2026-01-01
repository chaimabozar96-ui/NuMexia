
import React, { useState } from 'react';
import { 
  Sparkles, 
  Download, 
  Share2, 
  RefreshCw, 
  Maximize2, 
  AlertCircle, 
  Zap, 
  Image as ImageIcon, 
  ChevronUp, 
  ChevronDown, 
  Settings2, 
  Dices, 
  Layers, 
  Camera, 
  Palette, 
  EyeOff, 
  User, 
  Clock, 
  Cpu,
  Box,
  Brush,
  Cloud,
  Film
} from 'lucide-react';
import { generateImage } from '../services/geminiService';
import { useAppContext } from '../context/AppContext';
import { GenerationStatus } from '../types';

const styles = [
  { 
    id: 'none', 
    name: 'Original', 
    icon: <Layers className="w-5 h-5" />,
    video: null,
    desc: 'Unfiltered neural output'
  },
  { 
    id: 'cinematic', 
    name: 'Cinematic', 
    icon: <Film className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2020/09/25/51159-463972684_large.mp4",
    desc: 'Deep shadows, anamorphic lens'
  },
  { 
    id: 'digital_art', 
    name: 'Digital', 
    icon: <Palette className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2021/04/12/70868-537335753_large.mp4",
    desc: 'Sharp edges, vibrant colors'
  },
  { 
    id: 'anime', 
    name: 'Anime', 
    icon: <Sparkles className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2023/10/22/186105-877292271_large.mp4",
    desc: 'Classic cel-shaded aesthetic'
  },
  { 
    id: 'photorealistic', 
    name: 'Realistic', 
    icon: <Camera className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2022/10/05/133649-757304192_large.mp4",
    desc: '8K texture, macro detail'
  },
  { 
    id: 'cyberpunk', 
    name: 'Cyberpunk', 
    icon: <Zap className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2023/04/14/158866-817812975_large.mp4",
    desc: 'Neon lights, rainy streets'
  },
  { 
    id: 'oil_painting', 
    name: 'Oil Paint', 
    icon: <Brush className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2024/05/20/212879_large.mp4",
    desc: 'Thick brushstrokes, impasto'
  },
  { 
    id: '3d_render', 
    name: '3D Render', 
    icon: <Box className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2022/11/04/137651-766753176_large.mp4",
    desc: 'Octane engine, raytracing'
  },
  { 
    id: 'vaporwave', 
    name: 'Vaporwave', 
    icon: <Cloud className="w-5 h-5" />,
    video: "https://cdn.pixabay.com/video/2020/09/25/51159-463972684_large.mp4",
    desc: 'Retro 80s neon glitches'
  }
];

const models = [
  { 
    id: 'gemini-2.5-flash-image', 
    name: 'NuMexia Flash', 
    desc: 'Ultra-fast generation, perfect for rapid prototyping.',
    cost: 1,
    badge: 'Fast'
  },
  { 
    id: 'gemini-3-pro-image-preview', 
    name: 'NuMexia Pro', 
    desc: 'Advanced architecture for high-fidelity 4K output.',
    cost: 3,
    badge: 'HQ'
  },
];

const ImageGenerator: React.FC = () => {
  const { user, useCredits, addHistoryItem } = useAppContext();
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [seed, setSeed] = useState<number | undefined>(undefined);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [selectedStyle, setSelectedStyle] = useState('none');
  const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash-image');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const ratios = ['1:1', '4:3', '3:4', '16:9', '9:16'];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    const currentModel = models.find(m => m.id === selectedModel);
    const cost = currentModel?.cost || 1;

    if (user.credits < cost) {
      setError(`Insufficient credits. This model requires ${cost} credits.`);
      return;
    }

    setStatus(GenerationStatus.GENERATING);
    setError(null);

    try {
      const imageUrl = await generateImage({
        prompt,
        negativePrompt,
        seed,
        aspectRatio,
        style: selectedStyle,
        model: selectedModel
      });
      setResult(imageUrl);
      useCredits(cost);
      addHistoryItem({
        id: Date.now().toString(),
        type: 'image',
        prompt,
        url: imageUrl,
        createdAt: Date.now()
      });
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("Generation failed. Please try again later.");
      setStatus(GenerationStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result;
    link.download = `numexia-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Control Panel */}
      <div className="lg:col-span-4 space-y-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-display font-bold">Image Studio</h1>
          <p className="text-gray-400 text-sm">Fine-tune your visual synthesis parameters.</p>
        </div>

        <div className="space-y-6">
          {/* Prompt */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex justify-between">
              Creative Prompt
              <span className="text-indigo-400 font-mono">ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic city with floating gardens..."
              className="w-full h-28 glass rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 border-white/10 resize-none transition-all placeholder:text-gray-600 outline-none"
            />
          </div>

          {/* Styles Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Aesthetic Protocols</label>
              <div className="flex items-center space-x-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                <div className="w-1 h-1 rounded-full bg-indigo-500 animate-pulse" />
                <span>Live Preview Active</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {styles.map((style) => (
                <div 
                  key={style.id}
                  className="relative group"
                  onMouseEnter={() => setHoveredStyle(style.id)}
                  onMouseLeave={() => setHoveredStyle(null)}
                >
                  <button
                    onClick={() => setSelectedStyle(style.id)}
                    className={`relative w-full aspect-square rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col items-center justify-center p-2 z-10 ${
                      selectedStyle === style.id 
                        ? 'border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] bg-indigo-600/10' 
                        : 'glass border-white/5 hover:border-white/20'
                    }`}
                  >
                    {/* Hover Video Loop */}
                    {style.video && (
                      <div className={`absolute inset-0 transition-opacity duration-500 ${hoveredStyle === style.id ? 'opacity-100' : 'opacity-0'}`}>
                        <video 
                          src={style.video} 
                          autoPlay 
                          loop 
                          muted 
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
                      </div>
                    )}

                    <div className="relative z-20 flex flex-col items-center text-center space-y-1">
                      <div className={`transition-transform duration-300 ${hoveredStyle === style.id ? 'scale-110 -translate-y-1' : ''} ${selectedStyle === style.id ? 'text-indigo-400' : 'text-white'}`}>
                        {style.icon}
                      </div>
                      <span className={`text-[9px] font-bold uppercase tracking-tighter ${selectedStyle === style.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                        {style.name}
                      </span>
                    </div>

                    {selectedStyle === style.id && (
                      <div className="absolute top-2 right-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,1)]" />
                      </div>
                    )}
                  </button>

                  {/* Descriptive Tooltip */}
                  {hoveredStyle === style.id && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-32 glass p-2 rounded-xl border border-white/10 text-center pointer-events-none z-50 animate-in fade-in slide-in-from-bottom-1 duration-200">
                      <p className="text-[9px] font-bold text-white uppercase tracking-wider mb-1">{style.name}</p>
                      <p className="text-[8px] text-gray-400 leading-tight">{style.desc}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center">
              <Cpu className="w-3 h-3 mr-1" /> Computational Engine
            </label>
            <div className="space-y-3">
              {models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedModel(m.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    selectedModel === m.id 
                      ? 'bg-white/10 border-indigo-500/50 text-white' 
                      : 'glass border-white/5 text-gray-400 hover:bg-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold">{m.name}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${selectedModel === m.id ? 'bg-indigo-600 text-white' : 'bg-white/10'}`}>
                      {m.badge}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4 pt-4">
             <button
              onClick={handleGenerate}
              disabled={status === GenerationStatus.GENERATING || !prompt.trim()}
              className="w-full py-5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {status === GenerationStatus.GENERATING ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Synthesizing Pixel Map...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Masterpiece</span>
                </>
              )}
            </button>

            {error && (
              <div className="flex items-center space-x-2 text-red-400 text-[10px] p-3 glass rounded-xl border-red-500/20">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Canvas */}
      <div className="lg:col-span-8 flex flex-col">
        <div className="flex-grow glass rounded-[3rem] p-4 flex flex-col items-center justify-center relative group overflow-hidden border-white/5 shadow-2xl min-h-[600px] bg-black/20">
          {status === GenerationStatus.IDLE && !result && (
            <div className="text-center space-y-4 max-w-sm">
              <div className="w-20 h-20 glass rounded-3xl mx-auto flex items-center justify-center border-white/10 relative">
                <div className="absolute inset-0 bg-indigo-500/10 blur-2xl rounded-full" />
                <ImageIcon className="text-indigo-400 w-10 h-10 relative z-10" />
              </div>
              <h3 className="text-2xl font-display font-bold">Workspace Ready</h3>
              <p className="text-gray-500 text-sm">Select an Aesthetic Protocol and define your vision to initialize the canvas.</p>
            </div>
          )}

          {status === GenerationStatus.GENERATING && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#030712]/80 backdrop-blur-md">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                </div>
              </div>
              <p className="text-sm font-bold text-white uppercase tracking-[0.3em] animate-pulse">Computing Latents</p>
            </div>
          )}

          {result && (
            <>
              <div className="w-full h-full flex items-center justify-center p-8">
                <img 
                  src={result} 
                  alt="Generated Asset" 
                  className={`max-w-full max-h-[800px] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-1000 ${status === GenerationStatus.GENERATING ? 'scale-95 blur-xl opacity-0' : 'scale-100 blur-0 opacity-100'}`}
                />
              </div>

              {/* Action Overlay */}
              <div className="absolute bottom-12 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <button onClick={handleDownload} className="flex items-center space-x-2 px-8 py-4 bg-white text-black font-bold rounded-2xl shadow-2xl hover:bg-gray-200 transition-all active:scale-95">
                  <Download className="w-5 h-5" />
                  <span>Download RAW</span>
                </button>
                <button className="p-4 glass text-white rounded-2xl hover:bg-white/10 transition-colors border-white/20">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Neural Metrics */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Latency', value: '1.2s', icon: <Zap className="w-3 h-3" /> },
            { label: 'Uptime', value: '99.9%', icon: <Clock className="w-3 h-3" /> },
            { label: 'Nodes', value: '4,092', icon: <User className="w-3 h-3" /> },
            { label: 'Memory', value: '128GB', icon: <Layers className="w-3 h-3" /> }
          ].map((m, i) => (
            <div key={i} className="glass py-3 px-5 rounded-2xl border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-gray-500">
                {m.icon}
                <span className="text-[10px] font-bold uppercase tracking-wider">{m.label}</span>
              </div>
              <span className="text-xs font-bold text-white">{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
