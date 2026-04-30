import { Prisma } from "@/generated/prisma/client";

export type DashboardWithCount = Prisma.DashboardGetPayload<{
  include: {
    category: true;
  };
}>;
