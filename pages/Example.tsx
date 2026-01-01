
import React from 'react';
import { Play, Sparkles, Camera, Palette, Zap, Image as ImageIcon, Film } from 'lucide-react';

const examples = [
  {
    title: "Cinematic Protocol",
    description: "Ultra-wide cinematic lighting with professional color grading.",
    video: "https://cdn.pixabay.com/video/2020/09/25/51159-463972684_large.mp4",
    icon: <Film className="w-6 h-6 text-amber-400" />,
    tags: ["Wide-angle", "Anamorphic", "Arri Alexa"]
  },
  {
    title: "Cyberpunk Aesthetic",
    description: "Neon-drenched streets with volumetric fog and digital artifacts.",
    video: "https://cdn.pixabay.com/video/2023/04/14/158866-817812975_large.mp4",
    icon: <Zap className="w-6 h-6 text-purple-400" />,
    tags: ["Night", "Neon", "Futuristic"]
  },
  {
    title: "Anime Synthesis",
    description: "High-energy hand-drawn aesthetics with fluid motion.",
    video: "https://cdn.pixabay.com/video/2023/10/22/186105-877292271_large.mp4",
    icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
    tags: ["Manga", "Dynamic", "Cell Shaded"]
  },
  {
    title: "Photorealistic Mastery",
    description: "Physically based rendering with perfect skin textures and macros.",
    video: "https://cdn.pixabay.com/video/2022/10/05/133649-757304192_large.mp4",
    icon: <Camera className="w-6 h-6 text-emerald-400" />,
    tags: ["Macro", "8K", "Realistic"]
  },
  {
    title: "Digital Art Flow",
    description: "Abstract fluid dynamics and artistic digital painting styles.",
    video: "https://cdn.pixabay.com/video/2021/04/12/70868-537335753_large.mp4",
    icon: <Palette className="w-6 h-6 text-pink-400" />,
    tags: ["Abstract", "Fluid", "Colorful"]
  }
];

const ExamplePage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-display font-bold">Aesthetic Showcase</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Explore the neural styles of NuMexia. These video loops represent the artistic direction 
          our models prioritize when synthesizing your prompts.
        </p>
      </div>

      <div className="space-y-32">
        {examples.map((ex, idx) => (
          <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="lg:w-1/2 w-full group relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative glass rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-video">
                <video 
                  src={ex.video} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 right-6 p-3 glass rounded-2xl border-white/20">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full space-y-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-4 glass rounded-2xl border-white/10 shadow-xl">
                  {ex.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold text-white">{ex.title}</h3>
                  <p className="text-indigo-400 font-bold text-xs uppercase tracking-widest">Protocol ID: STYLE_{ex.title.toUpperCase().replace(/\s/g, '_')}</p>
                </div>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                {ex.description} Our synthesis engine leverages pre-trained artistic weights to 
                reproduce these exact lighting conditions and textural properties in your generated assets.
              </p>
              <div className="flex flex-wrap gap-2 pt-4">
                {ex.tags.map((tag, ti) => (
                  <span key={ti} className="px-4 py-1.5 glass rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamplePage;
