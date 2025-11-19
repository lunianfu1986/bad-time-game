
export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-black bg-opacity-50 backdrop-blur-lg border-b border-gray-700">
      <h1 className="text-2xl font-bold">Ultimate Game Portal</h1>
      <div className="flex gap-6">
        <a href="/" className="hover:text-blue-400">Home</a>
        <a href="/games" className="hover:text-blue-400">Games</a>
        <a href="/play" className="hover:text-blue-400">Play</a>
      </div>
    </nav>
  );
}
