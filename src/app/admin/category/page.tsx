import { getCategories } from "@/actions/category";
import CategoryClientView from "./_components/CategoryView";

export default async function CategoryPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}) {
  const params = await searchParams;

  const response = await getCategories({
    search: params.search,
    page: Number(params.page) || 1,
    limit: Number(params.limit) || 10,
  });

  const data = response.data || [];

  const tableData = data.map((item) => ({
    ...item,
    key: item.id,
  }));

  return (
    <div>
      <CategoryClientView
        initialData={tableData}
        pagination={
          response.pagination ?? { page: 1, limit: 10, total: 0, totalPages: 0 }
        }
      />
    </div>
  );
}
