import { useState } from 'react';
import { Counter } from './Counter';
import { ParityChecker } from "@/components/ParityChecker";

export const CounterWrapper = () => {
    const [count, setCount] = useState<number>(0);
    return (
        <>
            <Counter count={count} maxCount={10} setCount={setCount} />
            <ParityChecker count={count} />
        </>
    )
}