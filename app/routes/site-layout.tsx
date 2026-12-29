import { Outlet } from "react-router";
import Footer from "~/components/layout/Footer";
import Navbar from "~/components/layout/Navbar";
import { useMessages } from "~/lib/i18n/useLocale";

export default function SiteLayout() {
  const { navigation } = useMessages();

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        {navigation.skipToContent}
      </a>
      <Navbar />
      <main id="main" className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
