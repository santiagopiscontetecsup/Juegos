import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { useState } from 'react';

type Pregunta = {
    pregunta: string;
    opciones: string[];
    correcta: string;
};

const MAX_PREGUNTAS = 6;
const COLORS = ['#FACC15', '#F87171', '#34D399', '#60A5FA', '#A78BFA', '#F472B6', '#FDBA74', '#4ADE80'];

const PREGUNTAS: Pregunta[] = [
    { pregunta: 'Capital de Francia', opciones: ['París', 'Madrid', 'Berlín', 'Roma'], correcta: 'París' },
    { pregunta: '2 + 2', opciones: ['3', '4', '5', '6'], correcta: '4' },
    { pregunta: 'Color del cielo', opciones: ['Rojo', 'Azul', 'Verde', 'Amarillo'], correcta: 'Azul' },
    { pregunta: 'Animal que ladra', opciones: ['Gato', 'Perro', 'Pato', 'Caballo'], correcta: 'Perro' },
    { pregunta: 'Planeta rojo', opciones: ['Marte', 'Venus', 'Júpiter', 'Saturno'], correcta: 'Marte' },
    {
        pregunta: 'Día de la independencia de EE.UU.',
        opciones: ['4 de julio', '1 de enero', '25 de diciembre', '31 de octubre'],
        correcta: '4 de julio',
    },
];

function getSectorPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
    const rad = (deg: number) => (Math.PI / 180) * deg;
    const x1 = cx + r * Math.cos(rad(startAngle));
    const y1 = cy + r * Math.sin(rad(startAngle));
    const x2 = cx + r * Math.cos(rad(endAngle));
    const y2 = cy + r * Math.sin(rad(endAngle));
    return [`M ${cx} ${cy}`, `L ${x1} ${y1}`, `A ${r} ${r} 0 0 1 ${x2} ${y2}`, 'Z'].join(' ');
}

// Truncar texto para el SVG
function truncateText(text: string, max: number) {
    return text.length > max ? text.slice(0, max - 2) + '…' : text;
}

export default function RuletaPreguntas() {
    const [started, setStarted] = useState(false);
    const [angle, setAngle] = useState(0);
    const [girando, setGirando] = useState(false);
    const [preguntaActual, setPreguntaActual] = useState<Pregunta | null>(null);
    const [preguntaIndexActual, setPreguntaIndexActual] = useState<number | null>(null);
    const [seleccionUsuario, setSeleccionUsuario] = useState<string | null>(null);
    const [resultado, setResultado] = useState<'correcto' | 'incorrecto' | null>(null);
    const [preguntasRestantes, setPreguntasRestantes] = useState<number[]>([]);
    const [finalizado, setFinalizado] = useState(false);
    const [mostrarGirar, setMostrarGirar] = useState(false);

    // Inicializa preguntasRestantes al comenzar
    const iniciarJuego = () => {
        setStarted(true);
        setPreguntasRestantes(
            Array(Math.min(PREGUNTAS.length, MAX_PREGUNTAS))
                .fill(0)
                .map((_, i) => i),
        );
        setAngle(0);
        setGirando(false);
        setPreguntaActual(null);
        setPreguntaIndexActual(null);
        setSeleccionUsuario(null);
        setResultado(null);
        setFinalizado(false);
        setMostrarGirar(false);
    };

    // Calcula el índice de la pregunta seleccionada
    const getPreguntaIndex = (finalAngle: number, preguntasEnRuleta: number[]) => {
        const sectorSize = 360 / preguntasEnRuleta.length;
        const normalized = ((finalAngle % 360) + 360) % 360;
        const idx = Math.floor(((normalized + sectorSize / 2) % 360) / sectorSize);
        return preguntasEnRuleta[idx];
    };

    const girarRuleta = () => {
        if (girando || finalizado || preguntaActual) return;
        const preguntasEnRuleta = preguntasRestantes;
        const randomAngle = 720 + Math.floor(Math.random() * 360);
        setGirando(true);
        setAngle((prev) => prev + randomAngle);

        setTimeout(() => {
            const finalAngle = (angle + randomAngle) % 360;
            const indexSeleccionado = getPreguntaIndex(finalAngle, preguntasEnRuleta);
            setPreguntaIndexActual(indexSeleccionado);
            setPreguntaActual(PREGUNTAS[indexSeleccionado]);
            setSeleccionUsuario(null);
            setResultado(null);
            setGirando(false);
            setMostrarGirar(false);
        }, 2200);
    };

    const manejarSeleccion = (opcion: string) => {
        if (!preguntaActual || preguntaIndexActual === null) return;
        setSeleccionUsuario(opcion);
        setResultado(opcion === preguntaActual.correcta ? 'correcto' : 'incorrecto');
        setMostrarGirar(true);
        // Elimina la pregunta respondida de la ruleta
        setPreguntasRestantes((prev) => prev.filter((idx) => idx !== preguntaIndexActual));
        // Finaliza si ya no quedan preguntas
        if (preguntasRestantes.length - 1 === 0) {
            setTimeout(() => setFinalizado(true), 1200);
        }
    };

    const siguienteGiro = () => {
        setPreguntaActual(null);
        setPreguntaIndexActual(null);
        setSeleccionUsuario(null);
        setResultado(null);
        setMostrarGirar(false);
    };

    const reiniciarJuego = () => {
        setStarted(false);
        setAngle(0);
        setGirando(false);
        setPreguntaActual(null);
        setPreguntaIndexActual(null);
        setSeleccionUsuario(null);
        setResultado(null);
        setPreguntasRestantes([]);
        setFinalizado(false);
        setMostrarGirar(false);
    };

    // Preguntas que quedan en la ruleta
    const preguntasEnRuleta = preguntasRestantes.map((idx) => PREGUNTAS[idx]);

    // Tamaño y fuente adaptativa para textos largos
    const getFontSize = (len: number) => {
        if (len > 22) return 11;
        if (len > 16) return 13;
        return 15;
    };

    return (
        <AppLayout>
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
                <div className="w-full max-w-5xl space-y-6 text-center">
                    {!started ? (
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center">
                            <h1 className="flex items-center justify-center gap-2 text-4xl font-bold drop-shadow-lg">
                                <span role="img" aria-label="ruleta">
                                    🎡
                                </span>{' '}
                                Ruleta de Preguntas
                            </h1>
                            <p className="mt-2 text-lg text-indigo-200">Gira la ruleta y responde todas las preguntas.</p>
                            <Button
                                size="lg"
                                className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                onClick={iniciarJuego}
                            >
                                Comenzar
                            </Button>
                        </motion.div>
                    ) : !finalizado ? (
                        <>
                            <h1 className="flex items-center justify-center gap-2 text-4xl font-bold drop-shadow-lg">
                                <span role="img" aria-label="ruleta">
                                    🎡
                                </span>{' '}
                                Ruleta de Preguntas
                            </h1>
                            <p className="mb-2 text-xl font-semibold">
                                Pregunta {PREGUNTAS.length - preguntasRestantes.length + (preguntaActual ? 1 : 0)}/
                                {Math.min(PREGUNTAS.length, MAX_PREGUNTAS)}
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-12 md:flex-row">
                                {/* Ruleta SVG Adaptativa */}
                                <div className="relative flex items-center justify-center">
                                    <motion.div
                                        animate={{ rotate: angle }}
                                        transition={{ duration: 2.2, ease: 'easeOut' }}
                                        className="h-72 w-72"
                                        style={{
                                            borderRadius: '50%',
                                            background: 'radial-gradient(circle at 60% 40%, #e0f2fe 60%, #38bdf8 100%)',
                                            border: '8px solid #38bdf8',
                                            boxShadow: '0 0 16px 0 #38bdf8, 0 0 0 4px #fff',
                                            overflow: 'hidden',
                                        }}
                                        onClick={girarRuleta}
                                    >
                                        <svg width="100%" height="100%" viewBox="0 0 300 300" className="absolute top-0 left-0">
                                            {preguntasEnRuleta.map((p, i) => {
                                                const sectorAngle = 360 / preguntasEnRuleta.length;
                                                const startAngle = i * sectorAngle - 90;
                                                const endAngle = (i + 1) * sectorAngle - 90;
                                                return (
                                                    <path
                                                        key={i}
                                                        d={getSectorPath(150, 150, 140, startAngle, endAngle)}
                                                        fill={COLORS[i % COLORS.length]}
                                                        stroke="#fff"
                                                        strokeWidth={2}
                                                    />
                                                );
                                            })}
                                            {preguntasEnRuleta.map((p, i) => {
                                                const sectorAngle = 360 / preguntasEnRuleta.length;
                                                const angle = (i + 0.5) * sectorAngle - 90;
                                                const rad = (Math.PI / 180) * angle;
                                                const x = 150 + Math.cos(rad) * 90;
                                                const y = 150 + Math.sin(rad) * 90;
                                                return (
                                                    <foreignObject
                                                        key={i}
                                                        x={x - 50}
                                                        y={y - 15}
                                                        width={100}
                                                        height={30}
                                                        style={{ pointerEvents: 'none' }}
                                                    >
                                                        <div
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 'bold',
                                                                fontSize: getFontSize(p.pregunta.length),
                                                                color: '#222',
                                                                fontFamily: 'Montserrat, Arial, sans-serif',
                                                                whiteSpace: 'nowrap',
                                                                overflow: 'hidden',
                                                                textOverflow: 'ellipsis',
                                                                transform: `rotate(${angle + 90}deg)`,
                                                            }}
                                                        >
                                                            {truncateText(p.pregunta, 28)}
                                                        </div>
                                                    </foreignObject>
                                                );
                                            })}
                                        </svg>
                                    </motion.div>
                                    {/* Puntero fijo */}
                                    <div className="absolute top-0 left-1/2 z-20 -mt-8 flex -translate-x-1/2 flex-col items-center">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-red-600 shadow-lg">
                                            <div className="h-3 w-3 rounded-full bg-white" />
                                        </div>
                                        <div className="mx-auto h-0 w-0 border-r-8 border-b-16 border-l-8 border-r-transparent border-b-red-600 border-l-transparent" />
                                    </div>
                                </div>
                                {/* Pregunta y opciones */}
                                {preguntaActual && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex w-full max-w-md flex-col gap-4"
                                    >
                                        <Card className="border-2 border-blue-400 bg-indigo-800 shadow-xl">
                                            <CardContent className="p-4 text-lg font-semibold">{preguntaActual.pregunta}</CardContent>
                                        </Card>
                                        <div className="flex flex-col gap-2">
                                            {preguntaActual.opciones.map((op) => (
                                                <button
                                                    key={op}
                                                    className={`rounded-xl px-4 py-2 font-semibold shadow-md transition-all ${
                                                        seleccionUsuario === op
                                                            ? op === preguntaActual.correcta
                                                                ? 'bg-green-400 text-black'
                                                                : 'bg-red-400 text-black'
                                                            : 'bg-indigo-700 text-white hover:bg-indigo-600'
                                                    }`}
                                                    onClick={() => manejarSeleccion(op)}
                                                    disabled={!!seleccionUsuario}
                                                >
                                                    {op}
                                                </button>
                                            ))}
                                        </div>
                                        {resultado && (
                                            <div className="mt-4 flex flex-col items-center gap-2">
                                                <p className="text-lg font-bold">{resultado === 'correcto' ? '✅ Correcto!' : '❌ Incorrecto'}</p>
                                                {mostrarGirar && (
                                                    <Button
                                                        size="lg"
                                                        className="rounded-xl bg-blue-400 px-6 py-2 text-lg font-bold text-white shadow-lg hover:bg-blue-500"
                                                        onClick={siguienteGiro}
                                                    >
                                                        Vuelve a girar la ruleta
                                                    </Button>
                                                )}
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </div>
                        </>
                    ) : (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                            <h1 className="text-4xl font-bold text-green-300 drop-shadow-lg">🎉 ¡Juego Finalizado!</h1>
                            <p className="text-xl">
                                Respondiste {MAX_PREGUNTAS - preguntasRestantes.length} de {Math.min(PREGUNTAS.length, MAX_PREGUNTAS)} correctamente.
                            </p>
                            <Button
                                size="lg"
                                className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
                                onClick={reiniciarJuego}
                            >
                                Jugar otra vez
                            </Button>
                        </motion.div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
