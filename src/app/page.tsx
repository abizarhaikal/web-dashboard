import { getDashboards } from "@/actions/dashboard";
import GalleryView from "./_components/galleryView";
import { getCategories } from "@/actions/category";

export default async function Home() {
  const response = await getDashboards({ limit: 100 });
  const dashboards = response.data || [];
  const categories = await getCategories();

  return (
    <div className="w-full pt-10 px-4 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-linear-to-r from-[#1B4F88] via-[#1B4F88] to-[#edaa24] bg-clip-text text-transparent py-2">
              Dashboard Bulog
            </h1>
            <p className="text-lg text-gray-600 md:text-xl max-w-xl mx-auto">
              Dashboard Visualisasi Data Stok Pangan Nasional Berbasis Web
            </p>
          </div>
        </div>

        <div className="mt-10">
          <GalleryView
            dashboards={dashboards}
            categories={categories.data || []}
          />
        </div>
      </div>
    </div>
  );
}
