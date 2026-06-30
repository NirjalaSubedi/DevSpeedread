'use client';

import { useState } from 'react';
import Image from "next/image";
import { Headphones } from 'lucide-react';

export default function Home() {
  // 1. Local States - React virtual properties handle garna
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // 2. Fetch Module - Backend standard route call garna
  const handleProcess = async () => {
    if (!url) return;
    setLoading(true);
    setSummary('');
    if (window.speechSynthesis) window.speechSynthesis.cancel(); // active sounds clear garne
    setIsPlaying(false);

    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      
      if (data.summary) {
        setSummary(data.summary);
      } else {
        alert(data.error || 'API line error occurred.');
      }
    } catch (err) {
      console.error(err);
      alert('Cannot communicate with backend route.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Audio Speech Synthesis Controller
  const handleVoice = () => {
    if (!summary) return;

    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.isPaused()) {
        window.speechSynthesis.resume();
      } else {
        const utterance = new SpeechSynthesisUtterance(summary);
        utterance.onend = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
      }
      setIsPlaying(true);
    }
  };

  return (
    <main className="min-h-screen bg-pink-50/40 text-slate-800 flex flex-col items-center p-4 md:p-8">
      <div className="max-w-3xl w-full space-y-8 mt-8 md:mt-12">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-pink-600">
            Dev Speedread
          </h1>
        </div>

        {/* Input Bar Card */}
        <div className="bg-white border border-pink-100 rounded-xl p-4 md:p-6 shadow-sm shadow-pink-100/50">
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="url" 
              required
              placeholder="Paste tech article URL" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-pink-50/30 border border-pink-100 rounded-lg px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition duration-200 placeholder:text-pink-300"
            />
            <button 
              onClick={handleProcess}
              disabled={loading || !url}
              className="bg-pink-600 hover:bg-pink-700 disabled:bg-pink-300 text-white font-medium text-sm px-6 py-3 rounded-lg transition duration-200 active:scale-[0.98]"
            >
              {loading ? 'Processing...' : 'Generate Now'}
            </button>
          </div>
        </div>

        {/* Summary Output Pane */}
        <div className="bg-white border border-pink-100 rounded-xl p-5 md:p-6 space-y-4 shadow-sm shadow-pink-100/50">
          <div className="flex justify-between items-center border-b border-pink-50 pb-4">
            <div className="space-y-0.5">
              <h2 className="text-base font-semibold text-pink-700">Key Insights</h2>
              <p className="text-xs text-pink-400">Extracted and optimized text</p>
            </div>
            <button 
              onClick={handleVoice}
              disabled={!summary}
              className="text-xs px-4 py-2 rounded-lg font-medium border border-pink-100 bg-pink-50/40 text-pink-700 hover:bg-pink-50 transition flex items-center gap-2 disabled:opacity-50"
            >
              <Headphones size={15} className="text-pink-600" />
              {isPlaying ? 'Pause Audio' : 'Listen Summary'}
            </button>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed whitespace-pre-line">
            {summary || "Your custom AI summary insights pipeline will load here directly once you submit a URL above."}
          </p>
        </div>

      </div>
    </main>
  );
}