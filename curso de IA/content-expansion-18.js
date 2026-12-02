/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 6.2 (Atención y Transformers)
   Lecciones 6.2.1, 6.2.2
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["6.2.1"]) window.LESSON_CONTENT_C["6.2.1"] = {};
  if (!window.LESSON_CONTENT_C["6.2.2"]) window.LESSON_CONTENT_C["6.2.2"] = {};

  /* ---------- 6.2.1 Mecanismo de Atención ---------- */
  const c621 = window.LESSON_CONTENT_C["6.2.1"];
  if (c621) {
    c621.concept = [
      "El mecanismo de atención permite que un modelo relacione palabras a distancia sin depender de una cadena de pasos intermedios. Usa la analogía de buscar, coincidir y extraer información: cada token consulta a los demás, calcula qué tan relevantes son y pondera su información en consecuencia. Esto superó las limitaciones de las secuencias rígidas de las RNN.",
      "La atención es el núcleo de los modelos modernos de lenguaje: permite procesar secuencias con mucho más paralelismo y conectar tokens lejanos directamente. En resumen, cada palabra puede 'mirar' a cualquier otra de la frase, no solo a la vecina inmediata.",
      "Esta lección presenta la intuición de la atención para que entiendas por qué transformó el procesamiento del lenguaje natural.",
      "Imagina que estás leyendo una frase y necesitas entender a qué se refiere la palabra 'ella'. Miras hacia atrás en la frase para encontrar el sustantivo femenino al que se refiere. Eso es exactamente lo que hace la atención: cada palabra 'mira' a las otras para decidir cuáles son relevantes.",
      "La atención permite procesar toda la secuencia al mismo tiempo, no una palabra tras otra. Eso hace que el entrenamiento sea mucho más rápido y permita modelos mucho más grandes.",
    ];
    c621.mechanics = [
      "Intuición de cómo se pondera la relevancia entre tokens de una secuencia.",
      "Analogía de búsqueda, coincidencia y extracción de información.",
      "Relacionar palabras a distancia sin pasos intermedios.",
      "Base del mecanismo que permite el procesamiento paralelo.",
    ];
    c621.example = {
      title: "Atención en una frase corta",
      steps: [
        "Escribe una frase: 'El gato se sienta en la alfombra'.",
        "Para la palabra 'sienta', identifica a qué otras palabras están más relacionadas (gato, alfombra).",
        "Asigna pesos mayores a las palabras relevantes y menores a las irrelevantes (la, en).",
        "Calcula una representación ponderada de 'sienta' combinando las palabras según esos pesos.",
        "Observa que 'sienta' ahora lleva información de 'gato' y 'alfombra', aunque estén separadas.",
      ],
      result: "Una representación de una palabra que combina información de otras palabras lejanas según su relevancia.",
    };
    c621.exercise = {
      title: "Aplicar atención manual a una frase",
      goal: "Entender cómo se pondera la relevancia entre palabras.",
      steps: [
        "Escribe una frase corta de 5-6 palabras.",
        "Elige una palabra objetivo y anota qué otras palabras son más relevantes para ella.",
        "Asigna pesos (0 a 1) a cada palabra según su relevancia.",
        "Calcula una suma ponderada de las palabras usando esos pesos.",
        "Escribe una frase sobre qué información se transfiere a la palabra objetivo.",
      ],
      deliverable: "Una frase con pesos de atención asignados y una representación ponderada calculada a mano.",
    };
    c621.lab = {
      title: "Infografía del mecanismo de atención y cuaderno visual pequeño",
      colab: [
        "import numpy as np",
        "tokens = ['El','gato','se','sienta','en','la','alfombra']",
        "objetivo = 3  # 'sienta'",
        "relevancia = np.array([0.2, 0.6, 0.1, 1.0, 0.1, 0.1, 0.5])",
        "relevancia = relevancia / relevancia.sum()",
        "print('Pesos de atención para', tokens[objetivo], ':')",
        "for t, p in zip(tokens, relevancia):",
        "    print(t, round(p, 2))",
      ],
      excel: [],
    };
    c621.evaluation = {
      question: "¿Qué problema resuelve el mecanismo de atención frente al procesamiento estrictamente secuencial paso a paso en secuencias largas?",
      options: [
        "Que hace el procesamiento más lento.",
        "Que permite relacionar tokens lejanos directamente y procesar en paralelo, sin depender de una cadena de pasos intermedios.",
        "Que elimina la necesidad de tokens.",
        "Que solo funciona con inglés.",
      ],
      answer: 1,
      explanation: "La atención conecta cualquier par de tokens directamente, sin pasar por todos los intermedios, y permite paralelizar el procesamiento.",
    };
    c621.resources = {
      readings: [
        { title: "Mecanismo de atención", url: "https://jalammar.github.io/illustrated-transformer/", note: "Explicación visual ilustrada de la atención." },
        { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", note: "Paper original del Transformer (referencia avanzada)." },
      ],
      videos: [
        { title: "Mecanismo de atención explicado", url: "https://www.youtube.com/results?search_query=mecanismo+de+atencion+transformer+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar atención con NumPy." },
      ],
      sites: [
        { title: "Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Guía visual de atención y Transformer." },
      ],
    };
  }

  /* ---------- 6.2.2 Anatomía de un Transformer ---------- */
  const c622 = window.LESSON_CONTENT_C["6.2.2"];
  if (c622) {
    c622.concept = [
      "Un Transformer ensambla bloques de atención y capas de procesamiento para formar una arquitectura que procesa secuencias en paralelo, no paso a paso. Esto permitió escalar el entrenamiento y el procesamiento de texto a modelos mucho más grandes que las RNN. Cada bloque combina autoatención (cada token mira a todos los demás) y una red de procesamiento que refina la información.",
      "El mapa arquitectónico del Transformer es la base detrás de los sistemas modernos de lenguaje (GPT, BERT, etc.). Entender sus bloques te da el contexto para entender cómo se construyen los modelos de lenguaje a gran escala.",
      "Esta lección te da el mapa general sin perderse en ecuaciones complejas.",
      "Un Transformer es como una cadena de montaje donde cada estación (bloque) hace algo específico: una estación mira todas las palabras a la vez (atención), otra las refina (feed-forward), y así sucesivamente. Al final, tienes una representación muy rica del texto.",
    ];
    c622.mechanics = [
      "Bloques de atención y capas de procesamiento ensamblados en un Transformer.",
      "Procesamiento paralelo de secuencias, no paso a paso.",
      "Autoatención: cada token relaciona con todos los demás del bloque.",
      "Escalabilidad que permitió modelos grandes de lenguaje.",
    ];
    c622.example = {
      title: "Anatomía de un bloque Transformer",
      steps: [
        "Dibuja un bloque con entrada de tokens en la izquierda.",
        "Añade una capa de autoatención: cada token consulta a todos los demás.",
        "Añade una capa de procesamiento (feed-forward) que refina cada representación.",
        "Incluye conexiones residuales (suma de entrada y salida de cada sub-bloque).",
        "Anota que varios bloques apilados forman el Transformer completo.",
      ],
      result: "Un diagrama de bloques que muestra el flujo de información en un Transformer.",
    };
    c622.exercise = {
      title: "Dibujar la arquitectura de un Transformer",
      goal: "Entender el mapa general de bloques y flujo de información.",
      steps: [
        "Dibuja la entrada (secuencia de tokens) a la izquierda.",
        "Añade bloques repetidos: autoatención + procesamiento + conexiones residuales.",
        "Dibuja la salida a la derecha.",
        "Escribe qué hace cada bloque en una línea.",
        "Comenta por qué esta arquitectura permite paralelismo frente a una RNN.",
      ],
      deliverable: "Un diagrama dibujado o hecho en Excel con bloques de Transformer y una explicación escrita.",
    };
    c622.lab = {
      title: "Diagrama de arquitectura Transformer y guía de lectura",
      colab: [
        "print('Un bloque de Transformer contiene:')",
        "print('1. Autoatencion multi-cabeza')",
        "print('2. Capa de procesamiento (feed-forward)')",
        "print('3. Conexiones residuales y normalizacion')",
        "print('Varios bloques apilados forman el Transformer completo')",
      ],
      excel: [],
    };
    c622.evaluation = {
      question: "¿Por qué el Transformer fue clave para escalar modelos de lenguaje?",
      options: [
        "Porque usa más memoria que las RNN.",
        "Porque procesa toda la secuencia en paralelo y la atención conecta tokens lejanos con pocos pasos, permitiendo entrenar modelos mucho más grandes.",
        "Porque solo funciona con textos cortos.",
        "Porque no necesita atención.",
      ],
      answer: 1,
      explanation: "El procesamiento en paralelo y la atención directa entre tokens lejanos hacen que el Transformer sea eficiente y escalable a modelos muy grandes.",
    };
    c622.resources = {
      readings: [
        { title: "Arquitectura Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Diagrama ilustrado del Transformer." },
        { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", note: "Paper original (avanzado)." },
      ],
      videos: [
        { title: "Arquitectura Transformer explicada", url: "https://www.youtube.com/results?search_query=arquitectura+Transformer+explicada+atencion", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para experimentar con Transformers." },
      ],
      sites: [
        { title: "Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Guía visual del Transformer." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-18.js cargado: lecciones 6.2.1, 6.2.2 expandidas"); }
})();
