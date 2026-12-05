export default function Yeat() {

   type Listz = {
    title: string;
    linklink: string;
  };

  const albums: Listz[] = [
    {
      title: "Up 2 Me",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_m1EfH-rGT8xN51tN55wphIw1xSHIuVWno&si=nkQhKwZZt7P9dj-Y"
    },
    {
      title: "4L",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lmHDIfotuW9Ufi-mDMTm5zzy8xD0nw-kA&si=AFfecASTDvlbwH7r"
    },
    {
      title: "2093",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_ngzUz3JN2fphzoCzvULun95DH5lG647f4&si=-5HxCBiIaVYhg6pi"
    },
    {
      title: "Alive",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_kZCZou_Dht8-F6Bgwpkt8AFKtSMWCO940&si=DY-EELx6XD-ln444"
    },
    {
      title: "2 Alive (Delux)",
      linklink: "https://youtube.com/playlist?list=PLmxndgxyabSoy7Rrz8osrT02DYPyXBkUw&si=5ozLx_q4o_Ia8TIG"
    },
    {
      title: "Lyfe",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_mPs3jP3I1atAU5YItajPXagz0iqJQMQvA&si=-M2YmsVM1Pi7otl5"
    },
    {
      title: "Afterlyfe",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lDBYrXNi2Kg6pK_4vYv-M_XUeuPYn97Ug&si=0sJw9CDe_zG8VRZ0"
    },
    {
      title: "Luh Leaky Vol. 1",
      linklink:" https://youtube.com/playlist?list=OLAK5uy_l4mYdJv2trKd-OIwHJyyeWz_lhbyMfejM&si=HxosHJaEESueIzU0"
    },
    {
      title: "Different Creature",
      linklink: "https://youtube.com/playlist?list=OLAK5uy_lHJMFXbKXJPE8SEcbNqtjIYi_B77LzsgI&si=rvJRhHaL6xnocyJZ"
    },{
      title: "LYFESTYLE",
      linklink:"https://youtube.com/playlist?list=OLAK5uy_nhCMRPu-6baXEHr20YmwjGBeqMLC7Hrn4&si=PO-oMlHD72rVzwNz"
    },
    {
      title:"DANGEROUS SUMMER",
      linklink:"https://youtube.com/playlist?list=OLAK5uy_ngJEN77sgYZkaTTP0zV28PjlY47fMOb4I&si=q2XhQfbOwDx0qoYh"
    },
    {
      title:"ADL",
      linklink:"https://youtube.com/playlist?list=OLAK5uy_nPb6ASPg2IV4ZGMx1GFKvvP4xC0QbfCeo&si=uhX1kkW6lLOyuPDN"
    },
    {
      title:"COCOON",
      linklink:"https://youtube.com/playlist?list=OLAK5uy_n5OxOyK5Dp02nXQdAp0OfMzvOQPKCYyH8&si=_m66T_6KQpdjodiC"
    }

  ];


  return (
    <main className="min-h-screen overflow-hidden bg-[#070807] text-white selection:bg-lime-400 selection:text-black">

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 top-20 h-96 w-96 animate-pulse rounded-full bg-lime-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-[45%] h-96 w-96 animate-pulse rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
      </div>


      {/* HERO */}
      <section id="home" className="relative flex min-h-[750px] flex-col justify-center px-7 py-24 md:px-20">
        <div className="absolute right-[8%] top-20 animate-[spin_35s_linear_infinite] text-[300px] font-black text-lime-400/[0.035] md:text-[450px]">
          Ë
        </div>

        <div className="relative z-10">
          <p className="mb-8 flex items-center gap-3 text-[10px] font-bold tracking-[5px] text-lime-400">
            <span className="h-2 w-2 animate-ping rounded-full bg-lime-400" />
            OVERGROUND ENERGY.
          </p>

          <h1 className="animate-[fadeIn_1s_ease-out] text-[clamp(110px,23vw,290px)] font-black leading-[0.8] tracking-[-0.09em]">
            Y<span className="text-lime-400 drop-shadow-[0_0_35px_rgba(163,230,53,0.5)]">Ë</span>AT
          </h1>

          <h2 className="mt-14 text-5xl font-black leading-[0.95] tracking-tight md:text-8xl">
            IF IT AIN'T YEAT,
            <br />
            <span className="text-lime-400">IT AIN'T HEAT.</span>
          </h2>

         

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#vault" className="bg-lime-400 px-8 py-5 text-xs font-black tracking-widest text-black transition hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(163,230,53,0.3)]">
              EXPLORE THE VAULT ↗
            </a>
          </div>
        </div>

      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden -rotate-1 bg-lime-400 py-5 text-black">
        <div className="flex w-max animate-[marquee_25s_linear_infinite] whitespace-nowrap text-xl font-black tracking-[3px]">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="px-5">
              TWIZZY RICH ✳ LYFËSTYLE ✳ BIG TONKA ✳ GËEKED ✳ 2093 ✳
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="relative z-10 px-7 py-32 md:px-20">
     

        <h2 className="mt-20 text-5xl font-black leading-none md:text-8xl">
          NOT JUST MUSIC.
          <br />
          <span className="text-lime-400">A WHOLE DIFFERENT LYFË.</span>
        </h2>


        <div className="mt-20 grid grid-cols-3 border-y border-white/10 py-10">
          {[
            ["2093", "THE FUTURE"],
            ["∞", "THE ENERGY"],
            ["4L", "FOREVER"],
          ].map(([number, label]) => (
            <div key={label} className="border-r border-white/10 pl-3 last:border-0 md:pl-10">
              <h3 className="text-4xl font-black text-lime-400 md:text-6xl">{number}</h3>
              <p className="mt-3 text-[8px] tracking-[2px] text-zinc-500 md:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* list of songs */}
       <section>
  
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

        
       </section>

      {/* OUTRO */}
      <section className="relative flex min-h-[500px] flex-col items-center justify-center overflow-hidden px-5 text-center">
        <div className="absolute h-80 w-80 animate-pulse rounded-full bg-lime-400/10 blur-[100px]" />
        <p className="relative text-[10px] tracking-[5px] text-zinc-500">YOU ALREADY KNOW.</p>
        <h2 className="relative mt-6 text-7xl font-black tracking-tighter md:text-[150px]">
          4L <span className="text-lime-400">TWIZZY.</span>
        </h2>
        <a href="https://www.youtube.com/@yeat" target="_blank" rel="noreferrer" className="relative mt-10 bg-lime-400 px-8 py-5 text-xs font-black tracking-widest text-black transition hover:scale-105">
          ENTER YEAT'S WORLD ↗
        </a>
      </section>

      <footer className="relative z-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 px-8 py-10 text-center text-[9px] tracking-widest text-zinc-600 md:flex-row">
        <span className="text-2xl font-black text-white">Y<span className="text-lime-400">Ë</span>AT.</span>
        <span>MADE FOR THE TWÏZZY COMMUNITY.</span>
        <span>UNOFFICIAL FAN PROJECT.</span>
        <a href="#home" className="transition hover:text-lime-400">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
