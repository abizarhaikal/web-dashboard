import { Prisma } from "@/generated/prisma/client";

export type CategoryWithCount = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: {
        dashboards: true;
      };
    };
  };
}>;
