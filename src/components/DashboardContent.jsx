export default function DashboardContent() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">📈 Sales: $12,340</div>
        <div className="bg-white p-6 rounded shadow">👥 Users: 1,230</div>
        <div className="bg-white p-6 rounded shadow">📦 Orders: 530</div>
      </div>
    </div>
  );
}
