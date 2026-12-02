/* =========================================================
   EXPANSIÓN DE CONTENIDO — Lección 1.1.1 Funciones aplicadas paso a paso
   ========================================================= */

(function () {
  "use strict";

  const c = window.LESSON_CONTENT_A["1.1.1"];
  if (!c) return;

  c.concept = [
    "Una función matemática no es más que una transformación: tomas un valor de entrada, aplicas una operación y obtienes una salida. En matemáticas se escribe x → f(x) → y, pero en una hoja de cálculo eso se vuelve una cadena de celdas: la celda de entrada, la celda con la operación y la celda con el resultado.",
    "Descomponer cálculos en pasos intermedios visibles es la clave para no perder el miedo a las fórmulas. En lugar de escribir una fórmula gigante e ilegible, creas varias celdas pequeñas, cada una con un paso del cálculo, y las encadenas. Así puedes auditar cada paso y corregir errores fácilmente.",
    "Esta lección traduce la notación abstracta a algo que puedes ver moverse en vivo: cambias la entrada y observas cómo se actualiza cada paso intermedio hasta la salida final.",
    "Piensa en una función como una receta de cocina: entran ingredientes (entrada), pasan por varios pasos (operaciones intermedias) y sale un plato (salida). En Excel, cada paso de la receta es una celda distinta que puedes revisar individualmente.",
    "Cuando domines este concepto, podrás desarmar cualquier fórmula compleja en pasos sencillos y entender qué hace cada parte, sin necesidad de ecuaciones con símbolos griegos.",
  ];

  c.mechanics = [
    "Función como transformación: entrada → operación → salida (x → f(x) → y).",
    "Descomposición en pasos intermedios visibles en celdas separadas.",
    "Encadenar celdas para construir cálculos complejos de forma auditable.",
    "Una celda, un paso: no mezclar varias operaciones en una sola fórmula.",
  ];

  c.example = {
    title: "Convertir Celsius a Fahrenheit paso a paso",
    steps: [
      "En A2 pon una temperatura en Celsius (p. ej. 25).",
      "En B2 escribe el paso 1: =A2*9 (multiplicar por 9).",
      "En C2 escribe el paso 2: =B2/5 (dividir entre 5).",
      "En D2 escribe el paso 3: =C2+32 (sumar 32).",
      "D2 es el resultado en Fahrenheit. Cambia A2 y observa cómo se actualiza toda la cadena.",
      "Prueba con 0 grados Celsius: debería dar 32 grados Fahrenheit.",
    ],
    result: "Una cadena de 4 celdas que convierte Celsius a Fahrenheit paso a paso, auditable celda por celda.",
  };

  c.exercise = {
    title: "Cadena de celdas: cálculo del impuesto",
    goal: "Descomponer un cálculo en pasos intermedios visibles.",
    steps: [
      "En A2 pon un precio base (p. ej. 100).",
      "En B2 calcula el impuesto: =A2*0.21.",
      "En C2 calcula el precio con impuesto: =A2+B2.",
      "En D2 calcula el descuento del 10%: =C2*0.10.",
      "En E2 calcula el precio final: =C2-D2.",
      "Cambia A2 y verifica que toda la cadena se actualice correctamente.",
      "Escribe una nota en F1 explicando qué representa cada celda de la cadena.",
    ],
    deliverable: "Una hoja con 5 celdas encadenadas (A2 a E2) que calculan precio final paso a paso.",
  };

  c.lab = {
    title: "Funciones aplicadas paso a paso en celdas",
    excel: [
      "A1: temperatura_Celsius.",
      "A2: valor de entrada (p. ej. 25).",
      "B1: paso1 (x*9).", "B2: =A2*9.",
      "C1: paso2 (/5).", "C2: =B2/5.",
      "D1: paso3 (+32).", "D2: =C2+32.",
      "E1: resultado_Fahrenheit.", "E2: =D2.",
    ],
    colab: [
      "celsius = 25",
      "paso1 = celsius * 9",
      "paso2 = paso1 / 5",
      "fahrenheit = paso2 + 32",
      "print(fahrenheit)",
    ],
  };

  c.evaluation = {
    question: "¿Cómo se lee una función matemática dentro de una hoja de cálculo?",
    options: [
      "Como una sola fórmula gigante que no se puede auditar.",
      "Como una cadena: valor de entrada → operación → valor de salida, con pasos intermedios en celdas propias.",
      "Solo se puede leer en Python, no en Excel.",
      "No tiene lectura posible en una hoja de cálculo.",
    ],
    answer: 1,
    explanation: "En Excel descompones la función en celdas pequeñas, cada una con un paso, formando una cadena auditable de entrada a salida.",
  };

  c.resources = {
    readings: [
      { title: "Funciones en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Referencia oficial de funciones y fórmulas." },
      { title: "Notación funcional x → f(x)", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:functions", note: "Introducción a funciones matemáticas." },
      { title: "Descomponer cálculos en pasos", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de fórmulas encadenadas." },
    ],
    videos: [
      { title: "Funciones paso a paso en Excel", url: "https://www.youtube.com/results?search_query=funciones+matematicas+excel+paso+a+paso+celdas", note: "Busca una explicación visual breve." },
      { title: "Cadena de celdas Excel calculo", url: "https://www.youtube.com/results?search_query=excel+celda+por+celda+calculo+paso+a+paso", note: "Cómo descomponer fórmulas complejas." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir cadenas de celdas." },
    ],
    sites: [
      { title: "Khan Academy - Funciones", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:functions", note: "Concepto de función matemática." },
    ],
  };

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-5.js cargado: lección 1.1.1 expandida"); }
})();
