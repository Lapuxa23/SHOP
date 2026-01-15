import { useRef, useState } from "react";

export default function Counter() {
    const countRef = useRef(0);
    const [, forceUpdate] = useState(0);

    const increment = () => {
        countRef.current += 1;
        forceUpdate(v => v + 1);
    };

    const decrement = () => {
        countRef.current -= 1;
        forceUpdate(v => v + 1);
    };

    return (
        <div>
            <h3>Счётчик</h3>

            <p>Значение: {countRef.current}</p>

            <button onClick={decrement}>-1</button>
            <button onClick={increment}>+1</button>
        </div>
    );
}
