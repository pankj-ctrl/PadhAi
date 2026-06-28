import { useEffect, useState } from "react";

export default function usePomodoro(initialMinutes = 25) {

    const [seconds, setSeconds] = useState(initialMinutes * 60);

    const [running, setRunning] = useState(false);

    useEffect(() => {

        if (!running) return;

        const timer = setInterval(() => {

            setSeconds((prev) => {

                if (prev <= 1) {

                    clearInterval(timer);

                    setRunning(false);

                    return 0;

                }

                return prev - 1;

            });

        }, 1000);

        return () => clearInterval(timer);

    }, [running]);

    const reset = () => {

        setSeconds(initialMinutes * 60);

        setRunning(false);

    };

    return {

        seconds,

        running,

        setRunning,

        reset,

    };

}