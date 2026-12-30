# Proyecto: Juegos mentales

# GitHub Actions

[![Node CI](https://github.com/mr-camilo/fullstack-javascript-project-98/actions/workflows/nodejs.yml/badge.svg)](https://github.com/mr-camilo/fullstack-javascript-project-98/actions)

#

[![hexlet-check](https://github.com/mr-camilo/fullstack-javascript-project-98/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/mr-camilo/fullstack-javascript-project-98/actions)

Sumérgete en el complejo ecosistema de JavaScript, aprende a configurar tu entorno de trabajo. Hazte amigo del linter (analizador de calidad de código) y del administrador de dependencias npm. Comprende las diferencias entre git y GitHub, trabaja con repositorios externos. Obtén experiencia en la construcción de la arquitectura de una aplicación completa y en la escritura de código limpio.

Proyecto de aprendizaje de Códica: https://app.codica.la/programs/fullstack-javascript
Así debería funcionar: https://asciinema.org/a/l40Lrk3midkLmNEOmgZErGnY7

## Stack

- JavaScript

## Instalación

<!-- Describa la instalación: clonación, dependencias, variables de entorno -->

Este proyecto consiste en el desarrollo de cinco juegos de consola utilizando Node.js. En estos juegos, el usuario debe responder correctamente las preguntas sugeridas para ganar. Los juegos incluidos son:

1. Calculadora: que consiste en resolver operaciones aritméticas sencillas.
2. Progresión: cuyo objetivo es encontrar el número faltante en una secuencia.
3. ¿Es par?: determina si un número dado es par o no.
4. Máximo común divisor: que consiste en obtener el máximo común divisor de dos números.
5. ¿Es primo?: que consiste en determinar si un número dado es primo o no.

Este proyecto requiere Node.js en su versión 18.18.2 (con npm incluido), Git y Make.

Para la clonación:

```bash
git clone https://github.com/mr-camilo/fullstack-javascript-project-98.git
cd fullstack-javascript-project-98
```

Para la instalación de dependencias:

```bash
make install
```

No se necesita configurar variables de entorno.

Luego de esto, comienza el juego.

## Uso

<!-- Agregue ejemplos de ejecución y una grabación de asciinema: esto es lo que miran los empleadores -->

Demo de modo de juego y visualización de victorias y derrotas del juego "Verificación de paridad": https://asciinema.org/a/euaUfWHM0omX7Xba
Demo de modo de juego y visualización de victorias y derrotas del juego "Operaciones aritméticas": https://asciinema.org/a/3RkEGFqWO6XaVXLw
Demo de modo de juego y visualización de victorias y derrotas del juego "Máximo común divisor (MCD)": https://asciinema.org/a/b7gzK07bhiLQHuod
Demo de modo de juego y visualización de victorias y derrotas del juego "Progresión aritmética": https://asciinema.org/a/WWAjuOQu7ib5ls1x
Demo de modo de juego y visualización de victorias y derrotas del juego "¿Es primo?": https://asciinema.org/a/8GLpZiFUXjWNbNFB
Demo de modo de juego y visualización de victorias y derrotas del juego "Cuadrado de un número": https://asciinema.org/a/cFYfSExYZzPIIYSL

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

[Códica](https://app.codica.la/) es una escuela de programación: programas de aprendizaje propios con práctica, apoyo de mentores y proyectos reales que quedan en su currículum. Este repositorio es uno de esos proyectos.
