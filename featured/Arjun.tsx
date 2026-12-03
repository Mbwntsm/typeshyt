function Arjun() {
  type Listz = {
    title: string;
    artist: string;
    linklink: string;
  };

  const albums: Listz[] = [
    {
      title: "Vanisher",
      artist: "Quadeca",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kcrj68_rjXKEybzDV6S4_dH_KcVpQe8IQ&si=cXtPerNCXD2zymN6"
    },
    {
      title: "Scaring The Hoes",
      artist: "JPEGMAFIA",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lWNXCjV-69porhorRZnrYW6iI3lwoW07I&si=G7I1NyVZOQvDniQI"
    },
    {
      title: "CARE FOR ME",
      artist: "Saba",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lBZePqbKv3NoA6v71vhgxS_MkTu8IuHCM&si=sQt-hvbReELEMjwV"
    },
    {
      title: "Magic, Alive!",
      artist: "McKinley Dixon",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lHqiU_leCRR4AwX4xnRo5K8jSBxKU6Sig&si=Zis9B63ZqGvVK5lV"
    },
    {
      title: "My Beatiful Dark Twisted Fantasy",
      artist: "Kanye West",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_mRFuqe0IIrexXkU7JOxo4rOb0WLEcwuz8&si=ONtDU87iZzNGCXLi"
    },
    {
      title: "MAMAFICATION",
      artist: "Naam Sujal",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kEoGZToxbNHRQiCSOaVFQvJyF7lRTIfhQ&si=hhKkees97O2vMMBb"
    },
    {
      title: "RUAB",
      artist: "Dhanji",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_ktsWzdoQxAWCdBIbp1EcGxYujIbH85rxI&si=8cw5x-P_ycEPPico"
    },
    {
      title: "Aja",
      artist: "Steely Dan",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_nNSt2pxzqur9OlUok2h9mJDnHQ1YqFA-8&si=akIbsID1c0sr2eba"
    }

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

export default Arjun;
