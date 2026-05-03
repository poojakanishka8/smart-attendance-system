import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";

const AppLayout = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <Outlet />
    </main>
  </div>
);

export default AppLayout;
