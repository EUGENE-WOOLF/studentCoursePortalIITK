export default function Home() {
  return (
    <div className="flex flex-col p-8 w-full">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <div className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-zinc-800/50 border border-zinc-700/50 rounded-full px-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500 w-64"
          />
        </div>
      </header>

      <div className="flex-1 bg-[#1A1A24]/50 border border-zinc-800/50 rounded-xl p-6 flex items-center justify-center">
        <div className="text-zinc-500 text-center">
          <p>Select a project from the sidebar to begin.</p>
        </div>
      </div>
    </div>
  );
}
