export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white p-6">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <ul className="space-y-4">
        <li className="hover:text-yellow-300 cursor-pointer">🏠 Home</li>
        <li className="hover:text-yellow-300 cursor-pointer">📊 Analytics</li>
        <li className="hover:text-yellow-300 cursor-pointer">⚙ Settings</li>
      </ul>
    </aside>
  );
}
