import { fetchHealth } from "@/src/lib/api";

export default async function Home() {
  let apiMessage = "Loading failed";

  try {
    const data = await fetchHealth();
    apiMessage = data.message;
  } catch (error) {
    apiMessage = "Could not connect to backend";
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">LaTeX Resume Studio</h1>

        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Frontend to Backend Test</h2>
          <p className="mb-2">
            <span className="font-medium">Backend message:</span> {apiMessage}
          </p>
          <p className="text-sm text-gray-600">
            This confirms your web app is connected to your API.
          </p>
        </div>
      </div>
    </main>
  );
}