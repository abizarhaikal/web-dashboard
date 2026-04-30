import { RxDashboard } from "react-icons/rx";
import { FiFolder } from "react-icons/fi";

export const SIDEBAR_ITEMS = [
  {
    key: "dashboard",
    textValue: "Dashboard",
    icon: <RxDashboard />,
    href: "/admin/dashboard",
  },
  {
    key: "category",
    textValue: "Category",
    icon: <FiFolder />,
    href: "/admin/category",
  },
];
