export default function DashboardRecommendationsSection() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Recommandations IA</h2>
        <div className="space-y-3">
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
                <p className="font-semibold">Ingénieur DevOps #1</p>
                <p className="text-sm text-gray-500">CloudScale - Lille</p>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
                <p className="font-semibold">Ingénieur DevOps #2</p>
                <p className="text-sm text-gray-500">CloudScale - Bruxelles</p>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
                <p className="font-semibold">Ingénieur DevOps #3</p>
                <p className="text-sm text-gray-500">CloudScale - Basel</p>
            </div>
        </div>
    </section>
  );
}