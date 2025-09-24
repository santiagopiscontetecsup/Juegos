import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function shuffle<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
}

export default function MemoryGameDesktop() {
    const INITIAL_TIME = 10;
    const PAIRS_COUNT = 5;

    const [cards, setCards] = useState<string[]>([]);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(INITIAL_TIME);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [lost, setLost] = useState(false);

    const timerRef = useRef<number | null>(null);

    const cardBack = 'Logo';
    const symbolsPool = ['🂡', '🂱', '🃁', '🃑', '🂮', '🂾', '🃎', '🃞'];

    useEffect(() => {
        if (started && !finished && !lost) {
            if (timerRef.current) window.clearInterval(timerRef.current);
            timerRef.current = window.setInterval(() => {
                setTime((t) => {
                    if (t <= 1) {
                        if (timerRef.current) window.clearInterval(timerRef.current);
                        setLost(true);
                        return 0;
                    }
                    return t - 1;
                });
            }, 1000);
        }
        return () => {
            if (timerRef.current) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [started, finished, lost]);

    useEffect(() => {
        if (flipped.length === 2) {
            setMoves((m) => m + 1);
            const [first, second] = flipped;
            if (cards[first] === cards[second]) {
                setMatched((m) => [...m, first, second]);
                setFlipped([]);
            } else {
                const t = setTimeout(() => setFlipped([]), 1000);
                return () => clearTimeout(t);
            }
        }
    }, [flipped, cards]);

    useEffect(() => {
        if (started && cards.length > 0 && matched.length === cards.length) {
            if (timerRef.current) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
            }
            setFinished(true);
        }
    }, [matched, cards, started]);

    const startGame = () => {
        const selected = symbolsPool.slice(0, PAIRS_COUNT);
        const deck = shuffle([...selected, ...selected]);
        setCards(deck);
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setTime(INITIAL_TIME);
        setStarted(true);
        setFinished(false);
        setLost(false);
        if (timerRef.current) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60)
            .toString()
            .padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const points = Math.max(1000 - moves * 10 - (INITIAL_TIME - time), 100);

    const Resultados = () => (
        <div className="mt-6 grid grid-cols-3 gap-6 text-lg">
            <Card className="border-none bg-indigo-800 shadow-xl">
                <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{moves}</p>
                    <p className="text-indigo-200">Movimientos</p>
                </CardContent>
            </Card>
            <Card className="border-none bg-indigo-800 shadow-xl">
                <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{formatTime(time)}</p>
                    <p className="text-indigo-200">Tiempo restante</p>
                </CardContent>
            </Card>
            <Card className="border-none bg-indigo-800 shadow-xl">
                <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{points}</p>
                    <p className="text-indigo-200">Puntos</p>
                </CardContent>
            </Card>
        </div>
    );

    return (
        <AppLayout>
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
                <div className="w-full max-w-5xl">
                    {!started ? (
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center">
                            <h1 className="text-4xl font-bold drop-shadow-lg">🧠 Memory Match Game</h1>
                            <p className="mt-2 text-lg text-indigo-200">Encuentra todas las parejas antes de que acabe el tiempo.</p>
                            <Button
                                size="lg"
                                className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                onClick={startGame}
                            >
                                Comenzar
                            </Button>
                        </motion.div>
                    ) : finished || lost ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-center">
                            <h2 className={`text-4xl font-bold ${finished ? 'text-green-300' : 'text-red-400'}`}>
                                {finished ? '🎉 ¡Felicidades!' : '⏰ Se acabó el tiempo'}
                            </h2>
                            <p className="text-lg">{finished ? 'Terminaste el juego' : 'No alcanzaste a completar las parejas'}</p>

                            <Resultados />

                            <Button
                                size="lg"
                                className="mt-6 rounded-2xl bg-yellow-400 px-8 py-6 text-xl font-bold text-black shadow-xl hover:bg-yellow-500"
                                onClick={startGame}
                            >
                                Jugar otra vez
                            </Button>
                        </motion.div>
                    ) : (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <p className="text-xl font-semibold">
                                    ⏱️ {formatTime(time)} | 🌀 Movimientos: {moves}
                                </p>
                                <Button onClick={startGame} className="rounded-xl bg-red-500 px-6 py-2 text-white shadow-lg hover:bg-red-600">
                                    Reiniciar
                                </Button>
                            </div>

                            <div className="mx-auto max-w-3xl rounded-xl p-6 shadow-inner">
                                <motion.div
                                    className={`grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-4 md:grid-cols-5`}
                                    initial="hidden"
                                    animate="show"
                                    variants={{
                                        hidden: {},
                                        show: { transition: { staggerChildren: 0.15 } },
                                    }}
                                >
                                    {cards.map((card, index) => {
                                        const isFlipped = flipped.includes(index) || matched.includes(index);
                                        return (
                                            <motion.div
                                                key={index}
                                                variants={{
                                                    hidden: { opacity: 0, scale: 0.8 },
                                                    show: {
                                                        opacity: 1,
                                                        scale: 1,
                                                        transition: { type: 'spring', stiffness: 200 },
                                                    },
                                                }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => {
                                                    if (!flipped.includes(index) && !matched.includes(index) && flipped.length < 2) {
                                                        setFlipped((f) => [...f, index]);
                                                    }
                                                }}
                                            >
                                                <Card
                                                    className={`flex h-40 w-28 transform cursor-pointer items-center justify-center rounded-2xl text-4xl font-bold shadow-xl transition-all duration-500 ${
                                                        isFlipped
                                                            ? 'rotate-y-180 bg-yellow-400 text-black'
                                                            : 'bg-indigo-800 text-white hover:bg-indigo-700'
                                                    }`}
                                                >
                                                    <CardContent className="flex items-center justify-center p-0 text-sm">
                                                        {isFlipped ? card : cardBack}
                                                    </CardContent>
                                                </Card>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
