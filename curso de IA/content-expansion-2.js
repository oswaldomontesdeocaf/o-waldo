/* =========================================================
   EXPANSIÓN DE CONTENIDO — Lección 0.2.1 Anatomía mecánica en celdas
   ========================================================= */

(function () {
  "use strict";

  const c = window.LESSON_CONTENT_A["0.2.1"];
  if (!c) return;

  c.concept = [
    "Un modelo de IA recibe entradas, aplica parámetros y devuelve una salida. Para entenderlo sin código, traduce cada uno de esos componentes a bloques visibles en Excel: una zona para las entradas (features), otra para los parámetros (pesos y sesgos), y una tercera para la salida esperada (target) y la predicción.",
    "Cuando todo está mezclado en una sola tabla, es imposible auditar qué está pasando. Separar en bloques limpios te permite cambiar un peso sin tocar los datos, y ver exactamente de dónde sale cada número. Es tu primer mapa mental del flujo de información en un modelo.",
    "Esta lección te enseña a organizar la hoja para que cualquier persona pueda revisar tus cálculos sin perder el hilo, igual que se lee un esquema de bloques en un informe técnico.",
    "La regla de oro es: una celda, una responsabilidad. No mezcles datos de entrada con parámetros ni con resultados en la misma celda. Si necesitas cambiar algo, sabrás exactamente dónde hacerlo sin romper el resto de la hoja.",
    "Este hábito de organización es la base de todo lo que viene después: regresiones, redes neuronales y backpropagation. Una hoja bien organizada es una hoja que puedes depurar en minutos, no en horas.",
  ];

  c.mechanics = [
    "Entradas (features): datos que alimentan el modelo.",
    "Parámetros (pesos y sesgos): valores internos que el modelo ajusta.",
    "Salidas (targets): valor real que el modelo intenta predecir.",
    "Bloques visibles: zonas separadas y claramente etiquetadas en la hoja.",
    "Una celda, una responsabilidad: no mezclar tipos de datos en una misma celda.",
  ];

  c.example = {
    title: "Anatomía de una hoja de predicción",
    steps: [
      "En A1:C1 escribe los encabezados: horas_estudio, dificultad, nota_real.",
      "En A2:A6 rellena 5 ejemplos de horas y dificultad.",
      "En B2:B6 rellena la nota real que obtuvo cada estudiante.",
      "En E1:E3 pon los parámetros: peso_horas, peso_dificultad, sesgo (valores iniciales 0.5, 0.3, 40).",
      "En C2 escribe la predicción: =A2*$E$2+B2*$E$3+$E$4 y arrástrala hasta C6.",
      "Cambia los valores en E2:E4 y observa cómo cambian las predicciones en C sin tocar los datos de A:B.",
    ],
    result: "Una hoja con datos de entrada en A:B, parámetros fijos en E, y predicción calculada en C.",
  };

  c.exercise = {
    title: "Construye tu primer bloque de modelo",
    goal: "Organizar una hoja con entradas, parámetros y salidas separados.",
    steps: [
      "Crea una hoja nueva llamada Modelo Base.",
      "En A1:C1 pon encabezados: entrada_1, entrada_2, salida_real.",
      "Rellena 6 filas con números cualquiera.",
      "En E1:E3 crea el bloque Parámetros con tres valores iniciales.",
      "En D2 escribe una fórmula que combine las dos entradas con los parámetros y arrástrala hasta D7.",
      "Cambia un parámetro en E y verifica que las predicciones en D se actualicen sin tocar A:B.",
    ],
    deliverable: "Una hoja con el bloque de datos en A:C, el bloque de parámetros en E y la columna de predicción en D.",
  };

  c.lab = {
    title: "Plantilla Excel base",
    excel: [
      "A1: \"PLANTILLA BASE — IA sin Caja Negra\".",
      "A3:C3 encabezados: entrada_1, entrada_2, salida_real.",
      "A4:C9 seis filas de datos numéricos.",
      "E1:E3 bloque PARÁMETROS: peso_1=0.5, peso_2=0.3, sesgo=40.",
      "D4: =A4*$E$2+B4*$E$3+$E$4, arrástrate hasta D9.",
      "Añade una fila 10 con tu nota: \"He separado datos de parámetros\".",
    ],
    colab: [],
  };

  c.evaluation = {
    question: "¿Por qué conviene separar en bloques visibles las entradas, los parámetros y las salidas de un modelo?",
    options: [
      "Porque así el archivo pesa menos.",
      "Porque hace cada cálculo auditable y permite cambiar un parámetro sin tocar los datos de entrada.",
      "Porque Excel obliga a separarlos obligatoriamente.",
      "Porque solo así se pueden hacer gráficos.",
    ],
    answer: 1,
    explanation: "Separar bloques evita que borres datos por error al editar un peso, y permite auditar cada paso del cálculo celda por celda.",
  };

  c.resources = {
    readings: [
      { title: "Anatomía de un modelo de ML", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Componentes de un modelo: entradas, parámetros, salidas." },
      { title: "Estructura de hojas de cálculo", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de organización en Excel." },
      { title: "Una celda, una responsabilidad", url: "https://support.microsoft.com/es-es/excel", note: "Principio de diseño de hojas auditables." },
    ],
    videos: [
      { title: "Entradas salidas y parámetros de un modelo", url: "https://www.youtube.com/results?search_query=entradas+parametros+salidas+modelo+machine+learning+excel", note: "Busca una explicación visual breve." },
      { title: "Organizar hojas de cálculo Excel", url: "https://www.youtube.com/results?search_query=organizar+hojas+de+calculo+excel+bloques+auditables", note: "Buenas prácticas visuales de estructura de hoja." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para organizar bloques de datos y parámetros." },
    ],
    sites: [
      { title: "Scikit-learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Referencia de componentes de modelos." },
    ],
  };

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-2.js cargado: lección 0.2.1 expandida"); }
})();
