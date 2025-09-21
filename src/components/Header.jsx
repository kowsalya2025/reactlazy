export default function Header() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold">Welcome, User</h1>
      <button className="bg-gray-800 text-white px-4 py-1 rounded hover:bg-gray-900">
        Logout
      </button>
    </header>
  );
}
