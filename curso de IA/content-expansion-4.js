/* =========================================================
   EXPANSIÓN DE CONTENIDO — Lección 0.2.3 Lectura visual con gráficos y tablas
   ========================================================= */

(function () {
  "use strict";

  const c = window.LESSON_CONTENT_A["0.2.3"];
  if (!c) return;

  c.concept = [
    "Antes de ajustar cualquier modelo, debes mirar los datos. Un gráfico de dispersión te muestra de un vistazo si hay una tendencia, si los puntos se agrupan o si hay valores raros que distorsionan todo. Saltar este paso es como construir una casa sin revisar el terreno: puedes ajustar un modelo sobre datos rotos y no darte cuenta.",
    "En Excel, los gráficos de dispersión (scatter plots) colocan cada fila como un punto en un plano. Si los puntos suben de izquierda a derecha, hay correlación positiva; si forman una nube sin forma, no hay relación clara; si hay un punto lejos del resto, es un valor atípico que debes investigar.",
    "Esta lección te enseña a construir e interpretar estos gráficos, y a presentar tablas ordenadas y fáciles de leer para que cualquier persona pueda revisar tu trabajo.",
    "Una tabla bien presentada tiene encabezados claros, sin celdas vacías innecesarias y con los datos alineados. Si alguien más abre tu hoja, debe entender qué significan las columnas sin tener que preguntarte.",
    "El gráfico no reemplaza al cálculo, pero te da una intuición rápida: antes de correr una regresión, mira si los puntos se comportan como una línea o como una nube. Eso te ahorrará tiempo y errores.",
  ];

  c.mechanics = [
    "Gráfico de dispersión: un punto por fila, posición por dos variables numéricas.",
    "Tendencia: los puntos suben o bajan juntos.",
    "Agrupamiento: puntos que se juntan en zonas del plano.",
    "Valor atípico: punto alejado del resto que puede distorsionar el modelo.",
    "Tablas ordenadas: encabezados claros, sin celdas vacías innecesarias.",
  ];

  c.example = {
    title: "Horas de estudio vs. nota",
    steps: [
      "En A2:A11 pon horas de estudio (1 a 10).",
      "En B2:B11 pon notas aproximadas (50 a 95 con algo de ruido).",
      "Selecciona A1:B11 e inserta un gráfico de dispersión.",
      "Observa si los puntos suben de izquierda a derecha (correlación positiva).",
      "Busca puntos que se separen mucho de la nube: posibles valores atípicos.",
      "Añade títulos a los ejes y al gráfico para que quede autodescriptivo.",
    ],
    result: "Un gráfico de dispersión donde se aprecia la tendencia general y posibles valores raros.",
  };

  c.exercise = {
    title: "Diagnóstico visual de un dataset",
    goal: "Construir un gráfico de dispersión y detectar patrones y anomalías.",
    steps: [
      "Importa o crea un dataset con al menos 15 filas y dos columnas numéricas.",
      "Selecciona las dos columnas e inserta un gráfico de dispersión en Excel.",
      "Añade títulos a los ejes y al gráfico.",
      "Identifica: ¿hay tendencia? ¿hay agrupamientos? ¿hay valores atípicos?",
      "Escribe una conclusión de una línea debajo del gráfico.",
      "Cambia un valor a un extremo y observa cómo se mueve el punto en el gráfico.",
    ],
    deliverable: "Una hoja con el dataset, el gráfico de dispersión y una conclusión escrita.",
  };

  c.lab = {
    title: "Lectura visual con gráficos y tablas",
    excel: [
      "A1:B1 encabezados: variable_x, variable_y.",
      "A2:B16 al menos 15 filas de datos numéricos.",
      "Insertar > Gráfico de dispersión con los datos seleccionados.",
      "Añadir etiquetas de ejes y título.",
      "Escribir debajo: observaciones sobre tendencia y valores atípicos.",
      "Añadir una fila con un valor extremo y observar su posición en el gráfico.",
    ],
    colab: [],
  };

  c.evaluation = {
    question: "¿Qué te permite detectar un gráfico de dispersión antes de ajustar cualquier modelo?",
    options: [
      "Solo el valor exacto de cada fila.",
      "Tendencias, agrupaciones y valores atípicos de un vistazo.",
      "La fórmula óptima para predecir la salida.",
      "El número exacto de parámetros que necesita el modelo.",
    ],
    answer: 1,
    explanation: "El gráfico te da una intuición inmediata de la relación entre variables antes de hacer ningún cálculo formal.",
  };

  c.resources = {
    readings: [
      { title: "Gráficos de dispersión en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Cómo crear y formatear scatter plots en Excel." },
      { title: "Limpieza básica de presentación en tablas", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de tablas ordenadas." },
      { title: "Detectar valores atípicos visualmente", url: "https://www.khanacademy.org/math/statistics-probability", note: "Cómo identificar outliers en datos." },
    ],
    videos: [
      { title: "Grafico de dispersión Excel interpretar", url: "https://www.youtube.com/results?search_query=grafico+de+dispersi%C3%B3n+excel+interpretar+tendencia", note: "Busca una explicación visual de cómo leer scatter plots." },
      { title: "Valores atípicos en grafico de dispersion", url: "https://www.youtube.com/results?search_query=valores+atipicos+grafico+de+dispersion+excel", note: "Cómo identificar puntos raros visualmente." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir gráficos de dispersión." },
    ],
    sites: [
      { title: "Soporte Microsoft Excel gráficos", url: "https://support.microsoft.com/es-es/excel", note: "Guía oficial de gráficos en Excel." },
    ],
  };

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-4.js cargado: lección 0.2.3 expandida"); }
})();
