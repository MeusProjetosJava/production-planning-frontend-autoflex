import { NavLink, Outlet } from "react-router-dom";

const linkBase = "px-3 py-2 rounded text-sm font-medium";
const linkActive = "bg-gray-900 text-white";
const linkInactive = "text-gray-700 hover:bg-gray-200";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-bold">Production Planning</div>

          <nav className="flex gap-2">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
            >
              Products
            </NavLink>

            <NavLink
              to="/raw-materials"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
            >
              Raw Materials
            </NavLink>

            <NavLink
              to="/production-plan"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
            >
              Production Plan
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}