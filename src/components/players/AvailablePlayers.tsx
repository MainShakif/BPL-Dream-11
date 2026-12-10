import type { Iplayer } from "../../types/player";
import PlayerCard from "./PlayerCard";

const AvailablePlayers = ({ players }) => {
  //   console.log("Available players", players);
  return (
    <div className="grid grid-cols-3 mt-10 gap-4 mx-auto max-w-7xl">
      {players.map((player: Iplayer, index: number) => {
        return <PlayerCard key={index} player={player} />;
      })}
    </div>
  );
};

export default AvailablePlayers;
