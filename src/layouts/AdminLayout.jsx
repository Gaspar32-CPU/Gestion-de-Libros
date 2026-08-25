import Sidebar from "../components/Sidebar";
import { LibraryBooks, MenuBook, ReportProblem } from "@mui/icons-material";
import { useAuth } from "../context/useAuth";
import { Outlet } from "react-router-dom";

const OPCIONES = [
  { label: "Panel", icon: LibraryBooks, path: "/panel" },
  { label: "Catálogo", icon: LibraryBooks, path: "/catalogo" },
  { label: "Gestión catálogo", icon: LibraryBooks, path: "/gestion-catalogo" },
  { label: "Préstamos", icon: MenuBook, path: "/allprestamos" },
  { label: "Usuarios", icon: LibraryBooks, path: "/usuarios" },
  { label: "Reportes", icon: ReportProblem, path: "/reportes" },
  { label: "Configuración", icon: LibraryBooks, path: "/configuracion" },
];

export default function AdminLayout() {
  const { usuario } = useAuth();
  return (
    <div className="flex">
        <Sidebar opciones={OPCIONES} usuario={usuario} />
        <main className="flex-1 min-w-0">
            <Outlet />
        </main>
    </div>
  );
}