import { useEffect, useState } from 'react';

const quizDuration = 10 * 60 * 1000;

interface TimerProps {
    onTimeUp?: () => void;
    quizEndTime?: number;
}

export const Timer = ({ onTimeUp, quizEndTime }: TimerProps) => {
    const [timeLeft, setTimeLeft] = useState<string>("");

    useEffect(() => {
        const countDownDate = quizEndTime || Date.now() + quizDuration;

        const updateTimer = () => {
            const now = Date.now();

            const distance = countDownDate - now;
            if (distance < 0) {
                setTimeLeft("WAKTU HABIS!");

                if (onTimeUp) {
                    onTimeUp();
                }
                return false;
            }

            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const formatTime = (num: number) => num.toString().padStart(2, '0');
            setTimeLeft(`${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`);
            return true;
        };

        updateTimer();

        const x = setInterval(() => {
            const shouldContinue = updateTimer();
            if (!shouldContinue) {
                clearInterval(x);
            }
        }, 1000);

        return () => clearInterval(x);
    }, [onTimeUp, quizEndTime]);

    return (
        <div className='text-3xl font-bold text-center p-2 px-6 rounded-xl border shadow-xl/20 bg-[#bacada]'>
            Timer  <br />
            <span className={`${timeLeft === "WAKTU HABIS!" ? 'text-red-600' : 'text-blue-600'}`}>
                {timeLeft}
            </span>
        </div>
    );
}

