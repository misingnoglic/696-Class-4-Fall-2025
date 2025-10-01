type ParityCheckerProps = {
    count: number;
}
export const ParityChecker = ({count}: ParityCheckerProps) => {
    const parity = count % 2 === 0 ? 'Even' : 'Odd';
    return (
        <p>The count is {parity}</p>
    )
}