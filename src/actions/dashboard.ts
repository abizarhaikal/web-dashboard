"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { deleteImage } from "./upload";

export async function getDashboards(params?: {
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const search = params?.search || "";

    const where = search
      ? { title: { contains: search, mode: "insensitive" as const } }
      : {};

    const [dashboards, total] = await Promise.all([
      db.dashboard.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { category: true },
      }),
      db.dashboard.count({ where }),
    ]);

    return {
      success: true,
      data: dashboards,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to fetch categories",
    };
  }
}

export async function createDashboard(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const categoryId = formData.get("categoryId") as string;
  const imagePublicId = formData.get("imagePublicId") as string;

  if (!title || title.trim() === "") {
    return {
      success: false,
      error: "Judul dashboard harus diisi",
    };
  }
  if (!imageUrl || imageUrl.trim() === "") {
    return {
      success: false,
      error: "Gambar dashboard harus diisi",
    };
  }
  if (!categoryId || categoryId.trim() === "") {
    return {
      success: false,
      error: "Kategori dashboard harus dipilih",
    };
  }

  try {
    const dashboard = await db.dashboard.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
        categoryId: categoryId.trim(),
        imagePublicId: imagePublicId.trim() || undefined,
      },
    });

    revalidatePath("/admin/dashboard");
    return {
      success: true,
      data: dashboard,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to create dashboard",
    };
  }
}

export async function updateDashboard(formData: FormData, id: string) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const categoryId = formData.get("categoryId") as string;
  const imagePublicId = formData.get("imagePublicId") as string;

  if (!title || title.trim() === "") {
    return {
      success: false,
      error: "Judul dashboard harus diisi",
    };
  }

  try {
    const dashboard = await db.dashboard.update({
      where: { id },
      data: {
        title: title.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
        categoryId: categoryId.trim(),
        imagePublicId: imagePublicId.trim() || undefined,
      },
    });
    revalidatePath("/admin/dashboard");
    return {
      success: true,
      data: dashboard,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to update category",
    };
  }
}

export async function deleteDashboard(id: string) {
  try {
    const dashboard = await db.dashboard.findUnique({
      where: { id },
      select: {
        imagePublicId: true,
      },
    });

    if (dashboard?.imagePublicId) {
      await deleteImage(dashboard.imagePublicId);
    }

    await db.dashboard.delete({
      where: { id },
    });
    revalidatePath("/admin/dashboard");
    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to delete dashboard",
    };
  }
}
