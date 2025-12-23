"use client";
import React, { useState, useEffect, useRef } from "react";

export default function PreviousValueExample() {
    const [count, setCount] = useState(0);
    const prevCountRef = useRef<number>(0);

    useEffect(() => {
        prevCountRef.current = count; // update previous value after render
    }, [count]);

    return (
        <div>
            <p>Current: {count}</p>
            <p>Previous: {prevCountRef.current}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}
