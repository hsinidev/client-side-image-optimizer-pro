import React from 'react';
import ThemeLayout from './components/ThemeLayout';
import ImageOptimizerTool from './components/ImageOptimizerTool';
import SeoArticle from './components/SeoArticle';

const App: React.FC = () => {
  return (
    <ThemeLayout>
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Client-Side Image Optimizer
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Compress and resize JPG/PNG images directly in your browser. Fast, secure, and free.
          </p>
        </div>
        
        <ImageOptimizerTool />
        
        <div className="mt-24">
          <SeoArticle />
        </div>
      </main>
    </ThemeLayout>
  );
};

export default App;
