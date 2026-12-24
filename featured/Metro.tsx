function Metro() {
  type Listz = {
    title: string;
    linklink: string;
  };

  const albums: Listz[] = [
    {
      title: "ACROSS THE SPIDER-VERSE",

      linklink: "https://youtube.com/playlist?list=OLAK5uy_mDtAUPAVaUTz70mL2k-ogoEd7tu9xJJC8&si=4jJuRKDp8w3eWWi3"
    },
    {
      title: "Heroes & Villains",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_mCJG6Ov7L7J9LlTA7dYegwcv-Y2p9bq1I&si=1WEKMLToL1w85Xe9"
    },
    {
      title: "Without Warning",
   
      linklink: "https://youtube.com/playlist?list=OLAK5uy_mSeuT7IJZQxEAYVcvbVg1p6Nc0MLdZzh4&si=k9vcwGZINONhEyAl"
    },
    {
      title: "SAVAGE MODE II",
  
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kOqLxfasIlaW_Pv0deo7TNLlGCEzGlbWk&si=Q0N35eRZ4MnIiXHt"
    },

        {
      title: "iluv this",
  
      linklink: "https://youtube.com/playlist?list=RDeW7UTxO0IQI&playnext=1&si=Kr-Ee0Hp3WkmeTSS"
    }
    
  ];

  return (
    <div className="min-h-screen  text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
       If Young Metro Don't Trust You, he's Gon' Shoot You!
        </h1>
         <p className="text-sm text-gray-500 mb-10">
          Waow, good old days!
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

export default Metro;
