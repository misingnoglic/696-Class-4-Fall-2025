import { useState, useEffect } from 'react';

type PokemonCheckerProps = {
    pokedexIndex: number
}

export const PokemonChecker = ({ pokedexIndex }: PokemonCheckerProps) => {
    const [name, setName] = useState('Loading...');
    const [imageUrl, setImageUrl] = useState('');

    useEffect(
        () => {
            let skip = false;
            const fetchData = async () => {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokedexIndex}/`)
                if (!response.ok) {
                    setName("Error")
                }
                const json = await response.json();
                if (!skip) {
                    setName(json.name);
                    setImageUrl(json.sprites.front_default);
                }
            };
            fetchData();
            return () => {
                skip = true;
            }
        },
        [pokedexIndex]
    )
    return (
        <div>
            <div>Pokemon Name: {name}</div>
            <img src={imageUrl} />
        </div>
    )

}