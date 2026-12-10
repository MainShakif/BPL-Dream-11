import { use } from "react";
import type { Iplayer } from "../../types/player";
import AvailablePlayers from "../players/AvailablePlayers";

interface PlayersProp {
  playersPromise: Promise<Iplayer[]>;
}

const Players = ({ playersPromise }: PlayersProp) => {
  const players = use(playersPromise); //* array of object পাবো।
  //   console.log(players);
  return (
    //  Players Main Container--------------------------------
    <div className="max-w-7xl mx-auto mt-15 space-y-8">
      {/* // Players section heading--------------------------------------- */}
      <div className="flex justify-between">
        
        <h3 className="text-2xl font-semibold">Available Players</h3>

        <div className="flex gap-3">
          <button className="btn btn-active btn-success">Success</button>
          <button className="btn">Success</button>
        </div>
      </div>

      {/* AvailablePlayers Component  */}
      <AvailablePlayers players={players}></AvailablePlayers>
    </div>
  );
};

export default Players;
