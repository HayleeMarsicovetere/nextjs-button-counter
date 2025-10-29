// // import {FC} from 'react';

// // const AppSetup: FC = () => {
// //     return (
// //         <>
// //         <h1>Item Counter</h1>
// //         <Button1 />
// //         <Button1 />
// //         </>
// //     )
// // }

// // export default AppSetup;

// import {useState} from 'react';

// export default function AppSetup(){
//     const [count, setCount] = useState(0);

//     function addClick() {
//         setCount(count + 1);
//     }

//     function subClick() {
//         setCount(count - 1);
//     }

//     function resetClick (){
//         setCount(count = [0]);
//     }

//     return (
//         <>
//             <h1>Item Counter</h1>
//             <Button1 count={count} onClick={addClick}/>
//             <Button1 count={count} onClick={subClick}/>
//             <Button1 count={count} onClick={resetClick}/>
//         </>
//         );
// }

// function Button1(count, onClick){

//     return (
//         <h1>Current Count:{count}</h1>
//         );
// }


import { useState, FC } from 'react';

const AppSetup: FC = () => {
    const [count, setCount] = useState<number>(0);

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
            <Button1 count={count} onClick={addClick} />
            <Button1 count={count} onClick={subClick} />
            <Button1 count={count} onClick={resetClick} />
        </>
    );
}

interface Button1Props {
    count: number;
    onClick: () => void;
}

const Button1: FC<Button1Props> = ({ count, onClick }) => {
    return (
        <h1 onClick={onClick}>Current Count: {count}</h1>
    );
}

export default AppSetup;