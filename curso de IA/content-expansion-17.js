/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 6.1 (CNN y RNN)
   Lecciones 6.1.1, 6.1.2
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["6.1.1"]) window.LESSON_CONTENT_C["6.1.1"] = {};
  if (!window.LESSON_CONTENT_C["6.1.2"]) window.LESSON_CONTENT_C["6.1.2"] = {};

  /* ---------- 6.1.1 Redes Convolucionales ---------- */
  const c611 = window.LESSON_CONTENT_C["6.1.1"];
  if (c611) {
    c611.concept = [
      "Las redes convolucionales (CNN) procesan imágenes deslizando filtros o kernels sobre matrices de píxeles. Cada filtro resalta un patrón local: bordes, texturas o esquinas. Al ir profundizando en capas, la red combina patrones simples en características más complejas, hasta reconocer objetos completos.",
      "En Excel puedes verlo con una matriz pequeña de 5×5 y un kernel 3×3: deslizas el kernel sobre la imagen, multiplicas y sumas, y obtienes un mapa de características más pequeño. Esta operación es la base de la visión artificial moderna.",
      "Conectar las matrices del Nivel 1 con el reconocimiento visual te muestra que una imagen es solo números y que una CNN es una serie de operaciones matemáticas sobre esos números.",
      "Una imagen digital es básicamente una hoja de Excel gigante: cada celda es un píxel con un número (0 a 255 para escala de grises). Una CNN desliza un filtro pequeño sobre esa hoja y busca patrones. Es como pasar una lupa con un patrón específico sobre una foto y ver dónde coincide.",
      "Las capas más profundas de una CNN combinan patrones simples (bordes) en patrones complejos (ojos, orejas, ruedas), y finalmente en objetos completos (rostros, coches). Eso es el aprendizaje profundo en acción.",
    ];
    c611.mechanics = [
      "Filtros o kernels deslizándose sobre matrices de píxeles.",
      "Detección progresiva de patrones locales a características complejas.",
      "Matriz de imagen y matriz de kernel como estructuras numéricas.",
      "Mapa de características como salida de la convolución.",
    ];
    c611.example = {
      title: "Convolución manual en una imagen 5×5",
      steps: [
        "En Excel, crea una matriz 5×5 de píxeles (0 y 9).",
        "Crea un kernel 3×3 que resalte bordes (p. ej. -1 en bordes y 8 en el centro).",
        "Desliza el kernel sobre la imagen: en cada posición multiplica elemento a elemento y suma.",
        "Obtén una matriz de salida 3×3 (mapa de características).",
        "Observa dónde el resultado es positivo (bordes detectados) y dónde no.",
      ],
      result: "Un mapa de características 3×3 que resalta los bordes de la imagen original.",
    };
    c611.exercise = {
      title: "Aplicar un filtro de bordes a una imagen",
      goal: "Deslizar un kernel sobre una matriz y obtener un mapa de características.",
      steps: [
        "Crea una matriz 5×5 de píxeles con un objeto simple (p. ej. un cuadrado de 9 en medio de ceros).",
        "Define un kernel 3×3 de detección de bordes.",
        "Aplica la convolución manualmente en cada posición válida.",
        "Escribe el mapa de características resultante 3×3.",
        "Identifica en qué posiciones el filtro detectó bordes (valores altos).",
      ],
      deliverable: "Una hoja con la imagen 5×5, el kernel, el mapa 3×3 y la identificación de bordes detectados.",
    };
    c611.lab = {
      title: "Animación visual de convolución y cuaderno exploratorio de filtros",
      colab: [
        "import numpy as np",
        "imagen = np.array([[0,0,0,0,0],[0,9,9,9,0],[0,9,0,9,0],[0,9,9,9,0],[0,0,0,0,0]])",
        "kernel = np.array([[-1,-1,-1],[-1,8,-1],[-1,-1,-1]])",
        "salida = np.zeros((3,3))",
        "for i in range(3):",
        "    for j in range(3):",
        "        salida[i,j] = (imagen[i:i+3, j:j+3] * kernel).sum()",
        "print('Mapa de características:')",
        "print(salida)",
      ],
      excel: [
        "Matriz 5×5 de píxeles y kernel 3×3 con convolución manual.",
      ],
    };
    c611.evaluation = {
      question: "¿Qué hace un filtro o kernel al desplazarse sobre una matriz de píxeles en una red convolucional?",
      options: [
        "Borra la imagen por completo.",
        "Multiplica y combina una vecindad de píxeles para producir un valor, resaltando patrones locales como bordes o texturas.",
        "Solo cambia el color de la imagen.",
        "No hace nada; es solo decorativo.",
      ],
      answer: 1,
      explanation: "El kernel se desliza, multiplica elemento por elemento con la vecindad y suma, produciendo un valor que indica si ese patrón local está presente.",
    };
    c611.resources = {
      readings: [
        { title: "Redes convolucionales", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "CNN y procesamiento de imágenes." },
        { title: "Convolución en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Operaciones sobre matrices." },
      ],
      videos: [
        { title: "Red convolucional kernel filtro imagen", url: "https://www.youtube.com/results?search_query=red+convolucional+kernel+filtro+imagen+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para convolución manual en matrices pequeñas." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de convoluciones." },
      ],
    };
  }

  /* ---------- 6.1.2 Redes Recurrentes ---------- */
  const c612 = window.LESSON_CONTENT_C["6.1.2"];
  if (c612) {
    c612.concept = [
      "Las redes recurrentes (RNN) procesan secuencias paso a paso, manteniendo un estado oculto de memoria que se actualiza en cada elemento. Esto las hace adecuadas para texto o series de tiempo, donde el orden importa. Pero tienen un límite: al recordar secuencias largas, la información del pasado lejano se debilita (problema del gradiente desvaneciente).",
      "En Excel puedes verlo como una cadena de celdas donde cada celda recibe la entrada actual y el estado de la anterior, pasando la memoria hacia adelante. Esta secuencia es intuitiva pero difícil de paralelizar y de entrenar en secuencias muy largas.",
      "Entender este límite te prepara para valorar por qué aparecieron mecanismos como la atención y los Transformers.",
      "Una RNN es como leer un libro: lees una palabra a la vez y recuerdas lo que leíste antes para entender el contexto. Pero si el libro es muy largo, te olvidas de lo que pasó al principio. Eso es el gradiente desvaneciente.",
    ];
    c612.mechanics = [
      "Procesamiento secuencial elemento a elemento.",
      "Estado oculto de memoria que se actualiza en cada paso.",
      "Aplicaciones en series de tiempo y texto donde el orden importa.",
      "Límite al recordar información de secuencias largas (gradiente desvaneciente).",
    ];
    c612.example = {
      title: "Procesar una secuencia con memoria en Excel",
      steps: [
        "En A2:A6 pon una secuencia de números (p. ej. 1, 2, 3, 4, 5).",
        "En B2 pon el primer estado oculto (igual a la primera entrada).",
        "En B3 escribe la regla: =A3 + B2*0.5 (entrada actual más la mitad de la memoria anterior).",
        "Arrastra B3 hasta B6 para propagar la memoria a través de la secuencia.",
        "Observa cómo el valor final lleva información de todos los pasos anteriores, aunque diluida.",
      ],
      result: "Una cadena de celdas donde cada paso conserva una memoria diluida del pasado.",
    };
    c612.exercise = {
      title: "Simular una RNN en Excel",
      goal: "Procesar una secuencia con estado de memoria y observar el límite.",
      steps: [
        "Crea una columna con una secuencia de al menos 6 valores.",
        "Crea una columna de estado oculto que dependa del valor actual y del estado anterior.",
        "Arrastra la fórmula para propagar la memoria.",
        "Observa cómo el valor final depende de toda la secuencia, pero con menos peso al inicio.",
        "Escribe una frase sobre por qué esto se vuelve difícil con secuencias muy largas.",
      ],
      deliverable: "Una hoja con una secuencia, su columna de estado oculto y una observación sobre el límite de memoria.",
    };
    c612.lab = {
      title: "Esquema secuencial de recurrencia y ejemplo aplicado",
      colab: [
        "import numpy as np",
        "secuencia = np.array([1, 2, 3, 4, 5])",
        "estado = 0.0",
        "for x in secuencia:",
        "    estado = x + estado * 0.5",
        "    print('entrada:', x, 'estado:', estado)",
      ],
      excel: [
        "Columna de secuencia y columna de estado oculto con fórmula recurrente.",
      ],
    };
    c612.evaluation = {
      question: "¿Cuál es la principal limitación de una RNN con secuencias largas?",
      options: [
        "Que no puede procesar números.",
        "Que la memoria del pasado lejano se debilita y es difícil de paralelizar (gradiente desvaneciente).",
        "Que solo funciona con imágenes.",
        "Que no necesita estado oculto.",
      ],
      answer: 1,
      explanation: "En secuencias largas, la influencia del pasado lejano se diluye y el entrenamiento se vuelve difícil, por eso aparecen la atención y los Transformers.",
    };
    c612.resources = {
      readings: [
        { title: "Redes recurrentes (RNN)", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Procesamiento secuencial y memoria." },
        { title: "Gradiente desvaneciente", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Límite de las RNN en secuencias largas." },
      ],
      videos: [
        { title: "Red recurrente RNN memoria secuencial", url: "https://www.youtube.com/results?search_query=red+recurrente+RNN+memoria+secuencial+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular una secuencia con estado oculto." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de RNN y sus límites." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-17.js cargado: lecciones 6.1.1, 6.1.2 expandidas"); }
})();
