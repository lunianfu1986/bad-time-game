
export default function GamesPage() {
  return (
    <main className="pt-20 px-6">
      <h1 className="text-4xl font-bold mb-6">Games</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <a href="/play" className="bg-gray-900 p-4 rounded-xl border border-gray-700 hover:border-blue-500 transition">
          <img src="/assets/cover.png" className="w-full rounded mb-3" />
          <h2 className="text-2xl font-bold">Bad Time Simulator</h2>
          <p className="text-gray-400 text-sm mt-1">Bullet-hell battle challenge</p>
        </a>

      </div>
    </main>
  );
}
