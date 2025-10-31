import { useState } from 'react'
import data from './data'
import Pokemon from './Pokemon'
import Pokedex from './Pokedex'

function App() {
  const [pokemon] = useState(data);
  const [show, setShow] = useState(false);

  // 4. Create pokedex state
  const [pokedex, setPokedex] = useState([]);

  // (Extra) Reset pokedex and Pokémon states by forcing remount
  const [resetKey, setResetKey] = useState(0);
  const handleReset = () => {
    setPokedex([]);
    setResetKey(prev => prev + 1);
  };

  return (
    <div>
      <h1>Catch 'em all!</h1>

      {/* Toggle pokedex display */}
      <h2 
        onClick={() => setShow(!show)}
        style={{ cursor: 'pointer' }}
      >
        Pokedex ({pokedex.length})
      </h2>

      {/* Show or hide pokedex */}
      <Pokedex 
        className={show ? 'visible' : ''} 
        pokedex={pokedex} 
      />

      {/* Reset button (extra feature) */}
      <button onClick={handleReset}>Reset Pokedex</button>

      <ul>
        {pokemon.map(p => (
          <Pokemon 
            key={`${p.id}-${resetKey}`} 
            {...p} 
            setPokedex={setPokedex}   // Pass down setter
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
