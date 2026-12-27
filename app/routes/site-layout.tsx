import { Outlet } from "react-router";
import Footer from "~/components/layout/Footer";
import Navbar from "~/components/layout/Navbar";

export default function SiteLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
