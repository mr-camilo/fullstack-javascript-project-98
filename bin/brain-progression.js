#!/usr/bin/env node

import { jugarPartida } from "../src/index.js";
import { instruccion, generarRonda } from "../src/games/progression.js"

jugarPartida(instruccion, generarRonda);