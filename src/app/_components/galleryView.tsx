"use client";

import { DashboardWithCount } from "@/types/dashboard.types";
import { useMemo, useState } from "react";
import DashboardCard from "./DashboardCard";
import ModalDetail from "./modalDetail";
import { Key, Label, ListBox, Select } from "@heroui/react";
import { CategoryWithCount } from "@/types/category.types";
import { useRouter, useSearchParams } from "next/navigation";

interface PropTypes {
  dashboards: DashboardWithCount[];
  categories: CategoryWithCount[];
}

export default function GalleryView({ dashboards, categories }: PropTypes) {
  const [selectedDashboard, setSelectedDashboard] =
    useState<DashboardWithCount | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Key | null>("all");

  function handleCardPress(dashboard: DashboardWithCount) {
    setSelectedDashboard(dashboard);
    setIsModalOpen(true);
  }

  const router = useRouter();
  const searchParams = useSearchParams();

  const updateCategoryParams = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`?${params.toString()}`);
  };

  const filterDashboards = useMemo(() => {
    if (activeCategory === "all") {
      return dashboards;
    }
    return dashboards.filter(
      (dashboard) => dashboard.categoryId === activeCategory,
    );
  }, [dashboards, activeCategory]);

  return (
    <>
      <div className="mb-8 px-10 flex justify-end">
        <Select
          value={activeCategory}
          selectionMode="single"
          onChange={(value) => {
            setActiveCategory(value);
            if (value === "all" || value === null) {
              updateCategoryParams("all");
              return;
            }

            const selectedCategory = categories.find(
              (category) => category.id === value,
            );

            const categoryName = selectedCategory
              ? selectedCategory.name
              : "all";
            updateCategoryParams(categoryName);
          }}
          defaultValue={"all"}
          className="w-60"
        >
          <Label>Filter Kategory</Label>
          <Select.Trigger className="shadow-lg rounded-xl">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item key={"all"} id={"all"} textValue="Semua Kategory">
                Semua Kategory <ListBox.ItemIndicator />
              </ListBox.Item>
              {categories.map((category) => (
                <ListBox.Item
                  key={category.id}
                  id={category.id}
                  textValue={category.name}
                >
                  {category.name} <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-10">
        {filterDashboards.map((dashboard) => (
          <DashboardCard
            key={dashboard.id}
            dashboard={dashboard}
            onPress={() => handleCardPress(dashboard)}
          />
        ))}

        {filterDashboards.length === 0 && (
          <div className="col-span-full text-center py-20">
            <p className="text-lg text-muted">Belum ada dashboard tersedia</p>
          </div>
        )}
      </div>

      <ModalDetail
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        dashboard={selectedDashboard}
      />
    </>
  );
}
