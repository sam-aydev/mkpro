"use server";
import { prisma } from "@/lib/prisma/prisma";
import { createClient } from "@/lib/supabase/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadLogoAndSaveBrand(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const file = formData.get("logo") as File;
  const color = formData.get("primaryColor") as string;
  let secureUrl = null;
  if (file && file.size > 0) {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    secureUrl = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "markpro_logos" }, (error, result) => {
          if (error) reject(error);
          else resolve(result?.secure_url);
        })
        .end(buffer);
    });
  }

  await prisma.brandKit.upsert({
    where: { userId: user.id },
    update: {
      logoUrl: secureUrl || undefined,
      primaryColor: color,
    },
    create: {
      userId: user.id,
      logoUrl: secureUrl as string,
      primaryColor: color,
    },
  });

  return { success: true };
}

export async function getBrandKit() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  return await prisma.brandKit.findUnique({
    where: {
      userId: user.id,
    },
  });
}
