import { useEffect, useState } from "react";

interface Props {
    label?: string;
}

export function TestLoading({ label = "Loading" }: Props) {
    const [dots, setDots] = useState("..");

    useEffect(() => {
        const interval = setInterval(() => {
            setDots((prev) => (prev.length >= 5 ? "." : prev + "."));
        }, 500);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div>
                {label}
                {dots}
            </div>
        </>
    );
}
