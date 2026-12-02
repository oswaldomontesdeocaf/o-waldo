/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 3 (La Neurona Artificial y Redes Multicapa)
   Lecciones 3.1.1, 3.1.2, 3.1.3
   ========================================================= */

(function () {
  "use strict";

  // Asegurar que los objetos base existan para las lecciones 3.x y 4.x en LESSON_CONTENT_B
  window.LESSON_CONTENT_B = window.LESSON_CONTENT_B || {};
  if (!window.LESSON_CONTENT_B["3.1.1"]) window.LESSON_CONTENT_B["3.1.1"] = {};
  if (!window.LESSON_CONTENT_B["3.1.2"]) window.LESSON_CONTENT_B["3.1.2"] = {};
  if (!window.LESSON_CONTENT_B["3.1.3"]) window.LESSON_CONTENT_B["3.1.3"] = {};

  /* ---------- 3.1.1 Estructura interna de una neurona artificial ---------- */
  const c311 = window.LESSON_CONTENT_B["3.1.1"];
  if (c311) {
    c311.concept = [
      "Una neurona artificial es la unidad básica de las redes neuronales. Recibe varias entradas, multiplica cada una por un peso, suma un sesgo y pasa el resultado por una función de activación. Esa suma ponderada más el sesgo se llama z, y la salida tras la activación es lo que la neurona 'dice'.",
      "Todo esto se puede desplegar en celdas de Excel: una columna para las entradas, otra para los pesos, una celda para el sesgo, una fórmula para z y otra para la activación. Así puedes auditar exactamente cómo la neurona combina sus entradas para decidir su salida.",
      "Entender una neurona es entender el bloque de construcción de toda red profunda. Todo lo que viene después son muchas neuronas conectadas entre sí.",
      "La neurona es como un juez que escucha a varios testigos (entradas). Cada testigo tiene una influencia distinta (peso). El juez suma todo lo que oyen (suma ponderada), añade su propia inclinación previa (sesgo) y luego decide si dice 'sí' o 'no' basándose en una regla interna (función de activación).",
      "Todo esto puede hacerse en celdas de Excel sin código alguno. Eso es lo que hace a este curso especial: ves el mecanismo interno en lugar de confiar en una librería negra.",
    ];
    c311.mechanics = [
      "Suma ponderada más sesgo: z = Σ(w·x) + b.",
      "Función de activación: transforma z en la salida de la neurona.",
      "Entradas multiplicadas por pesos, todas en celdas visibles y auditables.",
    ];
    c311.example = {
      title: "Una neurona con 2 entradas",
      steps: [
        "En A2:B2 pon dos entradas (p. ej. 0.8 y 0.3).",
        "En C2:D2 pon dos pesos (p. ej. 0.5 y -0.4).",
        "En E2 pon el sesgo (p. ej. 0.1).",
        "En F2 calcula z: =A2*C2+B2*D2+E2.",
        "En G2 calcula la activación sigmoide: \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-F2))`).",
        "Cambia los pesos o el sesgo y observa cómo cambia la salida.",
      ],
      result: "Una hoja donde z y la salida de la neurona se recalculan al cambiar cualquier peso o entrada.",
    };
    c311.exercise = {
      title: "Calcular la salida de una neurona",
      goal: "Desplegar z y la activación en celdas auditables.",
      steps: [
        "Crea una hoja con 3 entradas y sus 3 pesos correspondientes.",
        "Añade una celda para el sesgo.",
        "Escribe la fórmula de z sumando productos entrada×peso más sesgo.",
        "Aplica la sigmoide a z para obtener la salida.",
        "Cambia un peso y verifica que z y la salida se actualicen.",
      ],
      deliverable: "Una hoja con 3 entradas, 3 pesos, sesgo, z y salida sigmoide, todos en fórmulas de Excel.",
    };
    c311.lab = {
      title: "Esquema anatómico de la neurona artificial",
      excel: [
        "A2:B2: 2 entradas.",
        "C2:D2: 2 pesos.",
        "E2: sesgo (0.1).",
        "F2: z =A2*C2+B2*D2+E2.",
        "G2: salida \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-F2))`).",
      ],
      colab: [
        "import numpy as np",
        "x = np.array([0.8, 0.3])",
        "w = np.array([0.5, -0.4])",
        "b = 0.1",
        "z = np.dot(x, w) + b",
        "salida = 1/(1+np.exp(-z))",
        "print('z =', z)",
        "print('salida =', salida)",
      ],
    };
    c311.evaluation = {
      question: "¿Qué partes intervienen en el cálculo de una neurona artificial?",
      options: [
        "Solo las entradas y la salida; los pesos son opcionales.",
        "Entradas multiplicadas por pesos, más un sesgo (z), y después una función de activación para obtener la salida.",
        "Solo el sesgo y la activación; las entradas no importan.",
        "Una neurona no necesita sesgo, solo pesos y activación.",
      ],
      answer: 1,
      explanation: "z = Σ(w·x) + b combina entradas con pesos y sesgo; la activación transforma z en la salida final.",
    };
    c311.resources = {
      readings: [
        { title: "Neurona artificial", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual de cómo funciona una neurona." },
        { title: "Suma ponderada y sesgo", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Conceptos base de redes neuronales." },
      ],
      videos: [
        { title: "Neurona artificial explicada", url: "https://www.youtube.com/results?search_query=neurona+artificial+pesos+sesgo+activacion+excel", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para desplegar z y la activación en celdas." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual de la neurona artificial." },
      ],
    };
  }

  /* ---------- 3.1.2 Funciones de activación en comparación ---------- */
  const c312 = window.LESSON_CONTENT_B["3.1.2"];
  if (c312) {
    c312.concept = [
      "No todas las funciones de activación se comportan igual. La sigmoide comprime z entre 0 y 1, ideal para probabilidades, pero se satura en los extremos (su pendiente se acerca a cero y el aprendizaje se ralentiza). La tangente hiperbólica (tanh) comprime entre -1 y 1, centrada en cero, pero también satura. ReLU devuelve 0 para valores negativos y el valor mismo para positivos: es simple, no satura por el lado positivo, pero tiene pendiente nula en negativos.",
      "Elegir la activación adecuada depende del rango de tus datos y del problema. En Excel puedes graficar las tres lado a lado y ver exactamente qué ocurre cuando z crece o se vuelve negativo. Esta comparación visual es más útil que memorizar fórmulas.",
      "La saturación y la pendiente nula son problemas reales que afectan cómo aprende una red; verlos en una hoja te ayuda a evitarlos.",
      "Sigmoide es como una rampa que se aplana en los extremos: si z es muy grande o muy negativo, cambiarlo un poco casi no cambia la salida. Eso hace que el modelo 'olvide' cómo aprender en esas zonas. ReLU es como una llave de agua: está cerrada para negativos y abierta para positivos, sin punto medio.",
    ];
    c312.mechanics = [
      "Sigmoide: rango 0 a 1, se satura en extremos, pendiente casi cero ahí.",
      "tanh: rango -1 a 1, centrada en cero, también se satura.",
      "ReLU: 0 para negativos, identidad para positivos, pendiente nula en negativos.",
      "Comparación visual de los tres gráficos en Excel.",
    ];
    c312.example = {
      title: "Comparar Sigmoide, tanh y ReLU",
      steps: [
        "En A2:A11 pon valores de z de -5 a 5.",
        "En B2 pon la sigmoide: \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-A2))`) y arrástrala.",
        "En C2 pon tanh: =TANH(A2) y arrástrala.",
        "En D2 pon ReLU: =MAX(0,A2) y arrástrala.",
        "Insertar un gráfico de líneas con B, C y D para comparar las tres curvas.",
        "Observa cómo sigmoide y tanh se aplanan en los extremos, y ReLU es plana a la izquierda de cero.",
      ],
      result: "Un gráfico con tres curvas que muestra saturación y pendiente nula de cada activación.",
    };
    c312.exercise = {
      title: "Graficar y comparar activaciones",
      goal: "Ver visualmente cómo se comportan sigmoide, tanh y ReLU.",
      steps: [
        "Crea una columna con valores de z de -5 a 5.",
        "Calcula sigmoide, tanh y ReLU en tres columnas separadas.",
        "Inserta un gráfico de líneas con las tres curvas.",
        "Identifica dónde se satura cada una y dónde ReLU es plana.",
        "Escribe una frase sobre qué activación usarías para predicciones de probabilidad.",
      ],
      deliverable: "Una hoja con valores de z, tres columnas de activación y un gráfico comparativo.",
    };
    c312.lab = {
      title: "Hoja comparativa con gráficos de Sigmoide, tanh y ReLU",
      excel: [
        "A2:A11: valores de z de -5 a 5.",
        "B2:B11: sigmoide \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-A2))`).",
        "C2:C11: tanh =TANH(A2).",
        "D2:D11: ReLU =MAX(0,A2).",
        "Graficar líneas B, C, D contra A.",
      ],
      colab: [
        "import numpy as np",
        "import matplotlib.pyplot as plt",
        "z = np.linspace(-5, 5, 100)",
        "sig = 1/(1+np.exp(-z))",
        "tanh = np.tanh(z)",
        "relu = np.maximum(0, z)",
        "plt.plot(z, sig, label='sigmoide')",
        "plt.plot(z, tanh, label='tanh')",
        "plt.plot(z, relu, label='ReLU')",
        "plt.legend(); plt.show()",
      ],
    };
    c312.evaluation = {
      question: "¿Qué problema aparece cuando una función de activación satura?",
      options: [
        "La activación devuelve valores negativos siempre.",
        "La pendiente se acerca a cero y el aprendizaje se vuelve muy lento.",
        "La activación deja de funcionar en Excel.",
        "Solo afecta a ReLU, no a sigmoide ni tanh.",
      ],
      answer: 1,
      explanation: "Cuando satura, la pendiente es casi cero, así que los ajustes de pesos son mínimos y el aprendizaje casi se detiene.",
    };
    c312.resources = {
      readings: [
        { title: "Funciones de activación", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Sigmoide, tanh y ReLU explicadas." },
        { title: "ReLU y saturación", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Comportamiento de activaciones." },
      ],
      videos: [
        { title: "Sigmoide tanh ReLU comparacion", url: "https://www.youtube.com/results?search_query=sigmoide+tanh+ReLU+comparacion+activaciones+redes+neuronales", note: "Busca una comparación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para graficar y comparar activaciones." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de funciones de activación." },
      ],
    };
  }

  /* ---------- 3.1.3 Límites de una sola neurona y el problema XOR ---------- */
  const c313 = window.LESSON_CONTENT_B["3.1.3"];
  if (c313) {
    c313.concept = [
      "Una sola neurona puede separar datos que se dividen con una línea recta (separables linealmente), pero falla en problemas como XOR, donde las clases están entrelazadas de forma que ninguna recta las separa. Este es el límite exacto de una neurona aislada: solo produce fronteras de decisión lineales.",
      "En Excel puedes demostrarlo visualmente: intenta trazar una recta que separe los puntos de XOR y verás que es imposible. La solución es combinar varias neuronas en una capa oculta, cada una trazando su propia recta, y juntas forman una frontera compleja. Así nace la necesidad de redes multicapa.",
      "Esta lección te muestra por qué una neurona sola no basta y por qué necesitamos apilar unidades para resolver problemas no lineales.",
      "XOR es como un interruptor de dos vías: la luz se enciende si exactamente uno de los dos interruptores está encendido. No hay una línea recta que separe los estados (encendido, apagado) de (apagado, encendido) de (encendido, encendido) y (apagado, apagado). Necesitas dos rectas que se crucen, es decir, dos neuronas en una capa oculta.",
    ];
    c313.mechanics = [
      "Separabilidad lineal: datos que se dividen con una sola recta.",
      "Problema XOR: clases que no se pueden separar con una recta.",
      "Límite de una neurona: solo fronteras lineales.",
      "Solución: varias neuronas ocultas combinadas.",
    ];
    c313.example = {
      title: "Por qué una neurona no resuelve XOR",
      steps: [
        "En A2:C5 pon los 4 puntos de XOR: (0,0)->0, (0,1)->1, (1,0)->1, (1,1)->0.",
        "Inserta un gráfico de dispersión con los puntos.",
        "Intenta dibujar mentalmente una recta que separe los 0 de los 1: verás que es imposible.",
        "Anota que una sola neurona solo traza una frontera lineal.",
        "Concluye que se necesitan varias neuronas ocultas para resolver XOR.",
      ],
      result: "Un gráfico de XOR donde queda claro que ninguna recta separa las clases.",
    };
    c313.exercise = {
      title: "Demostrar el límite de una neurona",
      goal: "Ver gráficamente que XOR no es separable linealmente.",
      steps: [
        "Crea una hoja con los 4 puntos de XOR y sus etiquetas.",
        "Inserta un gráfico de dispersión coloreado por clase.",
        "Intenta trazar una recta divisoria y confirma que no puede separar ambos 1 de ambos 0.",
        "Escribe una frase explicando por qué una neurona sola falla aquí.",
        "Anota que se necesitan al menos dos neuronas en una capa oculta.",
      ],
      deliverable: "Una hoja con el dataset XOR, el gráfico y una conclusión escrita sobre la imposibilidad de una recta.",
    };
    c313.lab = {
      title: "Plantilla interactiva con dataset lineal y dataset XOR",
      excel: [
        "Hoja 1 Lineal: puntos separables con una recta y gráfico.",
        "Hoja 2 XOR: 4 puntos (0,0)->0, (0,1)->1, (1,0)->1, (1,1)->0 y gráfico.",
        "Intento de recta divisoria en cada hoja.",
      ],
      colab: [
        "import numpy as np",
        "xor_x = np.array([[0,0],[0,1],[1,0],[1,1]])",
        "xor_y = np.array([0,1,1,0])",
        "print('XOR entradas:')",
        "print(xor_x)",
        "print('XOR salidas:')",
        "print(xor_y)",
      ],
    };
    c313.evaluation = {
      question: "¿Por qué una sola neurona con activación estándar no logra resolver por sí misma el problema XOR?",
      options: [
        "Porque XOR tiene demasiados datos para una neurona.",
        "Porque una neurona solo traza una frontera lineal y las clases de XOR no son separables linealmente.",
        "Porque Excel no puede calcular XOR.",
        "Porque la activación estándar siempre devuelve 0 en XOR.",
      ],
      answer: 1,
      explanation: "Una sola neurona produce una frontera de decisión lineal; los puntos de XOR no se pueden separar con una sola recta, por eso se necesita una capa oculta con varias neuronas.",
    };
    c313.resources = {
      readings: [
        { title: "Problema XOR y redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Por qué se necesitan capas ocultas." },
        { title: "Separabilidad lineal", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Fronteras de decisión lineales." },
      ],
      videos: [
        { title: "Problema XOR una neurona no basta", url: "https://www.youtube.com/results?search_query=problema+XOR+una+neurona+no+basta+capa+oculta", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para graficar el dataset XOR." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización del problema XOR." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-11.js cargado: lecciones 3.1.1, 3.1.2, 3.1.3 expandidas"); }
})();
