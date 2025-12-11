import { useState, useEffect } from 'react';

interface MockAPIResult<T> {
    data: T | null;
    isLoading: boolean;
    isError: boolean;
}

export function useMockAPI<T>(key: string, mockData: T, delay = 1000): MockAPIResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setData(mockData);
            setIsLoading(false);
        }, delay);

        return () => clearTimeout(timer);
    }, [key, mockData, delay]);

    return { data, isLoading, isError };
}
