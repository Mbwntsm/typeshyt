
function Duckmanshow() {
  const playlist =
    "https://www.youtube.com/playlist?list=PLronCsd0Q3dzoPOZWx7UPM46B7q80l2Kn";

  return (
   <section className="min-h-screen bg-[#080808] text-white flex items-center justify-center px- pb-16">

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-red-500 uppercase tracking-[0.3em] text-sm font-bold">
            The Official Playlist
          </span>

          <h1 className="text-5xl md:text-7xl font-black mt-5 leading-tight">
            DUCKMAN
            <span className="block text-red-600">SHOW.</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-md">
            All episodes. 
          </p>

          <a
            href={playlist}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-9 px-8 py-4 bg-red-600 hover:bg-red-700 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-red-600/30"
          >
            <span>▶</span>
            WATCH PLAYLIST
          </a>

          <p className="text-gray-600 text-xs mt-5 tracking-widest uppercase">
            Available on YouTube
          </p>
        </div>

        {/* RIGHT THUMBNAIL */}
        <a
          href={playlist}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block"
        >
          <div className="absolute -inset-1 bg-red-600/30 blur-2xl opacity-50 group-hover:opacity-100 transition duration-500 rounded-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="https://img.youtube.com/vi/74OrkHwzCww/maxresdefault.jpg"
              alt="Duckman Show YouTube thumbnail"
              className="w-full aspect-video object-cover group-hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 transition">
                ▶
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black to-transparent">
              <p className="font-bold text-xl">DUCKMAN SHOW</p>
              <p className="text-gray-300 text-sm">Watch the full playlist →</p>
            </div>
          </div>
        </a>

      </div>
    </section>
  );
}

export default Duckmanshow;
