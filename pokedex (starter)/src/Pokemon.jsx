import { useState } from "react";
import { color } from "./util"; 

function Pokemon({ src, name, type, setPokedex }) {
  // 1. Create local state for caught
  const [caught, setCaught] = useState(false);

  // 2. Handle the Catch button click
  const handleCatch = () => {
    setCaught(true);

    // 7. Update the parent pokedex state
    setPokedex(prev => [
      ...prev,
      { name, src } // add the caught Pokémon to the pokedex
    ]);
  };

  return (
    // 3. Apply "caught" class if caught
    <li className={caught ? "caught" : ""}>
      <p>
        <img src={src} alt={name} />
      </p>
      <p>
        <span>{name}</span>
        <span> | </span>
        <span style={{ color: color(type) }}>{type}</span>
        <br /> <br />
        {/* Disable button if caught */}
        <button onClick={handleCatch} disabled={caught}>
          Catch
        </button>
      </p>
    </li>
  );
}

export default Pokemon;
