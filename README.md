# PixelPrep - AI Media SaaS

![Project Banner](https://via.placeholder.com/1200x400?text=PixelPrep+Banner+Placeholder)

> **PixelPrep** is a modern SaaS platform that empowers content creators and e-commerce sellers to optimize, transform, and generate professional media assets using the power of AI.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-green)](https://www.prisma.io/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-AI-blueviolet)](https://cloudinary.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-orange)](https://clerk.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38b2ac)](https://tailwindcss.com/)

---

## 🚀 The Problem & Solution

**The Problem:** Small business owners and creators struggle with professional media production. High-quality product photography is expensive, video files are too large for email, and resizing images for every social platform is tedious.

**The Solution:** PixelPrep provides a unified dashboard to solve these specific "real world" issues:
1.  **AI Product Studio:** Turns messy amateur photos into professional studio shots using Generative Fill.
2.  **Smart Video Compression:** Reduces video file size by up to 90% without visible quality loss for easy sharing.
3.  **Social Media Reformatter:** Automatically crops and resizes images to fit Instagram, Twitter, and Facebook aspect ratios perfectly.

---

## ✨ Key Features

### 📸 AI Product Studio
- **Remove Backgrounds:** Instantly isolates products from their surroundings.
- **Generative Scenes:** Places products in luxury settings (Marble tables, Gardens, Office desks) using AI prompts.
- **One-Click Save:** Stores generated assets directly to the user's gallery.

### 🎥 Smart Video Compressor
- **Compression:** Upload large videos (up to 70MB) and compress them for WhatsApp/Email.
- **Analysis:** Displays original vs. compressed size and duration.
- **Cloud Storage:** Securely streams video content via Cloudinary.

### 📱 Social Media Cropper
- **Format Presets:** Ready-made aspect ratios for Instagram (Square/Portrait), Twitter (Header/Post), and Facebook.
- **Content-Aware:** Uses AI to center the subject when cropping.
- **Preview & Download:** Real-time transformation preview before downloading.

---

## 🛠 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + [DaisyUI](https://daisyui.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/) (via Neon/Supabase)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Media & AI:** [Cloudinary](https://cloudinary.com/) + `next-cloudinary`
- **Deployment:** Vercel (Recommended)

---

## ⚙️ Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Auth Public Key |
| `CLERK_SECRET_KEY` | Clerk Auth Secret Key |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary Cloud Name |
| `CLOUDINARY_API_KEY` | Cloudinary API Key |
| `CLOUDINARY_API_SECRET` | Cloudinary API Secret |
| `DATABASE_URL` | PostgreSQL Connection String |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`| (Optional) Unsigned upload preset name |

---

## 💻 Getting Started

Follow these steps to set up the project locally.

### 1. Clone the repository
```bash
git clone [https://github.com/AdityaBhosale22/ai-saas.git](https://github.com/AdityaBhosale22/ai-saas.git)
cd ai-saas