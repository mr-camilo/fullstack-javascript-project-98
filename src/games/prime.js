const MAX_ALEATORIO = 99;

const esPrimo = (num) => {
  if (num <= 1) {
    return false;
  }

  const MAX_DIVISOR = Math.floor(Math.sqrt(num));

  for (let divisor = 2; divisor <= MAX_DIVISOR; divisor++) {
    if (num % divisor === 0) {
      return false;
    }
  }
  return true;
};

export const instruccion =
  'Responde "yes" si el número dado es primo. De lo contrario, responde "no".';

export const generarRonda = () => {
  const numAleatorio = Math.floor(Math.random() * MAX_ALEATORIO + 1);

  const respuestaCorrecta = esPrimo(numAleatorio) ? "yes" : "no";

  return { pregunta: numAleatorio, respuestaCorrecta };
};
