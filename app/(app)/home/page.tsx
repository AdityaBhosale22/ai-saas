"use client";

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import VideoCard from "@/components/VideoCard";
import { Video, GeneratedImage } from "@prisma/client"; 
import { CldImage } from "next-cloudinary";

type Tab = "videos" | "images";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("videos");

  // Data States
  const [videos, setVideos] = useState<Video[]>([]);
  const [images, setImages] = useState<GeneratedImage[]>([]);

  // UI States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch Data Wrapper
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch Videos
      const videoRes = await axios.get("/api/videos");
      if (Array.isArray(videoRes.data)) {
        setVideos(videoRes.data);
      }

      // Fetch Images (Studio Creations)
      const imageRes = await axios.get("/api/images");
      if (Array.isArray(imageRes.data)) {
        setImages(imageRes.data);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load your assets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Utility to download videos
  const handleDownload = useCallback((url: string, title: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${title}.mp4`);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const renderLoader = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((n) => (
        <div key={n} className="h-64 bg-gray-200 rounded-xl animate-pulse" />
      ))}
    </div>
  );

  const renderEmptyState = (type: "videos" | "images") => (
    <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-300 rounded-xl">
      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
        <span className="text-2xl text-gray-400">
          {type === "videos" ? "📹" : "🎨"}
        </span>
      </div>
      <h3 className="text-lg font-medium text-gray-900">
        No {type === "videos" ? "videos" : "studio images"} found
      </h3>
      <p className="text-gray-500 mt-1 mb-6 max-w-sm text-center">
        {type === "videos"
          ? "Upload a video to get started with compression and editing."
          : "Generate professional product shots in the Studio."}
      </p>
      <a
        href={type === "videos" ? "/video-upload" : "/product-studio"}
        className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
      >
        {type === "videos" ? "Upload Video" : "Go to Studio"}
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-black-50/50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className=" text-white tracking-tight text-4xl font-extrabold text-base-content">
              Dashboard
            </h1>
            <p className="text-gray-500 mt-1">Manage your AI-enhanced assets</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm self-start md:self-auto">
            <button
              onClick={() => setActiveTab("videos")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "videos"
                  ? "bg-gray-100 text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Videos ({videos.length})
            </button>
            <button
              onClick={() => setActiveTab("images")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "images"
                  ? "bg-gray-100 text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Studio Images ({images.length})
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
            {error}
          </div>
        )}

        {/* Content Area */}
        {loading ? (
          renderLoader()
        ) : (
          <>
            {/* Videos Grid */}
            {activeTab === "videos" && (
              <>
                {videos.length === 0 ? (
                  renderEmptyState("videos")
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video) => (
                      <div
                        key={video.id}
                        className="transition hover:-translate-y-1"
                      >
                        <VideoCard video={video} onDownload={handleDownload} />
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Images Grid */}
            {activeTab === "images" && (
              <>
                {images.length === 0 ? (
                  renderEmptyState("images")
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {images.map((img) => (
                      <div
                        key={img.id}
                        className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition group"
                      >
                        <div className="relative aspect-[4/3]">
                          <CldImage
                            src={img.publicId}
                            width={img.width}
                            height={img.height}
                            alt="Generated Asset"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover w-full h-full"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">
                            Generated
                          </p>
                          <p
                            className="text-sm text-gray-900 truncate font-medium"
                            title={img.prompt || "Original"}
                          >
                            {img.prompt || "Original Style"}
                          </p>
                          <div className="mt-3 text-xs text-gray-400 flex justify-between items-center">
                            <span>
                              {new Date(img.createdAt).toLocaleDateString()}
                            </span>
                            <a
                              href={`https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${img.publicId}.png`}
                              target="_blank"
                              download
                              className="text-indigo-600 hover:text-indigo-800 font-medium"
                            >
                              Download
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
