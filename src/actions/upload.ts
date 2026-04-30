"use server";

import cloudinary from "@/lib/cloudinary";

export async function uploadImage(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) return { success: false, error: "File is required" };

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(base64, {
      folder: "dashboard",
    });

    return {
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to upload image",
    };
  }
}

export async function deleteImage(publicId: string) {
  try {
    await cloudinary.uploader.destroy(publicId);
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete image" };
  }
}
