import { useState } from "react";
import HomePage from "./pages/HomePage";
import QuotesPage from "./pages/QuotesPage";
import ProfilePage from "./pages/ProfilePage";
import Navbar from "./components/Navbar";
import PWABadge from "./PWABadge";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage />;
      case "quotes": return <QuotesPage />;
      case "profile": return <ProfilePage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20 md:pb-0">
      {renderPage()}
      <Navbar currentPage={page} onNavigate={setPage} />
      <PWABadge />
    </div>
  );
}
