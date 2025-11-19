
export default function HomePage() {
  return (
    <main className="flex flex-col items-center text-center pt-20 px-4">
      <h1 className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Ultimate Bad Time Simulator
      </h1>

      <p className="text-gray-300 max-w-2xl mb-8 text-lg">
        Full-featured modern game portal with leaderboard, multi-language, fullscreen, ads, UI enhancements.
      </p>

      <a
        href="/play"
        className="px-10 py-4 rounded-xl text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition transform shadow-lg"
      >
        ▶ Play Game
      </a>
    </main>
  );
}
