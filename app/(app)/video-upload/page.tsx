"use client";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function VideoUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  
  // Max file size of 70 MB
  const MAX_FILE_SIZE = 70 * 1024 * 1024;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!file) {
      setError("Please select a video file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size too large. Please upload a video under 70MB.");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("originalSize", file.size.toString());

    try {
      const response = await axios.post("/api/video-upload", formData);
      
      if (response.status !== 200) {
        throw new Error("Failed to upload video");
      }
      
      // Navigate back to home on success
      router.push("/");
    } catch (error) {
      console.error(error);
      setError("Failed to upload video. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-base-content tracking-tight">
            Upload Video
          </h1>
          <p className="text-base-content/60 mt-2">
            Share your content with the world. Max 70MB.
          </p>
        </div>

        {/* Card Container */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body p-8 space-y-6">
            
            {/* Error Banner */}
            {error && (
              <div role="alert" className="alert alert-error text-sm py-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Title Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter a catchy title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input input-bordered w-full focus:input-primary transition-all"
                  required
                  disabled={isUploading}
                />
              </div>

              {/* Description Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Description</span>
                </label>
                <textarea
                  placeholder="What is this video about?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="textarea textarea-bordered h-32 focus:textarea-primary transition-all resize-none"
                  disabled={isUploading}
                />
              </div>

              {/* File Input */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Video File</span>
                  <span className="label-text-alt text-base-content/50">MP4, WebM, Ogg</span>
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="file-input file-input-bordered file-input-primary w-full"
                  required
                  disabled={isUploading}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary w-full text-lg mt-4"
                disabled={isUploading}
              >
                {isUploading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    Upload Video
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
        
        {/* Footer Helper */}
        <p className="text-center text-xs text-base-content/40 mt-6">
          By uploading, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}