"use client";

import { CategoryWithCount } from "@/types/category.types";
import AppBar from "../../_components/appbar";
import DataTable from "../../_components/dataTable";
import { Button, Pagination } from "@heroui/react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useCallback, useState } from "react";
import CategoryModal from "./CategoryModal";
import { useRouter, useSearchParams } from "next/navigation";

const columns = [
  { label: "NAMA KATEGORI", id: "name" },
  { label: "JUMLAH DASHBOARD", id: "dashboards_count" },
  { label: "DIBUAT PADA", id: "createdAt" },
  { label: "AKSI", id: "actions" },
];

export default function CategoryClientView({
  initialData,
  pagination,
}: {
  initialData: CategoryWithCount[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [deleteData, setDeleteData] = useState<{
    id: string;
    name: string;
  } | null>(null);

  // Open modal in "Add" mode
  function openAddModal() {
    setEditData(null);
    setDeleteData(null);
    setIsModalOpen(true);
  }

  function openDeleteModal(row: CategoryWithCount) {
    setEditData(null);
    setDeleteData({ id: row.id, name: row.name });
    setIsModalOpen(true);
  }

  // Open modal in "Edit" mode with row data
  function openEditModal(row: CategoryWithCount) {
    setDeleteData(null);
    setEditData({ id: row.id, name: row.name });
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
    (row: CategoryWithCount, columnKey: React.Key) => {
      switch (columnKey) {
        case "name":
          return <p className="font-semibold">{row.name}</p>;

        case "dashboards_count":
          return <p>{row._count.dashboards} Item</p>;

        case "createdAt":
          // Format tanggal bawaan JS biar rapi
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
          const cellValue = row[columnKey as keyof CategoryWithCount];

          return String(cellValue);
      }
    },
    [],
  );

  return (
    <div className="space-y-8">
      <AppBar
        title="Category"
        description="Manage your category"
        action={openAddModal}
        textButton="Add Category"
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
        placeholder="Search Category"
      />

      <CategoryModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        editData={editData}
        deleteData={deleteData}
      />
    </div>
  );
}
