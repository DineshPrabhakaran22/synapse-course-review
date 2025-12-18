export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="px-8 py-20">
        <h1 className="text-primary-blue mb-4">
          ACROSS Learning
        </h1>
        <h2 className="mb-8">
          Education Without Borders
        </h2>
        <p className="mb-8">
          Welcome to the ACROSS Learning Management System. A unified platform for the European university alliance.
        </p>

        <div className="flex gap-4">
          <button className="bg-primary-blue text-white px-6 py-3 rounded font-semibold hover:opacity-90">
            Get Started
          </button>
          <button className="border-2 border-primary-blue text-primary-blue px-6 py-3 rounded font-semibold hover:bg-blue-50">
            Learn More
          </button>
        </div>
      </div>
    </main>
  );
}
