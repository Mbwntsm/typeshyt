
import { useEffect, useState } from "react";

interface XkcdComic {
  month: string;
  num: number;
  link: string;
  year: string;
  news: string;
  safe_title: string;
  transcript: string;
  alt: string;
  img: string;
  title: string;
  day: string;
}

export default function TodaysXkcd() {
  const [comic, setComic] = useState<XkcdComic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

 useEffect(() => {
  const fetchComic = async () => {
    try {
      console.log("Fetching XKCD...");

      const response = await fetch("/api/xkcd");

      console.log("Response status:", response.status);

      const data = await response.json();

      console.log("Comic data:", data);

      setComic(data);
    } catch (error) {
      console.error("XKCD fetch error:", error);
      setError("Unable to load comic.");
    } finally {
      setLoading(false);
    }
  };

  fetchComic();
}, []);

  if (loading) {
    return <p>Loading today's comic...</p>;
  }

  if (error || !comic) {
    return <p>{error || "Something went wrong."}</p>;
  }

  return (
    <section className="max-w-2xl mx-auto p-6">
      <p className="text-sm text-gray-500 mb-2 text-white">
        TODAY'S XKCD
      </p>

      <h2 className="text-2xl font-bold mb-5 text-white">
        {comic.title}
      </h2>

      <img
        src={comic.img}
        alt={comic.alt}
        title={comic.alt}
        className="w-full h-auto object-contain"
        loading="lazy"
      />

      <p className="text-sm text-gray-500 mt-4">
        Comic #{comic.num} · {comic.day}/{comic.month}/{comic.year}
      </p>

      <a
        href={`https://xkcd.com/${comic.num}/`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 underline text-white"
      >
        Read on xkcd →
      </a>
    </section>
  );
}
