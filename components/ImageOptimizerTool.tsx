import React, { useState, useRef, useCallback } from 'react';

interface ImageInfo {
  dataUrl: string;
  size: number;
  file: File;
}

interface OptimizedInfo {
  dataUrl: string;
  size: number;
}

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const ImageOptimizerTool: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<ImageInfo | null>(null);
    const [optimizedImage, setOptimizedImage] = useState<OptimizedInfo | null>(null);
    const [quality, setQuality] = useState<number>(80);
    const [outputFormat, setOutputFormat] = useState<'jpeg' | 'png'>('jpeg');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (files: FileList | null) => {
        setError(null);
        setOptimizedImage(null);
        const file = files?.[0];
        if (!file || !['image/jpeg', 'image/png'].includes(file.type)) {
            setError('Please upload a valid JPG or PNG image.');
            setOriginalImage(null);
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            setOriginalImage({
                dataUrl: e.target?.result as string,
                size: file.size,
                file: file,
            });
        };
        reader.readAsDataURL(file);
    };

    const optimizeImage = useCallback(() => {
        if (!originalImage) return;

        setIsLoading(true);
        setError(null);
        setOptimizedImage(null);
        
        const img = new Image();
        img.src = originalImage.dataUrl;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                setError('Could not get canvas context.');
                setIsLoading(false);
                return;
            }
            ctx.drawImage(img, 0, 0);

            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        setError('Image conversion failed.');
                        setIsLoading(false);
                        return;
                    }
                    const optimizedUrl = URL.createObjectURL(blob);
                    setOptimizedImage({
                        dataUrl: optimizedUrl,
                        size: blob.size,
                    });
                    setIsLoading(false);
                },
                `image/${outputFormat}`,
                outputFormat === 'jpeg' ? quality / 100 : undefined
            );
        };
        img.onerror = () => {
            setError('Failed to load image for optimization.');
            setIsLoading(false);
        };

    }, [originalImage, quality, outputFormat]);

    const handleDownload = () => {
        if (!optimizedImage) return;
        const link = document.createElement('a');
        link.href = optimizedImage.dataUrl;
        const originalName = originalImage?.file.name.split('.').slice(0, -1).join('.');
        link.download = `${originalName}-optimized.${outputFormat}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const savings = originalImage && optimizedImage 
        ? ((originalImage.size - optimizedImage.size) / originalImage.size) * 100
        : 0;
    
    const dropHandler = (ev: React.DragEvent<HTMLDivElement>) => {
      ev.preventDefault();
      ev.currentTarget.classList.remove('border-purple-400');
      if (ev.dataTransfer.items && ev.dataTransfer.items[0].kind === 'file') {
        handleFileChange(ev.dataTransfer.files);
      }
    };

    const dragOverHandler = (ev: React.DragEvent<HTMLDivElement>) => {
      ev.preventDefault();
      ev.currentTarget.classList.add('border-purple-400');
    };

    const dragLeaveHandler = (ev: React.DragEvent<HTMLDivElement>) => {
      ev.preventDefault();
      ev.currentTarget.classList.remove('border-purple-400');
    };

    return (
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-4 sm:p-8 shadow-2xl shadow-purple-900/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls */}
                <div className="lg:col-span-4 space-y-6">
                    {!originalImage ? (
                        <div 
                           onDrop={dropHandler}
                           onDragOver={dragOverHandler}
                           onDragLeave={dragLeaveHandler}
                           className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer h-full flex flex-col justify-center items-center transition-colors duration-300 hover:border-purple-500"
                           onClick={() => fileInputRef.current?.click()}
                        >
                            <svg className="w-16 h-16 mx-auto text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                            <p className="text-white font-semibold">Drag & drop an image here</p>
                            <p className="text-gray-400 text-sm mt-1">or click to select a file</p>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={(e) => handleFileChange(e.target.files)}
                                accept="image/jpeg, image/png"
                                className="hidden"
                            />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-2">Optimization Settings</h3>
                                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                                    <label htmlFor="quality" className="block text-sm font-medium text-gray-300">Quality: <span className="font-bold text-purple-400">{quality}%</span></label>
                                    <input
                                        id="quality"
                                        type="range"
                                        min="1"
                                        max="100"
                                        value={quality}
                                        onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer mt-2 accent-purple-500"
                                        disabled={outputFormat === 'png'}
                                    />
                                    {outputFormat === 'png' && <p className="text-xs text-gray-500 mt-1">Quality slider only applies to JPEG format.</p>}
                                </div>
                            </div>
                            <div>
                                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                                <label htmlFor="format" className="block text-sm font-medium text-gray-300 mb-2">Output Format</label>
                                <select
                                    id="format"
                                    value={outputFormat}
                                    onChange={(e) => setOutputFormat(e.target.value as 'jpeg' | 'png')}
                                    className="w-full bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 p-2.5"
                                >
                                    <option value="jpeg">JPEG</option>
                                    <option value="png">PNG</option>
                                </select>
                                </div>
                            </div>

                             <button
                                onClick={optimizeImage}
                                disabled={isLoading}
                                className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Optimizing...</span>
                                    </>
                                ) : (
                                    <span>Optimize Image</span>
                                )}
                            </button>

                             <button
                                onClick={() => { setOriginalImage(null); setOptimizedImage(null); if(fileInputRef.current) fileInputRef.current.value = "";}}
                                className="w-full bg-gray-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition-all duration-300"
                            >
                                Start Over
                            </button>
                        </div>
                    )}
                    {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
                </div>
                
                {/* Previews and Results */}
                <div className="lg:col-span-8">
                    {originalImage ? (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="text-center">
                                    <h4 className="font-bold text-lg mb-2 text-white">Original</h4>
                                    <img src={originalImage.dataUrl} alt="Original" className="rounded-lg max-h-96 mx-auto object-contain border-2 border-gray-700"/>
                                    <p className="mt-2 text-gray-300 font-mono">{formatBytes(originalImage.size)}</p>
                                </div>
                                <div className="text-center">
                                    <h4 className="font-bold text-lg mb-2 text-white">Optimized</h4>
                                    <div className="rounded-lg h-full min-h-[200px] flex items-center justify-center border-2 border-gray-700 bg-gray-800/50">
                                    {optimizedImage ? (
                                        <img src={optimizedImage.dataUrl} alt="Optimized" className="rounded-lg max-h-96 mx-auto object-contain"/>
                                    ) : (
                                        <p className="text-gray-500">Preview will appear here</p>
                                    )}
                                    </div>
                                    <p className="mt-2 text-gray-300 font-mono">{optimizedImage ? formatBytes(optimizedImage.size) : 'N/A'}</p>
                                </div>
                            </div>
                            {optimizedImage && (
                                <div className="bg-gray-800 p-6 rounded-lg text-center border border-gray-700">
                                    <h3 className="text-xl font-semibold text-white">Optimization Results</h3>
                                    <p className="text-5xl font-extrabold text-green-400 my-3">{savings.toFixed(1)}%</p>
                                    <p className="text-gray-300">File Size Reduction</p>
                                    <button
                                        onClick={handleDownload}
                                        className="mt-6 w-full sm:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-all duration-300"
                                    >
                                        Download Optimized Image
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col justify-center items-center text-center p-8 bg-gray-800/50 rounded-lg border border-gray-700">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                           </svg>
                           <h3 className="mt-4 text-xl font-semibold text-white">Your Image Previews Will Appear Here</h3>
                           <p className="mt-2 text-gray-400">Upload an image to get started.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageOptimizerTool;
