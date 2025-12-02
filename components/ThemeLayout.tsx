import React, { useState, ReactNode, useEffect } from 'react';

type ModalType = 'About' | 'Contact' | 'Guide' | 'Privacy' | 'Terms' | 'DMCA' | null;

const GalaxyBackground: React.FC = () => {
  return (
    <>
      <style>{`
        body {
          background-color: #050510;
          overflow-x: hidden;
          margin: 0;
        }
        .galaxy-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: -1;
          background: #020008;
          overflow: hidden;
        }
        
        .nebula-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.5;
          animation: floatBlob 25s infinite ease-in-out alternate;
          will-change: transform;
        }
        
        .blob-1 { top: -20%; left: -20%; width: 60vw; height: 60vw; background: radial-gradient(circle, #4c1d95 0%, transparent 70%); animation-delay: 0s; }
        .blob-2 { bottom: -20%; right: -20%; width: 70vw; height: 70vw; background: radial-gradient(circle, #0c4a6e 0%, transparent 70%); animation-delay: -5s; }
        .blob-3 { top: 40%; left: 30%; width: 50vw; height: 50vw; background: radial-gradient(circle, #be185d 0%, transparent 70%); animation-delay: -10s; }
        .blob-4 { top: 10%; right: 10%; width: 40vw; height: 40vw; background: radial-gradient(circle, #1e3a8a 0%, transparent 70%); animation-delay: -15s; }

        .stars {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(1.5px 1.5px at 20px 30px, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 40px 70px, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 50px 160px, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 90px 40px, #ffffff, transparent),
            radial-gradient(1.5px 1.5px at 130px 80px, #ffffff, transparent);
          background-size: 300px 300px;
          opacity: 0.5;
        }
        
        @keyframes floatBlob {
            0% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(20px, -20px) scale(1.05); }
            100% { transform: translate(-10px, 10px) scale(0.95); }
        }
      `}</style>
      <div className="galaxy-container">
        <div className="nebula-blob blob-1"></div>
        <div className="nebula-blob blob-2"></div>
        <div className="nebula-blob blob-3"></div>
        <div className="nebula-blob blob-4"></div>
        <div className="stars"></div>
      </div>
    </>
  );
};

const Modal: React.FC<{ title: string, onClose: () => void, children: ReactNode }> = ({ title, onClose, children }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fadeIn" onClick={onClose}>
            <div className="bg-gray-900 border border-purple-500/30 rounded-2xl shadow-2xl max-w-3xl w-full text-white transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-gray-900/50 rounded-t-2xl">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white p-2 hover:bg-gray-800 rounded-full transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div className="p-6 md:p-8 overflow-y-auto leading-relaxed text-gray-300 space-y-4 custom-scrollbar text-lg">
                    {children}
                </div>
                <div className="p-4 border-t border-gray-800 bg-gray-900/50 rounded-b-2xl flex justify-end">
                    <button onClick={onClose} className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium">Close</button>
                </div>
            </div>
             <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #4b5563; border-radius: 3px; }
                @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
            `}</style>
        </div>
    );
};


const ThemeLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeModal, setActiveModal] = useState<ModalType>(null);
    const navLinks: Exclude<ModalType, null>[] = ['About', 'Guide', 'Privacy', 'Terms', 'DMCA', 'Contact'];

    const getModalContent = (modal: ModalType) => {
        switch (modal) {
            case 'About': return (
                <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/20 rounded-xl">
                        <p className="font-bold text-white text-xl mb-1">🚀 About Doodax</p>
                        <p className="text-purple-200">The world's most secure client-side image optimizer.</p>
                    </div>
                    <p>We built Doodax with a single mission: to make the web faster while respecting user privacy.</p>
                    <p><strong>Doodax is unique.</strong> We utilize WebAssembly and HTML5 Canvas technology to run compression directly on your device. Your images never leave your computer. We don't see them, we don't store them.</p>
                </div>
            );
            case 'Contact': return (
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-white">Get in Touch</h3>
                    <p>For support, privacy concerns, or business inquiries:</p>
                    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                        <h4 className="text-purple-400 font-bold text-sm uppercase mb-1">Email Support</h4>
                        <a href="mailto:hsini.web@gmail.com" className="text-2xl text-white font-mono hover:text-purple-300">hsini.web@gmail.com</a>
                    </div>
                </div>
            );
            case 'Guide': return (
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-white">Quick Start Guide</h3>
                    <ol className="space-y-4 list-decimal pl-4">
                        <li className="pl-2"><strong className="text-white">Upload:</strong> Drag & drop a PNG or JPG file.</li>
                        <li className="pl-2"><strong className="text-white">Adjust:</strong> Use the quality slider to find the sweet spot between size and quality.</li>
                        <li className="pl-2"><strong className="text-white">Download:</strong> Save your optimized image instantly.</li>
                    </ol>
                </div>
            );
            case 'Privacy': return (
                <div className="space-y-6">
                    <div className="bg-red-500/10 border border-red-500/40 p-5 rounded-xl flex gap-4 items-start">
                        <span className="text-2xl">🛡️</span>
                        <div>
                            <h3 className="text-lg font-bold text-red-200">BIG CAUTION: WE PROTECT YOU</h3>
                            <p className="text-sm text-red-100/80 mt-1">Doodax operates 100% offline-capable logic. Your images are processed in your browser's RAM, not our servers.</p>
                        </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mt-4">Data Collection</h4>
                    <p>We do not collect personal data, images, or IP logs associated with your files. We use minimal analytics (Google Analytics) solely to track site usage statistics.</p>
                    <h4 className="text-lg font-bold text-white mt-4">GDPR & CCPA</h4>
                    <p>Since we do not process personal data on our servers, we are compliant by design.</p>
                </div>
            );
            case 'Terms': return (
                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">Terms of Service</h3>
                    <p>By using Doodax, you agree that:</p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                        <li>You will not use the service for illegal activities.</li>
                        <li>The service is provided "as is" without warranty.</li>
                        <li>We are not responsible for local data loss.</li>
                    </ul>
                </div>
            );
            case 'DMCA': return (
                <div className="space-y-4">
                     <h3 className="text-xl font-bold text-white">DMCA Policy</h3>
                     <p>Doodax is a pass-through tool. We do not host user content.</p>
                     <p>If you believe our <strong>source code or branding</strong> infringes your copyright, contact:</p>
                     <div className="bg-gray-800 p-4 rounded-lg">
                        <p className="text-white"><strong>Agent:</strong> HSINI MOHAMED</p>
                        <p className="text-white"><strong>Email:</strong> hsini.web@gmail.com</p>
                     </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <div className="relative min-h-screen font-sans text-gray-200 selection:bg-purple-500 selection:text-white flex flex-col">
            <GalaxyBackground />
            
            <header className="py-4 px-4 md:px-8 border-b border-white/5 backdrop-blur-md bg-black/20 sticky top-0 z-40">
                <div className="container mx-auto flex justify-between items-center">
                    <a href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all">D</div>
                            <span className="text-2xl font-black text-white tracking-tight">Doodax</span>
                    </a>
                    
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map(link => (
                            <button 
                                key={link} 
                                onClick={() => setActiveModal(link)} 
                                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                            >
                                {link}
                            </button>
                        ))}
                    </nav>

                    <button onClick={() => setActiveModal('About')} className="md:hidden p-2 text-gray-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </header>

            <main className="flex-grow relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </main>

            <footer className="mt-20 border-t border-white/10 bg-black/80 backdrop-blur-xl z-20">
                <div className="container mx-auto px-4 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="text-center md:text-left">
                            <h3 className="text-xl font-bold text-white mb-2">Doodax Image Optimizer</h3>
                            <p className="text-gray-500 text-sm">Secure, Client-Side, Free Forever.</p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                            {navLinks.map(link => (
                                <button key={link} onClick={() => setActiveModal(link)} className="hover:text-purple-400 transition-colors">{link}</button>
                            ))}
                        </div>

                        <div className="text-center md:text-right">
                             <p className="text-xs text-gray-600 mb-2">Powered by</p>
                             <a 
                                href="https://github.com/hsinidev" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all group"
                             >
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 group-hover:brightness-110">HSINI MOHAMED</span>
                             </a>
                        </div>
                    </div>
                    
                    <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-700">
                        &copy; {new Date().getFullYear()} Doodax.com. All rights reserved.
                    </div>
                </div>
            </footer>

            {activeModal && (
                <Modal title={activeModal === 'DMCA' ? 'DMCA Policy' : activeModal} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </div>
    );
};

export default ThemeLayout;