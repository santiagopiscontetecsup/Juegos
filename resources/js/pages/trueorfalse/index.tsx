import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { useState, useEffect } from 'react';

type Pregunta = {
  pregunta: string;
  imagen?: string;
  respuestaCorrecta: boolean;
};

export default function TrueOrFalseGame() {
const preguntas: Pregunta[] = [
    {
        pregunta: "¿La Tierra gira alrededor del Sol?",
        imagen: "/image.png",
        respuestaCorrecta: true,
    },
    {
        pregunta: "¿El agua hierve a 50 grados Celsius?",
        imagen: "/image.png",
        respuestaCorrecta: false,
    },
    {
        pregunta: "¿Los humanos tienen cinco sentidos principales?",
        imagen: "/image.png",
        respuestaCorrecta: true,
    },
    {
        pregunta: "¿Un año tiene 400 días?",
        imagen: "/image.png",
        respuestaCorrecta: false,
    },
    {
        pregunta: "¿El océano Pacífico es el más grande del mundo?",
        imagen: "/image.png",
        respuestaCorrecta: true,
    },
    {
        pregunta: "¿Los pingüinos pueden volar?",
        imagen: "/image.png",
        respuestaCorrecta: false,
    },
];

  const [empezarJuego, setEmpezarJuego] = useState(false);
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuesta, setRespuesta] = useState<boolean | null>(null);
  const [resultado, setResultado] = useState<'correcto' | 'incorrecto' | null>(null);
  const [respuestasUsuario, setRespuestasUsuario] = useState<boolean[]>([]);
  const [resultadosUsuario, setResultadosUsuario] = useState<('correcto'|'incorrecto')[]>([]);
  const [tiempo, setTiempo] = useState(60);

  useEffect(() => {
    if (!empezarJuego || resultado) return;
    const timer = setInterval(() => {
      setTiempo((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleRespuesta(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [empezarJuego, resultado, preguntaActual]);

  const handleRespuesta = (valor: boolean) => {
    setRespuesta(valor);
    const esCorrecto = valor === preguntas[preguntaActual].respuestaCorrecta;
    setResultado(esCorrecto ? 'correcto' : 'incorrecto');
    setRespuestasUsuario((prev) => [...prev, valor]);
    setResultadosUsuario((prev) => [...prev, esCorrecto ? 'correcto' : 'incorrecto']);
    setTimeout(() => {
      siguientePregunta();
    }, 1000);
  };

  const puntos = resultadosUsuario.filter(r => r === 'correcto').length * 100;

  const reiniciarJuego = () => {
    setEmpezarJuego(false);
    setPreguntaActual(0);
    setRespuesta(null);
    setResultado(null);
    setRespuestasUsuario([]);
    setResultadosUsuario([]);
    setTiempo(60);
  };

  const siguientePregunta = () => {
    setRespuesta(null);
    setResultado(null);
    setTiempo(60);
    setPreguntaActual((prev) => prev + 1);
  };

  const progreso = `${preguntaActual + 1}/${preguntas.length}`;
  const minutos = String(Math.floor(tiempo / 60)).padStart(2, '0');
  const segundos = String(tiempo % 60).padStart(2, '0');

  if (!empezarJuego) {
    return (
      <AppLayout>
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
          <div className="space-y-6 text-center">
            <h1 className="text-4xl font-bold drop-shadow-lg">🟢 Verdadero o Falso</h1>
            <p className="mt-2 text-lg text-indigo-200">Responde si la afirmación es verdadera o falsa.</p>
            <Button
              size="lg"
              className="mt-4 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
              onClick={() => setEmpezarJuego(true)}
            >
              Comenzar
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (preguntaActual >= preguntas.length) {
    return (
      <AppLayout>
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
          <h1 className="text-4xl font-bold mb-6">🎉 ¡Quiz Terminado!</h1>
          <p className="text-xl mb-4">Respuestas correctas: {resultadosUsuario.filter(r => r === 'correcto').length}</p>
          <p className="text-xl mb-6">Respuestas incorrectas: {resultadosUsuario.filter(r => r === 'incorrecto').length}</p>
          <p className="text-2xl font-bold text-yellow-400 mb-6">Puntos totales: {puntos}</p>
          <Button
            onClick={reiniciarJuego}
            className="mt-6 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-bold text-black shadow-lg hover:bg-yellow-500"
          >
            Volver
          </Button>
        </div>
      </AppLayout>
    );
  }

  const pregunta = preguntas[preguntaActual];

  return (
    <AppLayout>
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
        <div className="flex justify-between w-full max-w-4xl mb-4 text-lg font-semibold text-indigo-200">
          <div>Pregunta {progreso}</div>
          <div>Tiempo: {minutos}:{segundos}</div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-12 w-full max-w-4xl">
          {pregunta.imagen && (
            <div className="flex items-center justify-center md:justify-between w-full md:w-1/2">
              <img src={pregunta.imagen} alt="Imagen pregunta" className="w-64 rounded-lg shadow-lg mx-auto" />
            </div>
          )}
          <div className="flex flex-col gap-8 w-full md:w-1/2 justify-center">
            <h2 className="text-2xl font-bold mb-4 text-center">{pregunta.pregunta}</h2>
            <div className="flex gap-8 w-full justify-between">
              <Button
                className="flex-1 bg-green-500 hover:bg-green-600 text-white text-lg font-bold py-4 rounded-xl shadow-lg"
                disabled={resultado !== null}
                onClick={() => resultado === null && handleRespuesta(true)}
              >
                Verdadero
              </Button>
              <Button
                className="flex-1 bg-red-500 hover:bg-red-600 text-white text-lg font-bold py-4 rounded-xl shadow-lg"
                disabled={resultado !== null}
                onClick={() => resultado === null && handleRespuesta(false)}
              >
                Falso
              </Button>
            </div>
            {resultado && (
              <div className="mt-6 text-center">
                {resultado === 'correcto' ? (
                  <span className="text-2xl font-bold text-green-400">🎉 ¡Correcto!</span>
                ) : (
                  <span className="text-2xl font-bold text-red-400">❌ Incorrecto</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
