"use client";

import React, { useState } from "react";
import { CldImage, CldUploadWidget } from "next-cloudinary";

// Define some presets for the user to choose from
const STUDIO_PROMPTS = [
  { label: "Original", value: "" },
  { label: "Luxury Marble", value: "on a luxury white marble table with soft studio lighting" },
  { label: "Nature/Garden", value: "on a stone pedestal in a blooming garden with sunlight" },
  { label: "Modern Office", value: "on a sleek wooden desk with a laptop in the background blurred" },
  { label: "Minimalist Blue", value: "on a solid pastel blue background with soft shadows" },
];

export default function ProductStudioPage() {
  const [publicId, setPublicId] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle successful upload from Cloudinary Widget
  const onUploadSuccess = (result: any) => {
    setPublicId(result.info.public_id);
    setPrompt(""); // Reset prompt on new upload
  };

  // Save the generated image to our DB
  const onSaveImage = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/images/save", {
        method: "POST",
        body: JSON.stringify({
          publicId,
          prompt,
          width: 960, // Default width
          height: 600, // Default height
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
    <div className="container mx-auto p-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">AI Product Studio</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT COLUMN: Controls */}
        <div className="space-y-6">
          <div className="p-6 bg-white border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4">1. Upload Product</h2>
            <CldUploadWidget
              uploadPreset="ml_default" // REPLACE THIS with your Cloudinary Upload Preset
              onSuccess={onUploadSuccess}
              options={{
                sources: ["local", "url", "camera"],
                multiple: false,
                maxFiles: 1,
              }}
            >
              {({ open }) => {
                return (
                  <button
                    onClick={() => open()}
                    className="w-full py-3 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                  >
                    Upload Product Image
                  </button>
                );
              }}
            </CldUploadWidget>
          </div>

          {publicId && (
            <div className="p-6 bg-white border rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">2. Choose Scene</h2>
              <div className="grid grid-cols-1 gap-3">
                {STUDIO_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setPrompt(item.value)}
                    className={`p-3 text-left border rounded-md transition ${
                      prompt === item.value
                        ? "border-indigo-500 bg-indigo-50"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {publicId && (
            <button
              onClick={onSaveImage}
              disabled={loading}
              className="w-full py-3 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save to Gallery"}
            </button>
          )}
        </div>

        {/* RIGHT COLUMN: Preview */}
        <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center min-h-[500px] border-2 border-dashed border-gray-300">
          {!publicId ? (
            <div className="text-gray-400 text-center">
              <p>Upload an image to start</p>
            </div>
          ) : (
            <div className="relative w-full h-full flex flex-col items-center">
                {/* KEY CLOUDINARY LOGIC:
                   We use removeBackground to clear the messy room.
                   We use background={`gen_fill:${prompt}`} to add AI scenery.
                */}
              <CldImage
                width="960"
                height="600"
                src={publicId}
                sizes="100vw"
                alt="AI Generated Product"
                crop="fill" // Ensures the image isn't distorted
                replaceBackground={prompt} // Only remove background if we are generating a new one
                className="rounded-lg shadow-lg"
              />
              
              {prompt && (
                <p className="mt-4 text-sm text-gray-500 italic">
                  *AI generation may take a few seconds to appear initially.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}