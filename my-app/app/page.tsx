import Image from "next/image";
import { Headphones } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-4 md:p-8">
      <div className="max-w-3xl w-full space-y-8 mt-8 md:mt-12">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-blue-500">
            Dev Speedread
          </h1>
        </div>

        {/* Input Bar Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 md:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="url" 
              placeholder="Paste tech article URL" 
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 placeholder:text-slate-600"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-3 rounded-lg transition duration-200 active:scale-[0.98]">
              Generate Now
            </button>
          </div>
        </div>

        {/* Summary Output Pane*/}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 md:p-6 space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div className="space-y-0.5">
              <h2 className="text-base font-semibold text-blue-400">Key Insights</h2>
              <p className="text-xs text-slate-500">Extracted and optimized text</p>
            </div>
            <button className="text-xs px-4 py-2 rounded-lg font-medium border bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800 transition flex items-center gap-2">
              <Headphones size={15} className="text-blue-400" />
              Listen Summary
            </button>
          </div>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed whitespace-pre-line">
            This is where the AI-generated summary will appear.
          </p>
        </div>

      </div>
    </main>
  );
}