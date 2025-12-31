"use client";

import React, { useState, useEffect, useRef } from "react";
import { CldImage } from "next-cloudinary";

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
};

type SocialFormat = keyof typeof socialFormats;

export default function SocialShare() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Square (1:1)");
  const [isUploading, setIsUploading] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [uploadedImage, selectedFormat]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to upload image");
      const data = await response.json();
      setUploadedImage(data.publicId);
    } catch (error) {
      console.error(error);
      alert("Error uploading image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = `social-image-${selectedFormat.replace(/\s+/g, "-").toLowerCase()}.jpg`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      })
      .catch(() => alert("Failed to download image"));
  };

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-base-content tracking-tight">Social Media Resizer</h1>
          <p className="text-base-content/60 mt-2">Auto-crop and format your images for any platform.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Configuration */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Step 1: Upload */}
            <div className="card bg-base-100 shadow-xl border border-base-200">
              <div className="card-body p-6">
                <h2 className="card-title text-lg mb-4">1. Upload Image</h2>
                <div className="form-control w-full">
                  <label className="label cursor-pointer flex-col items-center justify-center border-2 border-dashed border-base-300 rounded-xl p-8 hover:bg-base-200 transition-colors gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-base-content/50">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    <span className="text-sm font-medium text-base-content/70">Click to upload</span>
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {isUploading && <progress className="progress progress-primary w-full mt-4"></progress>}
              </div>
            </div>

            {/* Step 2: Format Selection */}
            {uploadedImage && (
              <div className="card bg-base-100 shadow-xl border border-base-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="card-body p-6">
                  <h2 className="card-title text-lg mb-4">2. Select Format</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {Object.keys(socialFormats).map((format) => (
                      <button
                        key={format}
                        onClick={() => setSelectedFormat(format as SocialFormat)}
                        className={`btn justify-start h-auto py-3 px-4 ${
                          selectedFormat === format
                            ? "btn-primary"
                            : "btn-ghost border-base-300 bg-base-100"
                        }`}
                      >
                        <span className="text-left w-full flex justify-between items-center">
                          <span>{format}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Preview & Download */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow-2xl border border-base-200 h-full min-h-[500px]">
              <div className="card-body p-0 relative">
                
                {/* Header for Preview Card */}
                <div className="absolute top-4 right-4 z-20">
                  {uploadedImage && (
                    <button 
                      className="btn btn-primary shadow-lg" 
                      onClick={handleDownload}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                      Download
                    </button>
                  )}
                </div>

                {/* Canvas Area */}
                <div className="w-full h-full min-h-[500px] flex items-center justify-center bg-[url('https://res.cloudinary.com/demo/image/upload/v1676643665/transparent-bg_c_crop_h_100_w_100.png')] rounded-xl overflow-hidden relative">
                  
                  {!uploadedImage ? (
                     <div className="text-center p-10 bg-base-100/80 backdrop-blur-sm rounded-xl border border-base-200 shadow-sm">
                     <p className="text-base-content/50 font-medium">Select an image to preview</p>
                   </div>
                  ) : (
                    <div className="relative p-8">
                       {/* Loading Overlay */}
                      {isTransforming && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-base-100/50 backdrop-blur-[2px] rounded-lg">
                           <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                      )}
                      
                      {/* Image */}
                      <CldImage
                        width={socialFormats[selectedFormat].width}
                        height={socialFormats[selectedFormat].height}
                        src={uploadedImage}
                        sizes="100vw"
                        alt="transformed image"
                        crop="fill"
                        aspectRatio={socialFormats[selectedFormat].aspectRatio}
                        gravity="auto"
                        ref={imageRef}
                        onLoad={() => setIsTransforming(false)}
                        className="rounded-md shadow-2xl border border-base-content/10 max-h-[600px] w-auto"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}