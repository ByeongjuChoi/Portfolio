export default function Sidebar() {
  return (
    <aside className="fixed top-16 left-0 h-full w-64 bg-surface text-gray-200 p-6 border-r border-gray-800 shadow-lg">
        <nav className="space-y-6 text-lg font-semibold">
            <a href="#about" className="block hover:text-accent transition">👤 소개</a>
            <a href="#projects" className="block hover:text-accent transition">📁 프로젝트</a>
            <a href="#contact" className="block hover:text-accent transition">✉️ 연락처</a>
        </nav>
    </aside>

  );
}
