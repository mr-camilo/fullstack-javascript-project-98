const MAX_ALEATORIO = 70;
const MAX_PASO = 7;
const LONG_PROGRESION = 10;

const generarProgresion = (inicio, paso, longitud) => {
  const progresion = [];

  for (let index = 0; index < longitud; index++) {
    progresion[index] = inicio + paso * index;
  }

  return progresion;
};

export const instruccion = "¿Qué número falta en la progresión?";

export const generarRonda = () => {
  const inicioProgresion = Math.floor(Math.random() * MAX_ALEATORIO);
  const paso = Math.floor(Math.random() * MAX_PASO + 1);
  const indiceOculto = Math.floor(Math.random() * LONG_PROGRESION);
  let respuestaCorrecta;

  const progresion = generarProgresion(inicioProgresion, paso, LONG_PROGRESION);
  respuestaCorrecta = progresion[indiceOculto];
  progresion[indiceOculto] = "..";

  const pregunta = progresion.join(" ");

  return { pregunta, respuestaCorrecta: String(respuestaCorrecta) };
};
