import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const { publicId, prompt, width, height } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!publicId) {
      return new NextResponse("Public ID is required", { status: 400 });
    }

    const image = await prisma.generatedImage.create({
      data: {
        userId,
        publicId,
        prompt: prompt || "original",
        width: parseInt(width),
        height: parseInt(height),
      },
    });

    return NextResponse.json(image);
  } catch (error) {
    console.log("[IMAGE_SAVE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}