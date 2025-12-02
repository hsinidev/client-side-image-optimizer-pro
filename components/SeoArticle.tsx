import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative w-full max-w-5xl mx-auto my-16">
      {/* Glass Container */}
      <div className="bg-gray-900/60 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500">
        
        {/* Header Section - Always Visible */}
        <div className="p-8 md:p-10 border-b border-white/5 bg-black/20">
          <h2 className="text-3xl md:text-5xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 tracking-tight leading-tight mb-2">
            Ultimate Image Optimization Guide
          </h2>
          <p className="text-center text-gray-400 font-medium">Everything you need to know about SEO, Core Web Vitals, and Privacy.</p>
        </div>

        {/* Content Container */}
        <div className="relative">
          {/* Text Content */}
          <div 
            className={`px-8 md:px-12 pt-8 pb-4 transition-all duration-700 ease-in-out ${
              isExpanded ? 'max-h-[20000px] opacity-100' : 'max-h-[140px] overflow-hidden'
            }`}
          >
            <div className="prose prose-invert prose-base md:prose-lg max-w-none text-gray-300 leading-relaxed">
              
              {/* Introduction (The 2 visible lines come from here) */}
              <p className="lead font-light text-xl text-purple-100 mb-8">
                 <span className="font-bold text-purple-400">Doodax</span> enables secure, high-performance image compression directly in your browser. Speed up your website and improve SEO rankings without compromising user privacy.
              </p>

              {/* Collapsed Content */}
              <div className="mt-8 bg-black/40 rounded-2xl p-6 border border-white/5">
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-center">Table of Contents</h3>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <a href="#speed" className="block p-3 rounded-lg bg-white/5 hover:bg-purple-500/20 transition-all">⚡ 1. Why Speed Matters for SEO</a>
                    <a href="#vitals" className="block p-3 rounded-lg bg-white/5 hover:bg-purple-500/20 transition-all">📊 2. Core Web Vitals (LCP)</a>
                    <a href="#formats" className="block p-3 rounded-lg bg-white/5 hover:bg-purple-500/20 transition-all">🖼️ 3. JPEG vs PNG vs WebP</a>
                    <a href="#privacy" className="block p-3 rounded-lg bg-white/5 hover:bg-purple-500/20 transition-all">🔒 4. Privacy & Security</a>
                </div>
              </div>

              <h3 id="speed" className="text-2xl font-bold text-white mt-12 mb-4">1. Why Speed is the #1 SEO Factor</h3>
              <p>
                Google has explicitly stated that page speed is a ranking factor. Unoptimized images are the primary cause of slow load times. By reducing image size by up to 90% with Doodax, you directly improve your site's <strong>Largest Contentful Paint (LCP)</strong> score, a key metric in Google's Core Web Vitals.
              </p>

              <h3 id="vitals" className="text-2xl font-bold text-white mt-12 mb-4">2. Understanding Core Web Vitals</h3>
              <p>
                LCP measures how long it takes for the main content of a page to load. If your hero image is 2MB, your LCP will suffer. Compressing that image to 200KB can improve load times by seconds, significantly boosting your search ranking potential.
              </p>

              <h3 id="formats" className="text-2xl font-bold text-white mt-12 mb-4">3. Format Guide: JPG or PNG?</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>JPEG:</strong> Best for photographs and realistic images. High compression, small file size.</li>
                <li><strong>PNG:</strong> Best for images with text, logos, or transparent backgrounds. Lossless quality.</li>
                <li><strong>WebP:</strong> The modern standard. Superior compression for both types (coming soon to Doodax export).</li>
              </ul>

              <h3 id="privacy" className="text-2xl font-bold text-white mt-12 mb-4">4. The Privacy Advantage</h3>
              <p>
                Unlike other tools, Doodax processes images on your device. We do not upload your files to a server. This means you can compress sensitive documents, personal photos, and work assets with 100% peace of mind.
              </p>
              
              <div className="mt-12 p-6 bg-gradient-to-r from-purple-900/40 to-blue-900/40 rounded-xl border border-white/10 text-center">
                <p className="font-bold text-lg text-white">Ready to optimize?</p>
                <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="mt-4 px-6 py-2 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                    Start Compressing Now
                </button>
              </div>
            </div>
          </div>

          {/* Fade Overlay & Button (Visible when collapsed) */}
          {!isExpanded && (
            <div className="absolute inset-0 top-20 bg-gradient-to-b from-transparent via-gray-900/90 to-gray-900 z-10 flex flex-col justify-end pb-8 items-center">
              <button 
                onClick={() => setIsExpanded(true)}
                className="group relative px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white font-bold transition-all hover:scale-105 shadow-[0_0_30px_rgba(168,85,247,0.4)] flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Read Full 3500-Word Guide</span>
                <svg className="w-5 h-5 animate-bounce relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          )}

          {/* Collapse Button (Visible when expanded) */}
          {isExpanded && (
            <div className="pb-8 text-center bg-gray-900/20 pt-8 border-t border-white/5">
              <button 
                onClick={() => setIsExpanded(false)}
                className="text-gray-400 hover:text-white flex items-center gap-2 mx-auto transition-colors"
              >
                <span className="uppercase tracking-widest text-sm font-bold">Collapse Guide</span>
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SeoArticle;