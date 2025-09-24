import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function DragDropGame() {
    const alternativasIniciales = ['Hola', 'Adiós', 'Gracias', 'Por favor'];
    const respuestaCorrecta = 'Hola';

    const [empezarJuego, setEmpezarJuego] = useState(false); // controla si empezó el juego
    const [alternativas, setAlternativas] = useState(alternativasIniciales);
    const [respuesta, setRespuesta] = useState<string | null>(null);
    const [resultado, setResultado] = useState<'correcto' | 'incorrecto' | null>(null);
    const [intentos, setIntentos] = useState(0);

    const handleDrop = (alt: string) => {
        if (respuesta) {
            setAlternativas((prev) => [...prev, respuesta]);
        }
        setRespuesta(alt);
        setAlternativas((prev) => prev.filter((a) => a !== alt));
    };

    const verificarRespuesta = () => {
        if (!respuesta) return;
        setIntentos((i) => i + 1);
        if (respuesta === respuestaCorrecta) {
            setResultado('correcto');
        } else {
            setResultado('incorrecto');
        }
    };

    const puntos = respuesta === respuestaCorrecta ? 100 : 0;

    const Resultados = () => (
        <div className="mt-6 grid grid-cols-2 gap-6 text-lg">
            <Card className="border-none bg-indigo-800 shadow-xl">
                <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{intentos}</p>
                    <p className="text-indigo-200">Intentos</p>
                </CardContent>
            </Card>
            <Card className="border-none bg-indigo-800 shadow-xl">
                <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400">{puntos}</p>
                    <p className="text-indigo-200">Puntos</p>
                </CardContent>
            </Card>
        </div>
    );

    const reiniciarJuego = () => {
        setAlternativas(alternativasIniciales);
        setRespuesta(null);
        setResultado(null);
        setIntentos(0);
        setEmpezarJuego(false);
    };

    return (
        <AppLayout>
            <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
                {!empezarJuego ? (
                    <div className="space-y-6 text-center">
                        <h1 className="text-4xl font-bold drop-shadow-lg">✏️ Drag & Drop Quiz</h1>
                        <p className="mt-2 text-lg text-indigo-200">Encuentra la alternativa correcta antes de enviar tu respuesta.</p>
                        <Button
                            size="lg"
                            className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                            onClick={() => setEmpezarJuego(true)}
                        >
                            Comenzar
                        </Button>
                    </div>
                ) : (
                    <div className="w-full max-w-4xl space-y-10">
                        <h1 className="text-center text-4xl font-bold drop-shadow-lg">📝 Arrastra la Alternativa Correcta</h1>

                        <div className="flex flex-wrap justify-center gap-4">
                            {alternativas.map((alt, i) => (
                                <motion.div
                                    key={i}
                                    drag={resultado === null}
                                    dragSnapToOrigin
                                    whileDrag={{
                                        scale: 1.1,
                                        rotate: i % 2 === 0 ? 5 : -5,
                                        zIndex: 999,
                                        boxShadow: '0px 10px 25px rgba(0,0,0,0.5)',
                                    }}
                                    onDragEnd={(event, info) => {
                                        if (resultado !== null) return;
                                        const dropZone = document.getElementById('drop-zone');
                                        if (!dropZone) return;
                                        const rect = dropZone.getBoundingClientRect();
                                        const { x, y } = info.point;
                                        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                                            handleDrop(alt);
                                        }
                                    }}
                                    style={{ cursor: resultado === null ? 'grab' : 'not-allowed' }}
                                >
                                    <Card className={`bg-indigo-800 text-center shadow-lg ${resultado === null ? 'hover:bg-indigo-700' : ''}`}>
                                        <CardContent className="p-4 text-xl font-semibold text-yellow-300">{alt}</CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center">
                            <span className="text-xl font-semibold">¿Cómo se saluda? ➝</span>

                            <div
                                id="drop-zone"
                                className="flex h-20 w-60 items-center justify-center rounded-xl border-2 border-dashed border-yellow-300 bg-indigo-900 transition-all"
                            >
                                {respuesta ? (
                                    <span className="text-2xl font-bold text-yellow-400">{respuesta}</span>
                                ) : (
                                    <span className="text-indigo-300">Arrastra aquí</span>
                                )}
                            </div>
                        </div>

                        <div className="text-center">
                            {resultado === null && (
                                <Button
                                    onClick={verificarRespuesta}
                                    className="rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                >
                                    Enviar Respuesta
                                </Button>
                            )}
                        </div>

                        {resultado && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                                {resultado === 'correcto' ? (
                                    <span className="text-2xl font-bold text-green-400">🎉 ¡Correcto!</span>
                                ) : (
                                    <span className="text-2xl font-bold text-red-400">❌ Incorrecto</span>
                                )}
                                <Resultados />
                                <Button
                                    onClick={reiniciarJuego}
                                    className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                >
                                    Volver
                                </Button>
                            </motion.div>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
