import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

type Pregunta = {
  pregunta: string;
  imagen?: string;
  alternativas: string[];
  respuestaCorrecta: string;
};

export default function DragDropGame() {
  const preguntas: Pregunta[] = [
    {
      pregunta: "¿Cómo se saluda en español?",
      imagen: "/image.png",
      alternativas: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
      respuestaCorrecta: 'Hola',
    },
    {
      pregunta: "¿Cuál es el color del cielo?",
      imagen: "/image.png",
      alternativas: ['Rojo', 'Azul', 'Verde', 'Amarillo'],
      respuestaCorrecta: 'Azul',
    },
  ];

  const [empezarJuego, setEmpezarJuego] = useState(false);
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuesta, setRespuesta] = useState<string | null>(null);
  const [resultado, setResultado] = useState<'correcto' | 'incorrecto' | null>(null);
  const [respuestasUsuario, setRespuestasUsuario] = useState<string[]>([]);
  const [resultadosUsuario, setResultadosUsuario] = useState<('correcto'|'incorrecto')[]>([]);
  const [tiempo, setTiempo] = useState(60);

  useEffect(() => {
    if (!empezarJuego || resultado) return;
    const timer = setInterval(() => {
      setTiempo((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleRespuesta(preguntas[preguntaActual].respuestaCorrecta); // fuerza incorrecto si se acaba el tiempo
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line
  }, [empezarJuego, resultado, preguntaActual]);

  const handleRespuesta = (alt: string) => {
    setRespuesta(alt);
    const esCorrecto = alt === preguntas[preguntaActual].respuestaCorrecta;
    setResultado(esCorrecto ? 'correcto' : 'incorrecto');
    setRespuestasUsuario((prev) => [...prev, alt]);
    setResultadosUsuario((prev) => [...prev, esCorrecto ? 'correcto' : 'incorrecto']);
    setTimeout(() => {
      siguientePregunta();
    }, 1000); // muestra correcto/incorrecto 1s y pasa a la siguiente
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

  const letras = ['a','b','c','d','e','f','g','h'];

  if (!empezarJuego) {
    return (
      <AppLayout>
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
          <div className="space-y-6 text-center">
            <h1 className="text-4xl font-bold drop-shadow-lg">✏️ ¿Qué harías si... ?</h1>
            <p className="mt-2 text-lg text-indigo-200">Encuentra la alternativa correcta antes de enviar tu respuesta.</p>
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

  // Si terminó el quiz
  if (preguntaActual >= preguntas.length) {
    return (
      <AppLayout>
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
          <h1 className="text-4xl font-bold mb-6">🎉 ¡Quiz Terminado!</h1>
          <p className="text-xl mb-4">Respuestas correctas: {resultadosUsuario.filter(r => r === 'correcto').length}</p>
          <p className="text-xl mb-6">Respuestas incorrectas: {resultadosUsuario.filter(r => r === 'incorrecto').length}</p>
          <p className="text-2xl font-bold text-yellow-400 mb-6">Puntos totales: {puntos}</p>

          <div className="w-full max-w-4xl space-y-4">
            {preguntas.map((p, idx) => (
              <Card key={idx} className="bg-indigo-800 shadow-lg">
                <CardContent>
                  <p className="font-semibold text-lg">{p.pregunta}</p>
                  <p>Respuesta correcta: <span className="text-green-400">{p.respuestaCorrecta}</span></p>
                  <p>Tu respuesta: <span className={respuestasUsuario[idx] === p.respuestaCorrecta ? 'text-green-400' : 'text-red-400'}>{respuestasUsuario[idx]}</span></p>
                </CardContent>
              </Card>
            ))}
          </div>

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
  const progreso = `${preguntaActual + 1}/${preguntas.length}`;

  // Agrupa alternativas en filas de 2 para mostrar siempre alineadas
  const alternativasEnFilas = [];
  for (let i = 0; i < pregunta.alternativas.length; i += 2) {
    alternativasEnFilas.push(pregunta.alternativas.slice(i, i + 2));
  }

  return (
    <AppLayout>
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-6 text-white">
        <div className="flex justify-between w-full max-w-4xl mb-4 text-lg font-semibold text-indigo-200">
          <div>Pregunta {progreso}</div>
          <div>Tiempo: {tiempo}s</div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-12 w-full max-w-4xl">
          {pregunta.imagen && (
            <div className="flex items-center justify-center md:justify-between w-full md:w-1/2">
              <img src={pregunta.imagen} alt="Imagen pregunta" className="w-64 rounded-lg shadow-lg mx-auto" />
            </div>
          )}
          <div className="flex flex-col gap-4 w-full md:w-1/2 justify-center">
            <h2 className="text-2xl font-bold mb-4 text-center">{pregunta.pregunta}</h2>
            <div className="flex flex-col gap-4 w-full">
              {alternativasEnFilas.map((fila, filaIdx) => (
                <div
                  key={filaIdx}
                  className={`flex w-full gap-4 ${fila.length === 2 ? 'justify-between' : 'justify-center'}`}
                >
                  {fila.map((alt, idx) => {
                    const index = filaIdx * 2 + idx;
                    return (
                      <motion.div
                        key={alt}
                        drag={resultado === null}
                        dragSnapToOrigin
                        whileDrag={{
                          scale: 1.05,
                          rotate: Math.random() > 0.5 ? 3 : -3,
                          zIndex: 999,
                          boxShadow: '0px 10px 20px rgba(0,0,0,0.4)',
                        }}
                        onClick={() => resultado === null && handleRespuesta(alt)}
                        style={{
                          cursor: resultado === null ? 'grab' : 'not-allowed',
                          flex: fila.length === 2 ? '1 1 48%' : '1 1 100%',
                          minWidth: 0,
                        }}
                      >
                        <Card className={`bg-indigo-800 text-center shadow-lg ${resultado === null ? 'hover:bg-indigo-700' : ''}`}>
                          <CardContent className="p-4 text-xl font-semibold text-yellow-300">{letras[index]}. {alt}</CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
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
    </AppLayout>
  );
}
