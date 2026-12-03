function Chitransh() {
  type Listz = {
    title: string;
    artist: string;
    linklink: string;
  };

  const albums: Listz[] = [
    {
      title: "Life Of Pablo",
      artist: "Kanye West",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_keyJA-JsoAdfCylvyyIQMRjenzX6MzmnE&si=KeltQEO4ITXrqu5x"
    },
    {
      title: "Playboi Carti Self Titled",
      artist: "Playboi Carti",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kr4JAoIdghlWf7MdXg_TTTiNAxhn2ItBg&si=d5-sfMZZ7SB00ifd"
    },
    {
      title: "Graduation",
      artist: "Kanye West",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_nc43MhHfperN5ZrIST7rsl0o5NOURZISk&si=fsrHNM3Hmb2gNOCy"
    },
    {
      title: "Blonde",
      artist: "Frank Ocean",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kClWWfWghQXro7ONQ-DfH3RZ1oxiu0kMA&si=mOoZk0aN8MxXep1B"
    },
    {
      title: "Astroworld",
      artist: "Kanye",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_m6xt1ZipEd_hALlmTOFY6S9OORu5LqPqc&si=2sQvoYO9o6oBbTgh"
    }
  ];

  return (
    <div className="min-h-screen  text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          My Albums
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

export default Chitransh;
