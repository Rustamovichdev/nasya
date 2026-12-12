import { useState, useRef, useEffect } from "react";
import {
  User,
  Store,
  Phone,
  Bell,
  Lock,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
} from "lucide-react";

const ProfileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { icon: <User size={17} />, label: "Mening profilim" },
    { icon: <Store size={17} />, label: "Do'kon ma'lumotlari" },
    { icon: <Phone size={17} />, label: "Telefon raqamini o'zgartirish" },
    { icon: <Bell size={17} />, label: "Bildirishnomalar" },
    { icon: <Lock size={17} />, label: "Xavfsizlik va parol" },
    { icon: <Settings size={17} />, label: "Umumiy sozlamalar" },
    { icon: <HelpCircle size={17} />, label: "Yordam markazi" },
  ];

  return (
    <div className="relative" ref={menuRef}>
      {/* Profil tugmasi */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-2xl bg-white px-2.5 py-1.5 border border-slate-200 shadow-sm hover:bg-slate-50 transition"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#08ae7d] to-[#00976c] text-white font-bold text-[15px]">
          B
        </div>

        <div className="text-left max-[700px]:hidden">
          <div className="text-[13px] font-semibold text-slate-800 leading-tight">
            Baxtiyor Aliyev
          </div>
          <div className="text-[11px] text-slate-500">Do'kon egasi</div>
        </div>

        {/* Chevron (^) belgisi */}
        <ChevronDown
          size={16}
          className={`text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown menyu - saytga mos rangda */}
      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          {/* Yuqori qism */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#08ae7d] to-[#00976c] text-white font-bold text-[15px]">
                B
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">
                  Baxtiyor Aliyev
                </div>
                <div className="text-xs text-slate-500">Do'kon egasi</div>
              </div>
            </div>
            <span className="rounded-full bg-[#e6f7f1] px-2.5 py-1 text-[11px] font-medium text-[#00976c]">
              Faol
            </span>
          </div>

          {/* Menyu elementlari */}
          <div className="py-1.5">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-[13px] text-slate-700 hover:bg-[#f0faf6] hover:text-[#00976c] transition"
              >
                <span className="text-slate-400">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Tizimdan chiqish */}
          <div className="border-t border-slate-100">
            <button
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-3 px-4 py-3 text-[13px] text-red-500 hover:bg-red-50 transition"
            >
              <LogOut size={17} />
              Tizimdan chiqish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;