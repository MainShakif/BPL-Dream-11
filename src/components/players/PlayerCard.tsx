import { FaUser } from "react-icons/fa";
import type { Iplayer } from "./../../types/player";

const PlayerCard = ({ player }: { player: Iplayer }) => {
  return (
    <div className="group card bg-base-100 border border-base-300/60 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden">
      {/* Player Image */}
      <figure className="relative h-64 bg-base-200 overflow-hidden">
        <img
          src={player.playerImg}
          alt={player.playerName}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-3 right-3 badge badge-primary font-semibold px-3 py-3">
          {player.playerType}
        </span>
      </figure>

      <div className="card-body p-5 space-y-3">
        {/* Player Name */}
        <div className="flex items-center gap-2">
          <FaUser className="text-primary text-lg" />
          <h2 className="text-xl font-bold tracking-tight">
            {player.playerName}
          </h2>
        </div>

        {/* Origin */}
        <p className="text-sm text-base-content/60">
          <span className="font-medium">Origin:</span> {player.origin}
        </p>

        {/* Rating */}
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold">Player Rating</span>
          <div className="flex items-center gap-1 text-warning">
            <span>★★★★★</span>
            <span className="text-xs text-base-content/60">(Top Player)</span>
          </div>
        </div>

        <div className="divider my-0"></div>

        {/* Playing Style */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-base-200/70 p-3 rounded-xl">
            <p className="text-xs text-base-content/50 mb-1">Batting Style</p>
            <p className="font-semibold text-sm">{player.battingStyle}</p>
          </div>

          <div className="bg-base-200/70 p-3 rounded-xl">
            <p className="text-xs text-base-content/50 mb-1">Bowling Style</p>
            <p className="font-semibold text-sm">{player.bowlingStyle}</p>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex justify-between items-center pt-2">
          <div>
            <p className="text-xs text-base-content/50">Player Price</p>
            <h3 className="text-xl font-extrabold text-primary">
              ${player.price}
            </h3>
          </div>

          <button className="btn btn-primary rounded-xl px-5 shadow-md hover:shadow-lg">
            Choose Player
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
