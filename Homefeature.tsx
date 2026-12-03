import { Link } from "react-router-dom";
import { Friends } from "./Friends";

function Homefeature() {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-3xl px-6 py-28">

        
        <div className="space-y-2">
          {Friends.map((friend) => (
            <Link
              key={friend.path}
              to={friend.path}
              className="group flex items-center justify-between border-b border-white/[0.08] py-7 transition-all duration-500 hover:border-white/30"
            >
              <span className="text-2xl font-medium tracking-tight text-white/45 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white sm:text-4xl">
                {friend.title}
              </span>

              <span className="text-xl text-white/20 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                ↗
              </span>
            </Link>
          ))}
        </div>

       
      </div>
    </div>
  );
}

export default Homefeature;
