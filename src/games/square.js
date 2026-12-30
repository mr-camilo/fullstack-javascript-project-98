const MAX_ALEATORIO = 21;

export const instruccion = '¿Cuál es el cuadrado de este número?';

export const generarRonda = () => {
  const numero = Math.floor(Math.random() * MAX_ALEATORIO);
  const respuestaCorrecta = numero * numero;

  return { pregunta: numero, respuestaCorrecta: String(respuestaCorrecta) };
};
