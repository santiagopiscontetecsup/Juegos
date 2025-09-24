import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const PAIRS = [
    { pregunta: 'Capital de Francia', respuesta: 'París' },
    { pregunta: '2 + 2', respuesta: '4' },
    { pregunta: 'Color del cielo', respuesta: 'Azul' },
    { pregunta: 'Animal que ladra', respuesta: 'Perro' },
    { pregunta: 'Planeta rojo', respuesta: 'Marte' },
];

function shuffle<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
}

type Match = { pregunta: number; respuesta: number };

export default function CoupleAsksGame() {
    const [empezar, setEmpezar] = useState(false);
    const [preguntas, setPreguntas] = useState<string[]>([]);
    const [respuestas, setRespuestas] = useState<string[]>([]);
    const [seleccionPregunta, setSeleccionPregunta] = useState<number | null>(null);
    const [seleccionRespuesta, setSeleccionRespuesta] = useState<number | null>(null);
    const [matched, setMatched] = useState<Match[]>([]);
    const [intentos, setIntentos] = useState(0);
    const [aciertos, setAciertos] = useState(0);
    const [finalizado, setFinalizado] = useState(false);
    const [tiempo, setTiempo] = useState(60);
    const [drawKey, setDrawKey] = useState(0);
    const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
    const [ropePos, setRopePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

    const preguntaRefs = useRef<HTMLDivElement[]>([]);
    const respuestaRefs = useRef<HTMLDivElement[]>([]);
    const preguntaCircleRefs = useRef<HTMLDivElement[]>([]);
    const respuestaCircleRefs = useRef<HTMLDivElement[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    const ropeSpeed = 0.2; // qué tan rápido sigue la cuerda

    // Inicializar juego
    useEffect(() => {
        if (empezar) {
            setPreguntas(shuffle(PAIRS.map((p) => p.pregunta)));
            setRespuestas(shuffle(PAIRS.map((p) => p.respuesta)));
            setMatched([]);
            setSeleccionPregunta(null);
            setSeleccionRespuesta(null);
            setIntentos(0);
            setAciertos(0);
            setFinalizado(false);
            setTiempo(60);
            setDrawKey(0);
        }
    }, [empezar]);

    // Manejo del tiempo
    useEffect(() => {
        if (!empezar || finalizado) return;
        const timer = setInterval(() => {
            setTiempo((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setFinalizado(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [empezar, finalizado]);

    // Emparejamiento
    useEffect(() => {
        if (
            seleccionPregunta !== null &&
            seleccionRespuesta !== null &&
            !matched.some((m) => m.pregunta === seleccionPregunta)
        ) {
            setIntentos((i) => i + 1);
            setMatched((m) => [...m, { pregunta: seleccionPregunta, respuesta: seleccionRespuesta }]);
            setTimeout(() => {
                setSeleccionPregunta(null);
                setSeleccionRespuesta(null);
                setDrawKey((k) => k + 1);
            }, 600);
        }
    }, [seleccionPregunta, seleccionRespuesta, matched]);

    // Finalizar cuando todos los pares estén emparejados
    useEffect(() => {
        if (matched.length === PAIRS.length && empezar) {
            setTimeout(() => setFinalizado(true), 600);
        }
    }, [matched.length, empezar]);

    // Seguimiento del mouse
    useEffect(() => {
        if (seleccionPregunta !== null && seleccionRespuesta === null) {
            const handleMouseMove = (e: MouseEvent) => {
                if (!containerRef.current) return;
                const rect = containerRef.current.getBoundingClientRect();
                setMousePos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            };
            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        } else {
            setMousePos(null);
        }
    }, [seleccionPregunta, seleccionRespuesta]);

    useEffect(() => {
        if (!mousePos) return;
        let anim = true;
        const update = () => {
            setRopePos((prev) => ({
                x: prev.x + (mousePos.x - prev.x) * ropeSpeed,
                y: prev.y + (mousePos.y - prev.y) * ropeSpeed,
            }));
            if (anim) requestAnimationFrame(update);
        };
        update();
        return () => {
            anim = false;
        };
    }, [mousePos]);

    const reiniciar = () => setEmpezar(false);

    // Calcular aciertos y errores al finalizar
    const resultado = (() => {
        let aciertos = 0;
        let errores = 0;
        matched.forEach(({ pregunta, respuesta }) => {
            const preguntaTxt = preguntas[pregunta];
            const respuestaTxt = respuestas[respuesta];
            if (PAIRS.some((p) => p.pregunta === preguntaTxt && p.respuesta === respuestaTxt)) {
                aciertos++;
            } else {
                errores++;
            }
        });
        return { aciertos, errores };
    })();

    return (
        <AppLayout>
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
                <div className="relative w-full max-w-5xl" ref={containerRef}>
                    {!empezar ? (
                        <div className="space-y-6 text-center">
                            <h1 className="text-4xl font-bold drop-shadow-lg">🔗 Empareja las preguntas y respuestas</h1>
                            <p className="mt-2 text-lg text-indigo-200">
                                Haz clic en una pregunta y luego en su respuesta correcta. ¡Empareja todos los pares!
                            </p>
                            <Button
                                size="lg"
                                className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                onClick={() => setEmpezar(true)}
                            >
                                Comenzar
                            </Button>
                        </div>
                    ) : finalizado ? (
                        <div className="space-y-6 text-center">
                            <h2 className="text-4xl font-bold text-green-300">🎉 ¡Juego Terminado!</h2>
                            <p className="text-xl">
                                Intentos: <span className="font-bold text-yellow-400">{intentos}</span>
                            </p>
                            <p className="text-xl">
                                Aciertos: <span className="font-bold text-green-400">{resultado.aciertos}</span>
                            </p>
                            <p className="text-xl">
                                Errores: <span className="font-bold text-red-400">{resultado.errores}</span>
                            </p>
                            <p className="text-xl">
                                Tiempo restante: <span className="font-bold text-yellow-400">{tiempo}s</span>
                            </p>
                            <Button
                                size="lg"
                                className="mt-6 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                onClick={reiniciar}
                            >
                                Volver
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-4 flex justify-between text-lg font-semibold text-indigo-200">
                                <div>Intentos: {intentos}</div>
                                <div>Tiempo: {tiempo}s</div>
                            </div>
                            <div className="relative flex flex-col justify-between gap-8 md:flex-row">
                                {/* Preguntas */}
                                <div className="flex flex-1 flex-col gap-4">
                                    <h2 className="mb-2 text-center text-xl font-bold">Preguntas</h2>
                                    {preguntas.map((preg, idx) => (
                                        <div key={preg} className="relative flex h-full items-center">
                                            <div
                                                ref={(el) => {
                                                    preguntaCircleRefs.current[idx] = el!;
                                                }}
                                                className={`absolute top-1/2 right-0 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-4 transition-all ${
                                                    matched.some((m) => m.pregunta === idx)
                                                        ? 'pointer-events-none border-gray-400 bg-gray-500 opacity-50'
                                                        : seleccionPregunta === idx
                                                          ? 'border-yellow-400 bg-yellow-300'
                                                          : 'border-indigo-400 bg-indigo-700 hover:border-yellow-400'
                                                } `}
                                                style={{ zIndex: 2 }}
                                                onClick={() => {
                                                    if (seleccionPregunta === null && !matched.some((m) => m.pregunta === idx)) {
                                                        setSeleccionPregunta(idx);
                                                        setDrawKey((k) => k + 1);
                                                        // Inicializa la punta de la cuerda en el círculo de la pregunta seleccionada
                                                        const preCircle = preguntaCircleRefs.current[idx];
                                                        const container = containerRef.current;
                                                        if (preCircle && container) {
                                                            const rectPre = preCircle.getBoundingClientRect();
                                                            const rectContainer = container.getBoundingClientRect();
                                                            const factor = 0.5;
                                                            const offsetY = -42;
                                                            const x = rectPre.left + rectPre.width * factor - rectContainer.left;
                                                            const y = rectPre.top + rectPre.height * factor - rectContainer.top + offsetY;
                                                            setRopePos({ x, y });
                                                        }
                                                    }
                                                }}
                                            />
                                            <motion.div
                                                ref={(el) => {
                                                    preguntaRefs.current[idx] = el!;
                                                }}
                                                whileTap={{ scale: 0.97 }}
                                                className="flex-1 pr-10"
                                            >
                                                <Card
                                                    className={`bg-indigo-800 text-white shadow-lg transition-all ${
                                                        matched.some((m) => m.pregunta === idx)
                                                            ? 'pointer-events-none opacity-50'
                                                            : 'hover:bg-indigo-700'
                                                    }`}
                                                >
                                                    <CardContent className="flex h-14 items-center p-4 text-lg font-semibold">{preg}</CardContent>
                                                </Card>
                                            </motion.div>
                                        </div>
                                    ))}
                                </div>

                                {/* Respuestas */}
                                <div className="flex flex-1 flex-col gap-4">
                                    <h2 className="mb-2 text-center text-xl font-bold">Respuestas</h2>
                                    {respuestas.map((resp, idx) => {
                                        const isMatched = matched.some((m) => m.respuesta === idx);
                                        return (
                                            <div key={resp} className="relative flex h-full items-center">
                                                <div
                                                    ref={(el) => {
                                                        respuestaCircleRefs.current[idx] = el!;
                                                    }}
                                                    className={`absolute top-1/2 left-0 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-4 transition-all ${
                                                        isMatched
                                                            ? 'pointer-events-none border-gray-400 bg-gray-500 opacity-50'
                                                            : seleccionRespuesta === idx
                                                              ? 'border-yellow-400 bg-yellow-300'
                                                              : 'border-indigo-400 bg-indigo-700 hover:border-yellow-400'
                                                    } `}
                                                    style={{ zIndex: 2 }}
                                                    onClick={() => {
                                                        if (seleccionPregunta !== null && seleccionRespuesta === null && !isMatched) {
                                                            setSeleccionRespuesta(idx);
                                                            setDrawKey((k) => k + 1);
                                                        }
                                                    }}
                                                />
                                                <motion.div
                                                    ref={(el) => {
                                                        respuestaRefs.current[idx] = el!;
                                                    }}
                                                    whileTap={{ scale: 0.97 }}
                                                    className="flex-1 pl-10"
                                                >
                                                    <Card
                                                        className={`bg-indigo-800 text-white shadow-lg transition-all ${
                                                            isMatched ? 'pointer-events-none opacity-50' : 'hover:bg-indigo-700'
                                                        }`}
                                                    >
                                                        <CardContent className="flex h-14 items-center p-4 text-lg font-semibold">{resp}</CardContent>
                                                    </Card>
                                                </motion.div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Líneas rojas */}
                                <svg key={drawKey} className="pointer-events-none absolute inset-0 z-50" style={{ width: '100%', height: '100%' }}>
                                    {matched.map((pair, i) => {
                                        const preCircle = preguntaCircleRefs.current[pair.pregunta];
                                        const resCircle = respuestaCircleRefs.current[pair.respuesta];
                                        if (!preCircle || !resCircle || !containerRef.current) return null;
                                        const rectPre = preCircle.getBoundingClientRect();
                                        const rectRes = resCircle.getBoundingClientRect();
                                        const rectContainer = containerRef.current.getBoundingClientRect();

                                        const factor = 0.5;
                                        const offsetY = -42;

                                        const x1 = rectPre.left + rectPre.width * factor - rectContainer.left;
                                        const y1 = rectPre.top + rectPre.height * factor - rectContainer.top + offsetY;

                                        const x2 = rectRes.left + rectRes.width * factor - rectContainer.left;
                                        const y2 = rectRes.top + rectRes.height * factor - rectContainer.top + offsetY;

                                        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38bdf8" strokeWidth={4} strokeLinecap="round" />;
                                    })}

                                    {seleccionPregunta !== null &&
                                        seleccionRespuesta === null &&
                                        mousePos &&
                                        (() => {
                                            const preCircle = preguntaCircleRefs.current[seleccionPregunta];
                                            if (!preCircle || !containerRef.current) return null;
                                            const rectPre = preCircle.getBoundingClientRect();
                                            const rectContainer = containerRef.current.getBoundingClientRect();

                                            const factor = 0.5;
                                            const offsetY = -42;

                                            const x1 = rectPre.left + rectPre.width * factor - rectContainer.left;
                                            const y1 = rectPre.top + rectPre.height * factor - rectContainer.top + offsetY;

                                            const x2 = ropePos.x;
                                            const y2 = ropePos.y;

                                            const mx = (x1 + x2) / 2;
                                            const my = (y1 + y2) / 2 + Math.max(3, Math.abs(x2 - x1) * 0.15);
                                            const path = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;

                                            return <path d={path} stroke="#38bdf8" strokeWidth={4} fill="none" strokeLinecap="round" />;
                                        })()}
                                </svg>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
