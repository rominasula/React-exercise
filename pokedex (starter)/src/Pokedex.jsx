function Pokedex({ className, pokedex }) {
  return (
    <div
      id='pokedex'
      className={className}
    >
      <h3>Your Pokedex ({pokedex.length})</h3>
      
      {pokedex.map(p => (
        <img 
          key={p.name} 
          src={p.src} 
          alt={p.name} 
        />
      ))}
    </div>
  );
}

export default Pokedex;
