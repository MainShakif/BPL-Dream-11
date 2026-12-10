import { use, useState } from "react";
import type { Iplayer } from "../../types/player";
import AvailablePlayers from "../players/AvailablePlayers";

interface PlayersProp {
  playersPromise: Promise<Iplayer[]>;
}

const Players = ({ playersPromise }: PlayersProp) => {
  const [buttonType, setButtonType] = useState("available");

  return (
    //  Players Main Container--------------------------------
    <div className="max-w-7xl mx-auto mt-15 space-y-8">
      {/* // Players section heading--------------------------------------- */}
      <div className="flex justify-between">
        <h3 className="text-2xl font-semibold">Available Players</h3>

        <div className="">
          <button
            className={`btn ${buttonType === "available" ? "btn-success" : ""} rounded-r-none`}
          >
            Available
          </button>
          <button
            className={`btn ${buttonType === "selected" ? "btn-success" : ""} rounded-r-none`}
          >
            Selected
          </button>
        </div>
      </div>

      {/* AvailablePlayers Component  */}
      <AvailablePlayers players={players}></AvailablePlayers>
    </div>
  );
};

export default Players;
