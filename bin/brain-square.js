#!/usr/bin/env node

import { jugarPartida } from "../src/index.js";
import { generarRonda, instruccion } from "../src/games/square.js";

jugarPartida(instruccion, generarRonda);
