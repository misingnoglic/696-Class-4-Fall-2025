type CounterProps = {
    count: number;
    maxCount: number;
    setCount: (count: number) => void;
}

export const Counter = ({count, maxCount, setCount}: CounterProps) => {
    const increment = () => {
        if (count < maxCount) setCount(count + 1);
    }
    const buttonComponent = <button onClick={increment} type="button">Click to Increment</button>;
    const countDisplay = <p>Count = {count}</p>
    return (
        <div style={{paddingBottom: '100px'}}>
            {buttonComponent}
            {countDisplay}
        </div>
    );
}