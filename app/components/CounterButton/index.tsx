import { useState } from "react";

export default function CounterButton({ name }: { name: string }) {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount((count) => count + 1)}>
            count is {count} - {name}
        </button>
    );
};