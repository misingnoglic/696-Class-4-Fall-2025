import { useState } from 'react';
import { Counter } from './Counter';
import { ParityChecker } from "@/components/ParityChecker";
import { PokemonChecker }  from "@/components/PokemonChecker";

export const CounterWrapper = () => {
    const [count, setCount] = useState<number>(1);
    return (
        <>
            <Counter count={count} maxCount={151} setCount={setCount} />
            <ParityChecker count={count} />
            <PokemonChecker pokedexIndex={count} />
        </>
    )
}