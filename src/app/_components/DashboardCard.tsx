"use client";

import { DashboardWithCount } from "@/types/dashboard.types";
import { Card, Chip } from "@heroui/react";
import Image from "next/image";

interface PropTypes {
  dashboard: DashboardWithCount;
  onPress: () => void;
}

export default function DashboardCard({ dashboard, onPress }: PropTypes) {
  return (
    <div onClick={onPress} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onPress()}>
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={dashboard.imageUrl}
          alt={dashboard.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Category Chip — overlay top-right */}
        <div className="absolute top-3 right-3 z-10">
          <Chip
            size="sm"
            variant="soft"
            color="accent"
            className="backdrop-blur-sm text-xs font-medium shadow-md"
          >
            {dashboard.category.name}
          </Chip>
        </div>
      </div>

      {/* Content */}
      <Card.Header className="pb-1">
        <Card.Title className="text-lg font-bold line-clamp-1">
          {dashboard.title}
        </Card.Title>
      </Card.Header>

      <Card.Content className="pt-0">
        <p className="text-sm text-muted line-clamp-2">
          {dashboard.description}
        </p>
      </Card.Content>

      <Card.Footer className="pt-0">
        <p className="text-xs text-muted">
          {new Date(dashboard.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </Card.Footer>
    </Card>
    </div>
  );
}
