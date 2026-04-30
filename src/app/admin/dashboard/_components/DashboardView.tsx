"use client";

import { DashboardWithCount } from "@/types/dashboard.types";
import { Button } from "@heroui/react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import AppBar from "../../_components/appbar";
import DataTable from "../../_components/dataTable";
import DashboardModal from "./DashboardModal";

interface CategoryOption {
  id: string;
  name: string;
}

interface DashboardData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  categoryId: string;
  imagePublicId?: string;
}

const columns = [
  { label: "Title", id: "title" },
  { label: "Image", id: "imageUrl" },
  { label: "Description", id: "description" },
  { label: "Category", id: "category" },
  { label: "Created At", id: "createdAt" },
  { label: "Actions", id: "actions" },
];

export default function DashboardView({
  initialData,
  pagination,
  categories,
}: {
  initialData: DashboardWithCount[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  categories: CategoryOption[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState<DashboardData | null>(null);
  const [deleteData, setDeleteData] = useState<DashboardData | null>(null);

  function openAddModal() {
    setEditData(null);
    setDeleteData(null);
    setIsModalOpen(true);
  }

  function openEditModal(row: DashboardWithCount) {
    setDeleteData(null);
    setEditData({
      id: row.id,
      title: row.title,
      description: row.description,
      imageUrl: row.imageUrl,
      categoryId: row.categoryId,
      imagePublicId: row?.imagePublicId ?? "",
    });
    setIsModalOpen(true);
  }

  function openDeleteModal(row: DashboardWithCount) {
    setEditData(null);
    setDeleteData({
      id: row.id,
      title: row.title,
      description: row.description,
      imageUrl: row.imageUrl,
      categoryId: row.categoryId,
      imagePublicId: row?.imagePublicId ?? "",
    });
    setIsModalOpen(true);
  }

  function updateParams(newParams: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    router.push(`?${params.toString()}`);
  }

  const handleSearch = (value: string) => {
    updateParams({ search: value, page: "1" });
  };

  const handlePageChange = (page: number) => {
    updateParams({ page: page.toString() });
  };

  const handleLimitChange = (limit: number) => {
    updateParams({ limit: limit.toString(), page: "1" });
  };

  const renderCell = useCallback(
    (row: DashboardWithCount, columnKey: React.Key) => {
      switch (columnKey) {
        case "title":
          return <p className="font-semibold">{row.title}</p>;

        case "imageUrl":
          return (
            <Image
              src={row.imageUrl}
              width={300}
              height={100}
              alt={row.title}
              className="rounded-md object-contain aspect-video"
            />
          );

        case "description":
          return <p>{row.description}</p>;

        case "category":
          return <p>{row.category.name}</p>;

        case "createdAt":
          return <p>{new Date(row.createdAt).toLocaleDateString("id-ID")}</p>;

        case "actions":
          return (
            <div className="flex items-center gap-2">
              <Button size="sm" isIconOnly onPress={() => openEditModal(row)}>
                <FiEdit />
              </Button>
              <Button
                size="sm"
                isIconOnly
                variant="danger"
                onPress={() => openDeleteModal(row)}
              >
                <FiTrash2 />
              </Button>
            </div>
          );

        default:
          const cellValue = row[columnKey as keyof DashboardWithCount];
          return String(cellValue);
      }
    },
    [],
  );

  return (
    <div className="space-y-8">
      <AppBar
        title="Dashboard"
        description="Manage your dashboard"
        action={openAddModal}
        textButton="Add Dashboard"
      />

      <DataTable
        columns={columns}
        rows={initialData}
        renderCell={renderCell}
        pagination={pagination}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onLimitChange={handleLimitChange}
        search={searchParams.get("search") ?? ""}
        placeholder="Search Dashboard"
      />

      <DashboardModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        editData={editData}
        deleteData={deleteData}
        categories={categories}
      />
    </div>
  );
}
