//imported useState Function 
import { useState, FC } from 'react';

//created 3 buttons with function onClick to count number of clicks 
const AppSetup: FC = () => {
    const [count, setCount] = useState<number>(0);
    const step: number = 1;

    const addClick = (): void => {
        setCount(count + 1);
    }

    const subClick = (): void => {
        setCount(count - 1);
    }

    const resetClick = (): void => {
        setCount(0);
    }

    return (
        <>
            <h1>Item Counter</h1>
            <Button1 intialCount={count} onClick={addClick} />
            <Button1 intialCount={count} onClick={subClick} />
            <Button1 intialCount={count} onClick={resetClick} />
        </>
    );
}

//used prop to display count when clicked and using intialCount

interface Button1Props {
    intialCount: number;
    onClick: () => void;
}

const Button1: FC<Button1Props> = ({ intialCount, onClick }) => {
    return (
        <h1 onClick={onClick}>Current Count: {intialCount}</h1>

);
}

export default AppSetup;

//if/else statement for minus 1 button
export function BelowZero(count: number, step: number) {
    return (
        <>
            {count - step > 0 && (
                <Button1 intialCount={count} onClick={subClick}/>
            )}
        </>           
    );
}