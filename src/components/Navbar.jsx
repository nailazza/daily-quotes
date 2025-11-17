import { Home, Quote, User } from "lucide-react";

export default function Navbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: "home", label: "Home", icon: <Home size={22} /> },
    { id: "quotes", label: "Quotes", icon: <Quote size={22} /> },
    { id: "profile", label: "Profil", icon: <User size={22} /> },
  ];

  return (
    <nav className="
      fixed bottom-4 left-1/2 -translate-x-1/2 
      bg-white shadow-lg rounded-2xl
      w-[90%] max-w-md px-6 py-3
      flex justify-between items-center
      border border-gray-200
    ">
      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`
            flex flex-col items-center gap-1 p-2 transition
            ${currentPage === item.id ? "text-blue-600 scale-110" : "text-gray-500"}
          `}
        >
          {item.icon}
          <span className="text-xs">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
