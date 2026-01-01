
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Layout, 
  Image as ImageIcon, 
  Video, 
  LayoutDashboard, 
  Zap, 
  Settings, 
  Menu, 
  X, 
  Sparkles,
  CreditCard,
  User,
  LogOut,
  ChevronRight,
  Eye
} from 'lucide-react';
import LandingPage from './pages/Landing';
import ImageGenerator from './pages/ImageGenerator';
import VideoGenerator from './pages/VideoGenerator';
import Dashboard from './pages/Dashboard';
import ExamplePage from './pages/Example';
import { AppProvider } from './context/AppContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Image Gen', path: '/generate-image', icon: <ImageIcon className="w-4 h-4" /> },
    { name: 'Video Gen', path: '/generate-video', icon: <Video className="w-4 h-4" /> },
    { name: 'Showcase', path: '/showcase', icon: <Eye className="w-4 h-4" /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  ];

  const isLanding = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              NuMexia AI
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-white bg-white/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
            <div className="h-6 w-px bg-white/10 mx-2" />
            <Link to="/dashboard" className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors">
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
            <button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 mt-2 px-3">
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col pt-16">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/generate-image" element={<ImageGenerator />} />
              <Route path="/generate-video" element={<VideoGenerator />} />
              <Route path="/showcase" element={<ExamplePage />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <footer className="border-t border-white/5 py-12 px-4 glass mt-auto">
            <div className="max-w-7xl auto grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
                    <Sparkles className="text-white w-5 h-5" />
                  </div>
                  <span className="font-display font-bold text-xl">NuMexia AI</span>
                </div>
                <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                  Empowering creators with the world's most advanced AI multimodal tools. 
                  Generate professional-grade visuals and cinematic motion from simple text descriptions.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">Platform</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><Link to="/generate-image" className="hover:text-indigo-400 transition-colors">Image Generator</Link></li>
                  <li><Link to="/generate-video" className="hover:text-indigo-400 transition-colors">Video Motion</Link></li>
                  <li><Link to="/showcase" className="hover:text-indigo-400 transition-colors">Showcase</Link></li>
                  <li><Link to="/pricing" className="hover:text-indigo-400 transition-colors">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">Company</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
              <p>&copy; 2024 NuMexia AI. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Twitter</a>
                <a href="#" className="hover:text-white">Discord</a>
                <a href="#" className="hover:text-white">Instagram</a>
              </div>
            </div>
          </footer>
        </div>
      </HashRouter>
    </AppProvider>
  );
};

export default App;
