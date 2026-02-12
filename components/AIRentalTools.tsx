import React, { useState, useRef } from 'react';
import { X, Calculator, Wand2, Loader2, Search, Download, CloudUpload, Sun, Sparkles } from 'lucide-react';
import { analyzeRental, generatePropertyImage, editPropertyImage } from '../services/geminiService';

interface AIRentalToolsProps {
  onClose: () => void;
}

const AIRentalTools: React.FC<AIRentalToolsProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'visualizer'>('analysis');
  const [isLoading, setIsLoading] = useState(false);
  const [isMaxBright, setIsMaxBright] = useState(true);
  
  const [address, setAddress] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const [visualPrompt, setVisualPrompt] = useState('');
  const [archStyle, setArchStyle] = useState('Modern');
  const [designMood, setDesignMood] = useState('Bright & Airy');
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    setIsLoading(true);
    try {
      const result = await analyzeRental({ address, beds: 3, baths: 2, type: 'Single Family' });
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!visualPrompt) return;
    setIsLoading(true);
    try {
      const compositePrompt = `MASTERPIECE ARCHITECTURE, ULTRA-BRIGHT, HIGH-KEY OVEREXPOSED REAL ESTATE PHOTOGRAPHY. Noventra style residential imagery. Blindingly white natural sunlight. Pure white tones, ${archStyle} architecture, ${designMood} styling. 8k resolution and crisp details. ${visualPrompt}`;
      const url = await generatePropertyImage(compositePrompt, imageSize);
      setGeneratedImg(url);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const ARCH_STYLES = ['Modern', 'Contemporary', 'Transitional', 'Mediterranean', 'Industrial', 'Scandinavian'];
  const DESIGN_MOODS = ['Bright & Airy', 'Minimalist', 'High-End Luxury', 'Warm Professional'];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-6xl max-h-[92vh] rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col border border-white/20">
        <div className="p-8 md:p-10 flex justify-between items-center border-b border-slate-100 bg-white">
          <div className="flex flex-col">
            <h3 className="text-3xl font-black font-heading text-[#003366] tracking-tight uppercase">
              NOVENTRA <span className="text-[#f39c12]">AI STUDIO</span>
            </h3>
            <p className="text-[10px] font-black text-slate-400 tracking-[0.4em] uppercase mt-1">Institutional Visual Intelligence</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full transition-all group">
            <X className="w-6 h-6 text-slate-400 group-hover:text-[#003366]" />
          </button>
        </div>

        <div className="flex px-8 md:px-10 border-b border-slate-100 bg-white shadow-sm z-10">
          <button 
            onClick={() => setActiveTab('analysis')}
            className={`flex items-center space-x-3 px-8 py-6 font-black uppercase tracking-widest text-[11px] transition-all border-b-4 ${activeTab === 'analysis' ? 'border-[#f39c12] text-[#003366]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            <Calculator className="w-4 h-4" />
            <span>Market Analysis</span>
          </button>
          <button 
            onClick={() => setActiveTab('visualizer')}
            className={`flex items-center space-x-3 px-8 py-6 font-black uppercase tracking-widest text-[11px] transition-all border-b-4 ${activeTab === 'visualizer' ? 'border-[#f39c12] text-[#003366]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
          >
            <Wand2 className="w-4 h-4" />
            <span>Luminous Staging</span>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 md:p-10 bg-slate-50/20">
          {activeTab === 'analysis' ? (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-[#003366] p-12 rounded-[2.5rem] shadow-2xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#f39c12]/15 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 space-y-8">
                  <h4 className="text-3xl font-black text-white flex items-center tracking-tight uppercase">
                    <Search className="w-7 h-7 mr-4 text-[#f39c12]" />
                    Asset Yield Projection
                  </h4>
                  <form onSubmit={handleAnalysis} className="flex flex-col md:flex-row gap-5">
                    <input 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Input address for algorithmic analysis..."
                      className="flex-grow px-10 py-6 rounded-2xl border-none focus:outline-none focus:ring-4 focus:ring-[#f39c12]/40 bg-white text-xl font-bold placeholder:text-slate-300 shadow-inner"
                    />
                    <button 
                      disabled={isLoading}
                      className="bg-[#f39c12] text-white px-12 py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-[#e67e22] transition-all disabled:opacity-50 shadow-xl active:scale-95"
                    >
                      {isLoading ? <Loader2 className="w-7 h-7 animate-spin mx-auto" /> : "PROCEED"}
                    </button>
                  </form>
                </div>
              </div>

              {analysisResult && (
                <div className="grid md:grid-cols-3 gap-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="md:col-span-2 bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-10 pb-8 border-b border-slate-50">
                       <h5 className="text-xl font-black text-[#003366] tracking-widest uppercase">Certified Projections</h5>
                       <div className="px-5 py-2 bg-blue-50 text-[#003366] rounded-full text-[10px] font-black tracking-widest uppercase">Noventra AI Verified</div>
                    </div>
                    <div className="space-y-10">
                       <div className="flex items-baseline space-x-4">
                          <span className="text-8xl font-black text-[#003366] tracking-tighter">{analysisResult.estimatedRent}</span>
                          <span className="text-2xl font-bold text-slate-300 uppercase tracking-tighter">Monthly Target</span>
                       </div>
                       <p className="text-slate-600 text-2xl leading-relaxed font-medium tracking-tight italic">"{analysisResult.marketOutlook}"</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-12 animate-in fade-in slide-in-from-bottom-4">
              <div className="space-y-8">
                <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
                   <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <h4 className="font-black text-[#003366] text-2xl tracking-tighter uppercase">Viewport Rendering</h4>
                        <span className="text-[9px] font-black text-slate-400 tracking-widest uppercase">Max-Brightness Algorithm Active</span>
                      </div>
                      <Sparkles className="w-6 h-6 text-[#f39c12]" />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Style</label>
                        <select value={archStyle} onChange={(e) => setArchStyle(e.target.value)} className="w-full px-6 py-4 rounded-xl border border-slate-100 font-bold bg-slate-50 text-[#003366] focus:ring-4 focus:ring-[#003366]/5 appearance-none">
                          {ARCH_STYLES.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Mood</label>
                        <select value={designMood} onChange={(e) => setDesignMood(e.target.value)} className="w-full px-6 py-4 rounded-xl border border-slate-100 font-bold bg-slate-50 text-[#003366] focus:ring-4 focus:ring-[#003366]/5 appearance-none">
                          {DESIGN_MOODS.map(m => <option key={m}>{m}</option>)}
                        </select>
                      </div>
                   </div>

                   <textarea 
                    value={visualPrompt}
                    onChange={(e) => setVisualPrompt(e.target.value)}
                    placeholder="Describe the desired staging (e.g., 'Double-height foyer with floor-to-ceiling windows and marble floors')..."
                    className="w-full h-40 px-8 py-6 rounded-3xl border border-slate-100 bg-slate-50 focus:outline-none focus:ring-4 focus:ring-[#003366]/5 font-medium text-lg resize-none placeholder:text-slate-300"
                  />

                   <button 
                    onClick={handleGenerate}
                    disabled={isLoading || !visualPrompt}
                    className="w-full bg-[#003366] text-white py-7 rounded-[2rem] font-black text-xl tracking-[0.2em] hover:bg-blue-900 transition-all shadow-2xl active:scale-95"
                  >
                    {isLoading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : "GENERATE LUMINOUS STAGE"}
                  </button>
                </div>
              </div>

              <div className="relative group rounded-[4rem] overflow-hidden bg-white border border-slate-100 shadow-2xl min-h-[600px] flex items-center justify-center">
                {generatedImg ? (
                  <div className="w-full h-full relative">
                    <img 
                      src={generatedImg} 
                      alt="Noventra AI Render" 
                      className={`w-full h-full object-cover transition-all duration-700 ${isMaxBright ? 'brightness-[1.35] contrast-[1.1] saturate-[1.1]' : 'brightness-[1.1]'}`} 
                    />
                    <div className="absolute top-10 right-10 flex flex-col space-y-4">
                      <button 
                        onClick={() => setIsMaxBright(!isMaxBright)}
                        className={`p-5 rounded-3xl shadow-2xl transition-all active:scale-90 ${isMaxBright ? 'bg-[#f39c12] text-white' : 'bg-white text-slate-400'}`}
                      >
                        <Sun className="w-8 h-8" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-20 space-y-6">
                    <CloudUpload className="w-16 h-16 text-slate-300 mx-auto" />
                    <p className="text-xl font-black text-[#003366] uppercase tracking-tighter">No Preview Active</p>
                  </div>
                )}
                {isLoading && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center text-[#003366] p-16">
                    <Loader2 className="w-20 h-20 animate-spin text-[#f39c12] mb-8" />
                    <h5 className="text-2xl font-black uppercase tracking-widest text-center">Rendering brilliance</h5>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIRentalTools;