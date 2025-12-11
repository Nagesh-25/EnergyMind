import { useEffect, useRef } from "react";

export function useMockWebSocket(
    callback: (data: { power: number; id?: string }) => void,
    intervalMs: number = 3000
) {
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate power fluctuation
            const randomPower = Math.floor(Math.random() * 200);
            callbackRef.current({ power: randomPower });
        }, intervalMs);
        return () => clearInterval(interval);
    }, [intervalMs]);
}
