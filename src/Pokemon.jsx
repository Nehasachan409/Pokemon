import React, { useEffect, useState } from 'react'
import './index.css'
import { PokemonCard } from './PokemonCard';

const Pokemon = () => {
    const[pokemon,setPokemon]=useState([]);
    const[loading,setLoading]=useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
     const API="https://pokeapi.co/api/v2/pokemon?limit=124";

     const FetchPokemon=async()=>{
        try{
        const res=await fetch(API)
        const data=await res.json();
        console.log(data) 
        
        const detailedPokemonData = data.results.map(async (curPokemon) => {
            const res = await fetch(curPokemon.url);
            const data = await res.json();
            return data;
        });
        console.log(detailedPokemonData);

        const detailRespones= await Promise.all(detailedPokemonData)
        console.log(detailRespones);
        setPokemon(detailRespones);
        setLoading(false);
        
    }
        catch(error){
            console.log(error)
            setLoading(false);
            setError(error);
        }
        
     }
     useEffect(()=>{
        FetchPokemon();
     },[]);

     const searchData = pokemon.filter((curPokemon) =>
      curPokemon.name.toLowerCase().includes(search.toLowerCase())
    );

     if (loading) {
        return (
          <div>
            <h1>Loading....</h1>
          </div>
        );
      }
    
      if (error) {
        return (
          <div>
            <h1>{error.message}</h1>
          </div>
        );
    }


  return (
    <section className='container'>
        <header>
            <h1>Let Catch Pokemon</h1>
        </header>
        <div className="pokemon-search">
          <input
            type="text"
            placeholder="search Pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
            <ul className='cards'>
                {searchData.map((curpokemon)=>{
                    return<PokemonCard key={curpokemon.id} pokemonData={curpokemon}/>
                })}
            </ul>
        </div>
    </section>

  )
}

export default Pokemon