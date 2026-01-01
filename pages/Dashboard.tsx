
import React, { useState } from 'react';
import { 
  Zap, 
  History, 
  Settings, 
  LogOut, 
  Download, 
  Share2, 
  Trash2,
  // Fix: Corrected lucide-react imports to use proper aliases for existing components
  Image as ImageIcon,
  Video as VideoIcon,
  CreditCard,
  Plus,
  Play,
  Key,
  Copy,
  Eye,
  EyeOff,
  ShieldCheck,
  Code,
  Check,
  AlertTriangle,
  // Fix: Added missing RefreshCw icon for generating state
  RefreshCw
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Dashboard: React.FC = () => {
  const { user, addCredits, generateApiKey, revokeApiKey } = useAppContext();
  const [activeTab, setActiveTab] = useState<'creations' | 'api'>('creations');
  const [newKeyName, setNewKeyName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const stats = [
    { label: 'Available Credits', value: user.credits, icon: <Zap className="text-amber-400" />, action: 'Buy More' },
    { label: 'Total Generations', value: user.history.length, icon: <History className="text-indigo-400" />, action: 'View All' },
    { label: 'Membership', value: user.isPremium ? 'Premium' : 'Free', icon: <CreditCard className="text-emerald-400" />, action: 'Upgrade' }
  ];

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      generateApiKey(newKeyName);
      setNewKeyName('');
      setIsGenerating(false);
    }, 800);
  };

  const toggleKeyVisibility = (id: string) => {
    setVisibleKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Creative Hub</h1>
          <p className="text-gray-400">Manage your assets, credits, and developer tools.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-5 py-2.5 glass rounded-xl text-sm font-bold flex items-center space-x-2 border border-white/10 hover:bg-white/5">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button className="px-5 py-2.5 bg-red-600/10 text-red-400 rounded-xl text-sm font-bold flex items-center space-x-2 border border-red-500/20 hover:bg-red-600/20">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((s, i) => (
          <div key={i} className="glass p-6 rounded-3xl border-white/5 group hover:border-white/20 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                {s.icon}
              </div>
              <button 
                onClick={() => s.label === 'Available Credits' && addCredits(50)}
                className="text-xs font-bold text-gray-500 hover:text-white transition-colors"
              >
                {s.action}
              </button>
            </div>
            <div className="space-y-1">
              <p className="text-gray-400 text-sm font-medium">{s.label}</p>
              <h3 className="text-3xl font-display font-bold">{s.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-1 p-1 bg-white/5 rounded-2xl w-fit mb-8">
        <button 
          onClick={() => setActiveTab('creations')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${activeTab === 'creations' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
        >
          <History className="w-4 h-4" />
          <span>My Creations</span>
        </button>
        <button 
          onClick={() => setActiveTab('api')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${activeTab === 'api' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
        >
          <Code className="w-4 h-4" />
          <span>Developer API</span>
        </button>
      </div>

      {activeTab === 'creations' ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold">Recent Creations</h2>
            <div className="flex items-center space-x-4">
              <select className="bg-transparent border-none text-sm font-bold text-gray-500 hover:text-white cursor-pointer outline-none">
                <option>All Media</option>
                <option>Images Only</option>
                <option>Videos Only</option>
              </select>
            </div>
          </div>

          {user.history.length === 0 ? (
            <div className="glass p-20 rounded-[3rem] border-dashed border-2 border-white/10 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Plus className="text-gray-600 w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-2">No generations yet</h3>
              <p className="text-gray-500 max-w-sm mb-8">Start your creative journey by generating your first image or video clip.</p>
              <div className="flex space-x-4">
                <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20">Generate Image</button>
                <button className="px-8 py-3 glass text-white font-bold rounded-xl">Create Video</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {user.history.map((item) => (
                <div key={item.id} className="group glass rounded-3xl overflow-hidden border-white/5 hover:border-white/20 transition-all">
                  <div className="aspect-square relative">
                    {item.type === 'image' ? (
                      <img src={item.url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.prompt} />
                    ) : (
                      <div className="w-full h-full bg-black flex items-center justify-center">
                        <video src={item.url} className="w-full h-full object-cover" muted loop onMouseEnter={(e) => e.currentTarget.play()} onMouseLeave={(e) => e.currentTarget.pause()} />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="text-white w-6 h-6 fill-white" />
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-md glass border border-white/20 flex items-center space-x-1.5 z-10">
                      {item.type === 'image' ? (
                        <ImageIcon className="w-3 h-3 text-indigo-400" />
                      ) : (
                        <VideoIcon className="w-3 h-3 text-red-400" />
                      )}
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white">{item.type}</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                      <p className="text-xs text-gray-200 line-clamp-2 mb-4 font-medium italic">"{item.prompt}"</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 bg-white text-black rounded-lg hover:scale-110 transition-transform">
                            <Download className="w-4 h-4" />
                          </button>
                          <button className="p-2 glass text-white rounded-lg border border-white/20 hover:scale-110 transition-transform">
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                        <button className="p-2 glass text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/20">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* API Key List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-display font-bold">API Access Keys</h2>
              <span className="text-xs text-gray-500 font-medium">Use these keys to authenticate your requests to the NuMexia API.</span>
            </div>

            {user.apiKeys.length === 0 ? (
              <div className="glass p-12 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center">
                <Key className="w-12 h-12 text-gray-600 mb-4" />
                <h3 className="text-lg font-bold mb-1">No API keys found</h3>
                <p className="text-sm text-gray-500">Generate your first key to start building with NuMexia.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {user.apiKeys.map((apiKey) => (
                  <div key={apiKey.id} className="glass p-6 rounded-3xl border-white/5 hover:border-white/10 transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
                          <Key className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">{apiKey.name}</h4>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Created on {new Date(apiKey.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => copyToClipboard(apiKey.value, apiKey.id)}
                          className={`p-2 rounded-lg transition-all ${copiedKey === apiKey.id ? 'bg-emerald-500/20 text-emerald-400' : 'glass hover:bg-white/10 text-gray-400'}`}
                        >
                          {copiedKey === apiKey.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => revokeApiKey(apiKey.id)}
                          className="p-2 glass hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 bg-black/40 p-3 rounded-xl border border-white/5">
                      <code className="text-xs font-mono flex-grow text-gray-300 overflow-hidden text-ellipsis">
                        {visibleKeys[apiKey.id] ? apiKey.value : '••••••••••••••••••••••••••••••••'}
                      </code>
                      <button 
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                        className="text-gray-500 hover:text-white"
                      >
                        {visibleKeys[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="glass p-6 rounded-3xl bg-amber-500/5 border-amber-500/10 flex items-start space-x-4">
              <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-gray-400 leading-relaxed">
                <p className="text-amber-200 font-bold mb-1">Security Warning</p>
                Your API keys carry as many privileges as your user account. Be sure to keep them secret! 
                Do not share them in public repositories or client-side code. For enhanced security, 
                regularly rotate your keys.
              </div>
            </div>
          </div>

          {/* Key Generation Sidebar */}
          <div className="space-y-6">
            <div className="glass p-8 rounded-[2.5rem] border-white/10">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Plus className="w-5 h-5 mr-2 text-indigo-400" />
                New API Key
              </h3>
              <form onSubmit={handleGenerateKey} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Key Name</label>
                  <input 
                    type="text" 
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="e.g. Production Server"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={!newKeyName.trim() || isGenerating}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
                  <span>Generate Key</span>
                </button>
              </form>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border-white/10 bg-indigo-600/5">
              <ShieldCheck className="w-10 h-10 text-indigo-400 mb-6" />
              <h4 className="font-bold mb-2">Secure Storage</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                We use AES-256 encryption at rest and TLS 1.3 in transit to ensure your keys 
                are never exposed. Our infrastructure follows SOC2 Type II compliance standards.
              </p>
              <button className="mt-6 text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center">
                Read Security Whitepaper <Plus className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
