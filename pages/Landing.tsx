
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Shield, 
  Flame, 
  Clock, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Play,
  Film,
  Camera,
  Palette,
  Zap as ZapIcon
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const features = [
    {
      title: "Hyper-Realistic Images",
      description: "Produce stunning visuals from text with Gemini's state-of-the-art 2.5 Image engine.",
      icon: <Zap className="text-amber-400" />,
    },
    {
      title: "Cinematic Motion",
      description: "Transform static shots into breathing scenes with Veo video generation models.",
      icon: <Flame className="text-red-400" />,
    },
    {
      title: "Lightning Speed",
      description: "Optimized pipelines ensure your creative flow is never interrupted by long waits.",
      icon: <Clock className="text-blue-400" />,
    },
    {
      title: "Enterprise Security",
      description: "Private generations and secure storage for your most sensitive creative projects.",
      icon: <Shield className="text-emerald-400" />,
    },
  ];

  const pricing = [
    {
      name: "Starter",
      price: "$0",
      features: ["10 Credits/month", "Standard Resolution", "Community Support", "Public Gallery"],
      cta: "Start for Free",
      isPopular: false
    },
    {
      name: "Pro",
      price: "$29",
      features: ["500 Credits/month", "4K Resolution Images", "720p Video Motion", "Priority Queue", "Commercial Rights"],
      cta: "Get Started Pro",
      isPopular: true
    },
    {
      name: "Studio",
      price: "$99",
      features: ["Unlimited Credits", "8K Raw Images", "1080p Cinematic Video", "API Access", "Custom Model Training"],
      cta: "Contact Sales",
      isPopular: false
    }
  ];

  // High-quality stock videos representing different AI generation styles
  const demoClips = [
    {
      url: "https://cdn.pixabay.com/video/2023/10/22/186105-877292271_large.mp4",
      title: "Cyberpunk City",
      style: "Cyberpunk",
      icon: <ZapIcon className="w-4 h-4 text-purple-400" />
    },
    {
      url: "https://cdn.pixabay.com/video/2021/04/12/70868-537335753_large.mp4",
      title: "Abstract Flow",
      style: "Digital Art",
      icon: <Palette className="w-4 h-4 text-indigo-400" />
    },
    {
      url: "https://cdn.pixabay.com/video/2020/09/25/51159-463972684_large.mp4",
      title: "Cinematic Landscape",
      style: "Cinematic",
      icon: <Film className="w-4 h-4 text-amber-400" />
    },
    {
      url: "https://cdn.pixabay.com/video/2022/10/05/133649-757304192_large.mp4",
      title: "Macro Eye",
      style: "Photorealistic",
      icon: <Camera className="w-4 h-4 text-emerald-400" />
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-40 md:pb-52 flex flex-col items-center px-4">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute top-40 right-10 w-64 h-64 bg-violet-600/10 blur-[100px] rounded-full -z-10" />

        <div className="text-center max-w-4xl space-y-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 glass text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-4">
            <Sparkles className="w-3 h-3 mr-2" /> Powered by Gemini 3.1 & Veo
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Unleash the Future of <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">AI Media</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            From professional photorealistic imagery to high-fidelity cinematic video. NuMexia is the all-in-one studio for the modern creator.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              to="/generate-image" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <span>Generate Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/generate-video" 
              className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center space-x-2 border border-white/20"
            >
              <Play className="w-4 h-4" />
              <span>Watch Demo</span>
            </Link>
          </div>
        </div>

        {/* Demo Video Preview Grid */}
        <div className="mt-20 max-w-7xl w-full mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[3rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative glass rounded-[2.5rem] p-4 md:p-6 overflow-hidden border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {demoClips.map((clip, idx) => (
                <div key={idx} className="relative overflow-hidden rounded-2xl group/item aspect-[9/16] bg-black/40 border border-white/5">
                  <video 
                    src={clip.url} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-105"
                  />
                  {/* Overlay Info */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover/item:opacity-100 transition-opacity flex flex-col justify-end p-6">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/10">
                        {clip.icon}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">{clip.style}</span>
                    </div>
                    <h3 className="text-white font-display font-bold text-lg">{clip.title}</h3>
                    <div className="mt-3 flex items-center text-[10px] font-bold text-indigo-400 space-x-2 opacity-0 group-hover/item:opacity-100 transition-all translate-y-2 group-hover/item:translate-y-0">
                      <span>VEO 3.1 ENGINE</span>
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <span>720P MOTION</span>
                    </div>
                  </div>
                  {/* Subtle Play Icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-full glass border-white/10">
                    <Play className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-black/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Advanced Creative Stack</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Everything you need to move from prompt to production in seconds.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:border-white/20 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Simple Pricing</h2>
            <p className="text-gray-400 max-w-xl mx-auto">No hidden fees. Scale as your creativity grows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((p, i) => (
              <div key={i} className={`relative glass p-10 rounded-3xl flex flex-col ${p.isPopular ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/10 scale-105 z-10' : ''}`}>
                {p.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-400 mb-2">{p.name}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-4xl font-display font-extrabold">{p.price}</span>
                    <span className="text-gray-500 text-sm">/mo</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {p.features.map((feat, fi) => (
                    <li key={fi} className="flex items-start space-x-3 text-sm text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-2xl font-bold transition-all ${p.isPopular ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/25' : 'glass text-white hover:bg-white/10'}`}>
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-indigo-900/40 to-purple-900/40 -z-10" />
        <div className="max-w-4xl mx-auto text-center glass p-12 md:p-20 rounded-[4rem] border-white/20">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to define the future?</h2>
          <p className="text-xl text-gray-300 mb-12 font-light">Join over 50,000 creators worldwide building with NuMexia.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/generate-image" className="px-10 py-5 bg-white text-black font-bold rounded-2xl text-lg hover:scale-105 transition-transform">Get Started</Link>
            <a href="#" className="px-10 py-5 glass text-white font-bold rounded-2xl text-lg border border-white/20 hover:bg-white/10 transition-colors">Contact Sales</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
