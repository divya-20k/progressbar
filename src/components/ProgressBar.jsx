import { useEffect, useState, useRef } from "react";

export default function({ setComplete }) {
    const [value, setValue] = useState(0);
    const intervalRef = useRef();

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setValue(prevValue => {
                const newValue = prevValue + 1;
                if (newValue >= 100) {
                    clearInterval(intervalRef.current);
                    setComplete(true);
                    return 100;
                }
                return newValue;
            });
        }, 100);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [setComplete]);

    return (
        <div className="progress">
            <span style={{ color: value < 50 ? "black" : "white" }}>
                {value}%
            </span>
            <div style={{ width: `${value}%`}}></div>
        </div>
    );
}