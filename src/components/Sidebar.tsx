import { useState } from "react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "about", label: "👤 自己紹介" },
    { id: "experience", label: "📄 職務経歴" },
    { id: "skills", label: "🛠️ スキル" },
    { id: "certifications", label: "📜 資格" },
    { id: "projects", label: "🧪 作成したプロジェクト" },
    { id: "contact", label: "✉️ 連絡先" },
  ];

  return (
    <>
      {/* 모바일 상단 메뉴 */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black/80 px-4 py-3 flex justify-between items-center">
        <h1 className="text-emerald-300 font-bold text-lg">Choi's Portfolio</h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-emerald-400 text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {isOpen && (
        <div className="md:hidden fixed top-12 left-0 right-0 bg-gradient-to-b from-gray-950 to-emerald-900 text-emerald-100 p-4 z-40 shadow-lg">
          <nav className="space-y-4 text-base font-medium">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className="block hover:text-emerald-400 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* 데스크탑 사이드바 */}
      <aside className="hidden md:block fixed top-16 left-0 h-full w-64 bg-gradient-to-b from-gray-950 to-emerald-900 text-emerald-100 p-6 shadow-lg border-r border-emerald-800">
        <nav className="space-y-6 text-lg font-semibold">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex items-center gap-2 hover:text-emerald-400 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
