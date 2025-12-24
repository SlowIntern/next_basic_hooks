"use client";
import Link from "next/link";
import React, { useRef } from "react";

export default function FocusInput() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [state, setState] = React.useState(0);

    const handleFocus = () => {
        inputRef.current?.focus(); // directly focus input without state
    };

    return (
        <div>
            <input ref={inputRef} type="text" placeholder="Type here..." />
            <button onClick={handleFocus}>Focus Input</button>
            <Link href="/useRef">to test redux</Link>
            
            <br></br>
            <p>State: {state}</p>
            <button onClick={() => {
                setState(state + 1);
            }}>Increment</button>
            <p>
                Ths is the differene between useref and usestate The useref can maintain its value after
                navigation also but the usestate will lost it ........
            </p>
        </div>
    );
}
