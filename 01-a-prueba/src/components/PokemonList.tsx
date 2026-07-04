import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";
import "./PokemonList.css";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
}

function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    const ids = [100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 393];

    Promise.all(
      ids.map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) =>
          res.json(),
        ),
      ),
    ).then((data) => setPokemons(data));
  }, []);

  return (
    <div className="pokemon-container">
      <h1>Pokédex</h1>

      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.sprites.front_default}
          />
        ))}
      </div>
    </div>
  );
}

export default PokemonList;
