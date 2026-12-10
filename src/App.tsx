import { Suspense } from "react";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Players from "./components/players/Players";
import type { Iplayer } from "./types/player";

const App = () => {
  const playersPromise = async () : Promise<Iplayer[]> => {
    const res = await fetch("/data.json");
    const data = await res.json();
    return data;
  };

  // console.log("players promise from app tsx", playersPromise);
  return (
    <div>
      <Nav />
      <Hero />
      <Suspense fallback={<h2>Loading.......</h2>}>
        <Players playersPromise={playersPromise()}></Players>
      </Suspense>
    </div>
  );
};

export default App;
