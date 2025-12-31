"use client";

import React, { useState } from "react";
import { CldImage, CldUploadWidget } from "next-cloudinary";

const STUDIO_PROMPTS = [
  { id: "orig", label: "Original", value: "" },
  { id: "marble", label: "Luxury Marble", value: "on a luxury white marble table with soft studio lighting" },
  { id: "garden", label: "Nature Garden", value: "on a stone pedestal in a blooming garden with sunlight" },
  { id: "office", label: "Modern Office", value: "on a sleek wooden desk with a laptop in the background blurred" },
  { id: "blue", label: "Studio Blue", value: "on a solid pastel blue background with soft shadows" },
];

export default function ProductStudioPage() {
  const [publicId, setPublicId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const onUploadSuccess = (result: any) => {
    setPublicId(result.info.public_id);
    setPrompt(""); 
  };

  const onSaveImage = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/images/save", {
        method: "POST",
        body: JSON.stringify({
          publicId,
          prompt,
          width: 960,
          height: 600,
        }),
      });

      if (response.ok) {
        alert("Image saved to gallery!");
      } else {
        alert("Failed to save image.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-base-content tracking-tight">Product Studio</h1>
            <p className="text-base-content/60 mt-2">Turn raw photos into professional assets with AI.</p>
          </div>
          <div className="badge badge-primary badge-outline p-4 mt-4 md:mt-0 font-medium">
            Beta Feature
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Controls */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* Step 1: Upload */}
            <div className="card bg-base-100 shadow-xl border border-base-200">
              <div className="card-body p-6">
                <h2 className="card-title text-lg mb-2">1. Upload Product</h2>
                <CldUploadWidget
                  uploadPreset="ml_default" // REPLACE with your preset
                  onSuccess={onUploadSuccess}
                  options={{
                    sources: ["local", "url", "camera"],
                    multiple: false,
                    maxFiles: 1,
                  }}
                >
                  {({ open }) => (
                    <button
                      onClick={() => open()}
                      className="btn btn-secondary w-full"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                      Upload Image
                    </button>
                  )}
                </CldUploadWidget>
              </div>
            </div>

            {/* Step 2: Prompt Selector (Only visible after upload) */}
            {publicId && (
              <div className="card bg-base-100 shadow-xl border border-base-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="card-body p-6">
                  <h2 className="card-title text-lg mb-4">2. Choose Scene</h2>
                  <div className="flex flex-col gap-2">
                    {STUDIO_PROMPTS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setPrompt(item.value)}
                        className={`btn justify-start h-auto py-3 px-4 ${
                          prompt === item.value 
                            ? "btn-primary" 
                            : "btn-ghost border-base-300 bg-base-100"
                        }`}
                      >
                        <span className="text-left">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Action Button */}
            {publicId && (
              <button
                onClick={onSaveImage}
                disabled={loading}
                className="btn btn-success w-full text-white shadow-lg"
              >
                {loading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                  </svg>
                )}
                Save to Gallery
              </button>
            )}
          </div>

          {/* RIGHT COLUMN: Preview Canvas */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow-2xl border border-base-200 h-full min-h-[500px]">
              <div className="card-body p-0 flex items-center justify-center relative overflow-hidden rounded-box bg-[url('https://res.cloudinary.com/demo/image/upload/v1676643665/transparent-bg_c_crop_h_100_w_100.png')]">
                
                {/* Empty State */}
                {!publicId ? (
                  <div className="text-center p-10 bg-base-100/80 backdrop-blur-sm rounded-xl border border-base-200 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-20 h-20 mx-auto text-base-content/20 mb-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                    <p className="text-base-content/50 font-medium">Upload an image to see the magic</p>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center p-4">
                    <CldImage
                      width="960"
                      height="600"
                      src={publicId}
                      sizes="100vw"
                      alt="AI Generated Product"
                      crop="fill"
                      replaceBackground={prompt} 
                      className="rounded-lg shadow-2xl max-h-[600px] w-auto object-contain"
                    />
                  </div>
                )}
                
                {/* Prompt Overlay */}
                {prompt && publicId && (
                  <div className="absolute top-4 left-4 badge badge-primary shadow-md z-10 p-4">
                    Processing AI: {STUDIO_PROMPTS.find(p => p.value === prompt)?.label}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}