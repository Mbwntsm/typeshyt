function Vaibhav() {
  type Listz = {
    title: string;
    artist: string;
    linklink: string;
  };

  const albums: Listz[] = [
    {
      title: "Abbey Road",
      artist: "The Beatles",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_m2pWyg-txDMGdNNiHtjorZVRbrVg_Ihxo&si=EY4p5O3lYeZKw1yq"
    },
    {
      title: "Led Zeppelin IV",
      artist: "Led Zeppelin",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_miixGWs374VbB0oCVRHZ2JWssBydwz7V8&si=FOMB4_pO88QMDmbb"
    },
    {
      title: "The Marshall Mathers LP",
      artist: "Eminem",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_nyRZBNr6_NOMq4osjNSBbB7xpS2L_AH8w&si=5EUZ6lZH_iJbCR9I"
    },
    {
      title: "Nevermind",
      artist: "Nirvana",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kEQJGO2SZ0k-vJ8b-F2AJLfKnw0cFydNg&si=7u4acBdjoAVbySha"
    },
  ];

  return (
    <div className="min-h-screen  text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Recently
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          A collection of albums on repeat.
        </p>

        <div className="flex flex-col gap-3">
          {albums.map((album, index) => (
            <a
              key={album.title}
              href={album.linklink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:bg-white/[0.08] hover:border-white/25 hover:translate-x-1"
            >
              <div className="flex items-center gap-5">
                <span className="text-sm text-gray-600 font-mono">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h2 className="text-base font-semibold text-gray-200 group-hover:text-white transition-colors">
                    {album.title}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 group-hover:text-gray-400 transition-colors">
                    {album.artist}
                  </p>
                </div>
              </div>

              <span className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Vaibhav;
