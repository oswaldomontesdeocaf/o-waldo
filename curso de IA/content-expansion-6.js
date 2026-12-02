/* =========================================================
   EXPANSIÓN DE CONTENIDO — Lección 1.1.2 Vectores y matrices en Excel
   ========================================================= */

(function () {
  "use strict";

  const c = window.LESSON_CONTENT_A["1.1.2"];
  if (!c) return;

  c.concept = [
    "En Excel, una lista de números en una fila o columna es un vector. Una tabla con varias filas y columnas es una matriz. Estos no son solo formas de ordenar datos: son estructuras que puedes multiplicar y combinar con fórmulas como SUMAPRODUCTO y MMULT, sin repetir cálculos manuales fila por fila.",
    "El producto punto (SUMAPRODUCTO) multiplica elemento por elemento dos vectores y suma los resultados. Eso es exactamente lo que hace una neurona cuando combina entradas con pesos. MMULT extiende la idea a matrices, permitiendo transformaciones lineales sobre conjuntos enteros de datos de una vez.",
    "Entender vectores y matrices en Excel te da la base álgebral que necesitas antes de ver redes neuronales, sin necesidad de ecuaciones con símbolos griegos.",
    "Imagina que tienes una lista de precios y una lista de cantidades. El producto punto te da el costo total de una sola operación, sin escribir cada multiplicación a mano. Esa es la potencia del pensamiento matricial.",
    "Esta lección te muestra cómo trabajar con estas estructuras en Excel para que, cuando llegues a Python/NumPy, ya sepas qué significa un array o un array bidimensional.",
  ];

  c.mechanics = [
    "Vector: una fila o una columna de números.",
    "Matriz: tabla bidimensional con varias filas y columnas.",
    "SUMAPRODUCTO: producto punto entre dos vectores del mismo tamaño.",
    "MMULT: multiplicación de matrices para transformaciones lineales.",
    "Alineación de estructuras: filas y columnas deben coincidir para operar.",
  ];

  c.example = {
    title: "Producto punto de entrada y pesos",
    steps: [
      "En A2:A4 pon tres entradas (p. ej. 1, 2, 3).",
      "En B2:B4 pon tres pesos (p. ej. 0.5, 0.3, 0.2).",
      "En C2 escribe =SUMAPRODUCTO(A2:A4;B2:B4).",
      "El resultado es 1*0.5 + 2*0.3 + 3*0.2 = 1.7.",
      "Cambia cualquier entrada o peso y observa cómo cambia el producto punto.",
      "Compara con calcular cada multiplicación a mano: 1*0.5, 2*0.3, 3*0.2, luego sumar.",
    ],
    result: "Una celda que combina automáticamente entradas y pesos sin escribir cada multiplicación.",
  };

  c.exercise = {
    title: "Producto punto y transformación lineal",
    goal: "Usar SUMAPRODUCTO y MMULT para combinar vectores y matrices.",
    steps: [
      "Crea un vector de entrada en A2:A4 y un vector de pesos en B2:B4.",
      "En C2 calcula el producto punto con SUMAPRODUCTO.",
      "Crea una matriz pequeña en D2:F3 y un vector en G2:G4.",
      "Usa MMULT para multiplicar la matriz por el vector (fórmula matricial).",
      "Compara el resultado con un cálculo manual fila por fila.",
      "Escribe una frase sobre qué ventaja tiene usar SUMAPRODUCTO vs. calcular a mano.",
    ],
    deliverable: "Una hoja con un producto punto y una multiplicación matricial verificadas contra cálculo manual.",
  };

  c.lab = {
    title: "Hoja de ejercicios interactivos de producto punto y transformación lineal en celdas",
    excel: [
      "A2:A4: vector de entrada (p. ej. 1, 2, 3).",
      "B2:B4: vector de pesos (p. ej. 0.5, 0.3, 0.2).",
      "C2: =SUMAPRODUCTO(A2:A4;B2:B4).",
      "D2:F3: matriz 2x3 de ejemplo.",
      "G2:G4: vector de ejemplo.",
      "Usar MMULT para combinar matriz y vector.",
      "En H1 escribe una conclusión sobre qué representa el resultado.",
    ],
    colab: [
      "import numpy as np",
      "x = np.array([1, 2, 3])",
      "w = np.array([0.5, 0.3, 0.2])",
      "punto = np.dot(x, w)",
      "print(punto)",
      "M = np.array([[1,2,3],[4,5,6]])",
      "v = np.array([1,0,1])",
      "print(M @ v)",
    ],
  };

  c.evaluation = {
    question: "¿Qué representa un vector y qué representa una matriz en términos de filas y columnas, y para qué sirve SUMAPRODUCTO en este contexto?",
    options: [
      "Un vector es una tabla completa; una matriz es una sola celda; SUMAPRODUCTO suma todo.",
      "Vector = una fila o columna; matriz = tabla de varias filas y columnas; SUMAPRODUCTO calcula el producto punto entre vectores.",
      "Son lo mismo: ambos son tablas de números.",
      "SUMAPRODUCTO solo sirve para texto, no para números.",
    ],
    answer: 1,
    explanation: "Un vector es una dimensión (fila o columna), una matriz son dos dimensiones, y SUMAPRODUCTO combina dos vectores multiplicando elemento a elemento y sumando.",
  };

  c.resources = {
    readings: [
      { title: "Vectores y matrices en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Organizar datos como vectores y matrices." },
      { title: "SUMAPRODUCTO y MMULT", url: "https://support.microsoft.com/es-es/excel", note: "Funciones de producto punto y multiplicación matricial." },
      { title: "Álgebra lineal para IA", url: "https://www.khanacademy.org/math/algebra-home", note: "Conceptos de álgebra lineal aplicada a la IA." },
    ],
    videos: [
      { title: "SUMAPRODUCTO y MMULT Excel", url: "https://www.youtube.com/results?search_query=SUMAPRODUCTO+MMULT+excel+producto+punto+matrices", note: "Busca una demostración visual breve." },
      { title: "Producto punto vectores Excel", url: "https://www.youtube.com/results?search_query=producto+punto+vectores+excel+SUMAPRODUCTO", note: "Cómo calcular producto punto en Excel." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para SUMAPRODUCTO y MMULT." },
    ],
    sites: [
      { title: "NumPy arrays", url: "https://numpy.org/doc/stable/", note: "Equivalente de vectores y matrices en Python." },
    ],
  };

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-6.js cargado: lección 1.1.2 expandida"); }
})();
