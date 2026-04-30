import { getCategories } from "@/actions/category";
import { getDashboards } from "@/actions/dashboard";
import DashboardView from "./_components/DashboardView";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}) {
  const params = await searchParams;

  const [dashboardResponse, categoryResponse] = await Promise.all([
    getDashboards({
      search: params.search,
      page: Number(params.page) || 1,
      limit: Number(params.limit) || 10,
    }),
    getCategories(),
  ]);

  const data = dashboardResponse.data || [];
  const tableData = data.map((item) => ({
    ...item,
    key: item.id,
  }));

  // Map categories for the Select dropdown
  const categories = (categoryResponse.data || []).map((cat) => ({
    id: cat.id,
    name: cat.name,
  }));

  return (
    <div>
      <DashboardView
        initialData={tableData}
        pagination={
          dashboardResponse.pagination ?? {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
          }
        }
        categories={categories}
      />
    </div>
  );
}
