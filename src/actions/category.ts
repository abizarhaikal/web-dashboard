"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getCategories(params?: {
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const search = params?.search || "";

    const where = search
      ? { name: { contains: search, mode: "insensitive" as const } }
      : {};

    const [categories, total] = await Promise.all([
      db.category.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { _count: { select: { dashboards: true } } },
      }),
      db.category.count({ where }),
    ]);

    return {
      success: true,
      data: categories,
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

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;

  if (!name || name.trim() === "") {
    return {
      success: false,
      error: "Nama kategori harus diisi",
    };
  }

  try {
    const category = await db.category.create({
      data: {
        name: name.trim(),
      },
    });

    revalidatePath("/admin/category");
    return {
      success: true,
      data: category,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to create category",
    };
  }
}

export async function updateCategory(formData: FormData, id: string) {
  const name = formData.get("name") as string;
  if (!name || name.trim() === "") {
    return {
      success: false,
      error: "Category name is required",
    };
  }

  try {
    const category = await db.category.update({
      where: { id },
      data: {
        name: name.trim(),
      },
    });
    revalidatePath("/admin/category");
    revalidatePath(`/admin/dashboard`);
    return {
      success: true,
      data: category,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to update category",
    };
  }
}

export async function deleteCategory(id: string) {
  try {
    await db.category.delete({
      where: { id },
    });
    revalidatePath("/admin/category");
    revalidatePath(`/admin/dashboard`);
    return {
      success: true,
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to delete category",
    };
  }
}
