/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 3.2 (Redes Multicapa y Forward Pass)
   Lecciones 3.2.1, 3.2.2, 3.2.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_B = window.LESSON_CONTENT_B || {};
  if (!window.LESSON_CONTENT_B["3.2.1"]) window.LESSON_CONTENT_B["3.2.1"] = {};
  if (!window.LESSON_CONTENT_B["3.2.2"]) window.LESSON_CONTENT_B["3.2.2"] = {};
  if (!window.LESSON_CONTENT_B["3.2.3"]) window.LESSON_CONTENT_B["3.2.3"] = {};

  /* ---------- 3.2.1 Arquitectura por capas ---------- */
  const c321 = window.LESSON_CONTENT_B["3.2.1"];
  if (c321) {
    c321.concept = [
      "Una red multicapa organiza neuronas en capas: entrada, ocultas y salida. La clave para no perderse al escalar es ordenar cada capa en bloques separados, con convenciones de color y estructura claras, para que las conexiones entre capas sean fáciles de auditar. Sin ese orden, las fórmulas se vuelven un caos imposible de revisar.",
      "En Excel puedes diseñar una red de 2 entradas, 3 neuronas ocultas y 1 salida con bloques bien definidos: entradas a la izquierda, pesos y sesgos de la capa oculta en el medio, y la salida a la derecha. Cada referencia entre capas se sigue visualmente sin fórmulas cruzadas.",
      "Esta lección te enseña a organizar una red por capas de forma auditable, sentando la base para entender cómo fluye la información hacia adelante (forward pass).",
      "Piensa en cada capa como un piso de un edificio: la entrada recibe la información del exterior, las capas ocultas la procesan en diferentes habitaciones, y la salida entrega el resultado final. Cada piso tiene su propia función y solo se comunica con el piso de abajo y el de arriba.",
      "Convenciones de color y nombres claros te permiten leer la hoja meses después y aún entender qué hace cada celda. Eso es lo que diferencia una hoja profesional de un desorden imposible de mantener.",
    ];
    c321.mechanics = [
      "Capas: entrada, ocultas y salida, organizadas en bloques separados.",
      "Convenciones de color y estructura para auditar conexiones entre capas.",
      "Evitar fórmulas cruzadas al escalar el tamaño de la red.",
      "Forward pass: información fluye de entrada a salida.",
    ];
    c321.example = {
      title: "Red 2 entradas → 3 ocultas → 1 salida",
      steps: [
        "Bloque Entrada: celdas A2:B2 con las 2 entradas.",
        "Bloque Capa Oculta: 3 neuronas, cada una con 2 pesos y un sesgo, en celdas separadas.",
        "Bloque Salida: 1 neurona que combina las 3 activaciones ocultas.",
        "Escribe fórmulas que conecten cada bloque con el siguiente, sin saltar bloques.",
        "Usa colores para diferenciar entradas, pesos ocultos y pesos de salida.",
      ],
      result: "Una hoja con 3 bloques diferenciados por color donde cada conexión entre capas es visible.",
    };
    c321.exercise = {
      title: "Organizar una red multicapa en Excel",
      goal: "Diseñar bloques de capas con convenciones visuales.",
      steps: [
        "Crea tres bloques en la hoja: Entrada, Oculta, Salida.",
        "En Entrada pon 2 celdas de datos.",
        "En Oculta pon 3 neuronas con sus pesos y sesgos, cada una bien separada.",
        "En Salida pon 1 neurona que combine las ocultas.",
        "Pinta cada bloque de un color diferente y escribe las fórmulas de conexión.",
      ],
      deliverable: "Una hoja con bloques de capas coloreados y fórmulas que conectan entrada → oculta → salida.",
    };
    c321.lab = {
      title: "Plantilla Red Multicapa Forward (2 → 3 → 1)",
      excel: [
        "Bloque Entrada: A2:B2.",
        "Bloque Oculta: 3 neuronas en C2:E4 con pesos y sesgos.",
        "Bloque Salida: F2 con la predicción final.",
        "Convención de color: entradas azul, ocultas verde, salida naranja.",
      ],
      colab: [
        "import numpy as np",
        "x = np.array([0.8, 0.3])",
        "w1 = np.array([[0.5,-0.4],[0.2,0.6],[-0.1,0.3]])",
        "b1 = np.array([0.1,-0.2,0.05])",
        "z1 = x @ w1 + b1",
        "a1 = 1/(1+np.exp(-z1))",
        "w2 = np.array([0.4,-0.3,0.2])",
        "b2 = 0.0",
        "z2 = a1 @ w2 + b2",
        "salida = 1/(1+np.exp(-z2))",
        "print('salida =', salida)",
      ],
    };
    c321.evaluation = {
      question: "¿Cómo evitas el caos de fórmulas al escalar una red en Excel?",
      options: [
        "Escribiendo todas las fórmulas en una sola celda gigante.",
        "Separando cada capa en bloques con colores consistentes y convenciones fijas.",
        "Usando solo una neurona por capa.",
        "No usando fórmulas, solo valores escritos a mano.",
      ],
      answer: 1,
      explanation: "Bloques separados con colores y convenciones fijas permiten seguir cada referencia entre capas sin perderse.",
    };
    c321.resources = {
      readings: [
        { title: "Redes multicapa y forward pass", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Arquitectura de capas y flujo de información." },
        { title: "Organizar datos en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de bloques y colores." },
        { title: "Forward pass explicado", url: "https://www.khanacademy.org/computing/computer-science/algorithms", note: "Flujo de datos en redes neuronales." },
      ],
      videos: [
        { title: "Red multicapa forward pass Excel", url: "https://www.youtube.com/results?search_query=red+multicapa+forward+pass+excel+capas+ocultas", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para organizar bloques de capas auditables." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de redes multicapa." },
      ],
    };
  }

  /* ---------- 3.2.2 El poder de la no linealidad ---------- */
  const c322 = window.LESSON_CONTENT_B["3.2.2"];
  if (c322) {
    c322.concept = [
      "Una red con varias capas pero sin activación no lineal equivale a una sola transformación lineal: apilar capas lineales no añade capacidad, porque la composición de funciones lineales sigue siendo lineal. La no linealidad es lo que permite que varias neuronas ocultas combinen regiones y construyan fronteras de decisión complejas.",
      "En Excel puedes comparar una red con y sin activación no lineal: con activación, la red aprende patrones como XOR; sin ella, colapsa a una recta aunque tenga muchas capas. Esta demostración es la clave para entender por qué las funciones de activación hacen posible el aprendizaje profundo.",
      "Sin no linealidad, por muchas capas que apiles, el modelo sigue siendo tan limitado como una sola neurona.",
      "Imagina que tienes varias lentes de aumento apiladas. Si todas son planas (sin curvatura), no importa cuántas pongas: el resultado es como tener una sola lente plana. Necesitas lentes con curvatura (no linealidad) para poder ver cosas que una sola lente no podría mostrar.",
    ];
    c322.mechanics = [
      "Sin activación no lineal, varias capas equivalen a una transformación lineal única.",
      "Con activación no lineal, las neuronas ocultas combinan regiones para formar fronteras complejas.",
      "La no linealidad es lo que permite el aprendizaje profundo.",
      "Simulación comparativa en Excel con y sin activación.",
    ];
    c322.example = {
      title: "Red con y sin activación no lineal",
      steps: [
        "Construye una red simple con 2 entradas, 1 capa oculta de 2 neuronas y 1 salida.",
        "Versión A: aplica sigmoide en las neuronas ocultas (con no linealidad).",
        "Versión B: no apliques ninguna activación en las ocultas (solo suma ponderada).",
        "Entrena ambas con el mismo dataset XOR y compara los resultados.",
        "Observa que la versión sin activación no resuelve XOR, mientras que la con sigmoide sí puede aproximarlo.",
      ],
      result: "Dos versiones de la red que demuestran por qué la no linealidad es imprescindible.",
    };
    c322.exercise = {
      title: "Comparar red con y sin activación",
      goal: "Ver por qué la no linealidad permite el aprendizaje profundo.",
      steps: [
        "Construye una red pequeña con una capa oculta de 2 neuronas.",
        "Crea dos versiones: una con sigmoide en la oculta, otra sin activación.",
        "Prueba ambas con el dataset XOR.",
        "Observa que solo la versión con activación puede separar las clases.",
        "Escribe una frase concluyendo por qué necesitas activación no lineal.",
      ],
      deliverable: "Una hoja con dos versiones de la red y una comparación escrita de sus resultados en XOR.",
    };
    c322.lab = {
      title: "Simulación comparativa con y sin activación no lineal",
      excel: [
        "Hoja A: red con sigmoide en capa oculta, probada en XOR.",
        "Hoja B: misma red sin activación en capa oculta, probada en XOR.",
        "Comparar resultados de predicción en ambas hojas.",
      ],
      colab: [
        "import numpy as np",
        "X = np.array([[0,0],[0,1],[1,0],[1,1]])",
        "y = np.array([0,1,1,0])",
        "w = np.random.rand(2,2); b = np.zeros(2)",
        "z = X @ w + b",
        "a_sig = 1/(1+np.exp(-z))",
        "a_lineal = z",
        "print('con sigmoide:', a_sig)",
        "print('sin activacion:', a_lineal)",
      ],
    };
    c322.evaluation = {
      question: "¿Qué pasaría si quitaras la activación no lineal de una red multicapa?",
      options: [
        "La red aprendería más rápido.",
        "La red se reduciría a una sola transformación lineal equivalente, perdiendo capacidad de modelar patrones complejos.",
        "La red solo funcionaría con datos lineales, lo cual es mejor.",
        "No pasaría nada; las capas seguirían siendo independientes.",
      ],
      answer: 1,
      explanation: "Sin activación no lineal, la composición de capas lineales sigue siendo lineal, equivalente a una sola capa, por lo que no puede modelar patrones como XOR.",
    };
    c322.resources = {
      readings: [
        { title: "Por qué la no linealidad es necesaria", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Rol de la activación en redes profundas." },
        { title: "Activaciones no lineales", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Sigmoide, tanh, ReLU." },
      ],
      videos: [
        { title: "Red sin activacion es lineal", url: "https://www.youtube.com/results?search_query=red+neuronal+sin+activacion+no+lineal+equivalente+a+una+capa", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para comparar redes con y sin activación." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de por qué se necesita no linealidad." },
      ],
    };
  }

  /* ---------- 3.2.3 Conteo de parámetros ---------- */
  const c323 = window.LESSON_CONTENT_B["3.2.3"];
  if (c323) {
    c323.concept = [
      "Contar parámetros es esencial para dimensionar una red: entre dos capas consecutivas, cada neurona de la capa anterior se conecta con cada neurona de la siguiente, más un sesgo por neurona. Si la entrada tiene 2 características y la oculta tiene 3 neuronas, hay 2×3=6 pesos y 3 sesgos, es decir, 9 parámetros solo entre esas dos capas.",
      "Tener demasiados parámetros para pocos datos provoca sobreparametrización: la red puede memorizar los ejemplos en vez de aprender el patrón general. Dimensionar con criterio significa equilibrar la capacidad de la red con la cantidad de datos disponibles.",
      "Esta lección te enseña a contar pesos y sesgos y a analizar el riesgo de una red demasiado grande para tu dataset.",
      "Imagina que tienes 10 ejemplos de entrenamiento y una red con 1000 parámetros. La red puede simplemente memorizar cada ejemplo individual sin aprender el patrón general. Es como un estudiante que se aprende las respuestas del examen de memoria sin entender el tema: obtiene 100 en el examen de práctica pero fracasa en el examen real.",
    ];
    c323.mechanics = [
      "Pesos entre capas: neuronas_entrada × neuronas_siguiente.",
      "Sesgos: uno por neurona de la capa de destino.",
      "Total de parámetros: pesos + sesgos.",
      "Riesgo de sobreparametrización con pocos datos.",
    ];
    c323.example = {
      title: "Contar parámetros entrada → oculta",
      steps: [
        "Entrada: 2 características.",
        "Capa oculta: 3 neuronas, cada una con su propio sesgo.",
        "Pesos: 2 entradas × 3 neuronas = 6 pesos.",
        "Sesgos: 1 por neurona oculta = 3 sesgos.",
        "Total entre esas dos capas: 6 + 3 = 9 parámetros.",
      ],
      result: "Un recuento claro de 6 pesos y 3 sesgos entre la entrada y la capa oculta.",
    };
    c323.exercise = {
      title: "Contar pesos y sesgos de una red",
      goal: "Calcular el total de parámetros entre dos capas.",
      steps: [
        "Define una capa de entrada con N características y una capa oculta con M neuronas.",
        "Calcula los pesos: N × M.",
        "Calcula los sesgos: M.",
        "Suma ambos para obtener el total de parámetros entre esas capas.",
        "Repite con otra configuración (p. ej. 3 entradas y 5 neuronas ocultas) y compara.",
      ],
      deliverable: "Una hoja con el cálculo de pesos, sesgos y total para dos configuraciones distintas.",
    };
    c323.lab = {
      title: "Calculadora de parámetros y checklist de validación",
      excel: [
        "Celdas de entrada: nº características y nº neuronas ocultas.",
        "Fórmula de pesos: =características*neuronas.",
        "Fórmula de sesgos: =neuronas.",
        "Fórmula de total: =pesos+sesgos.",
        "Checklist escrito: ¿los datos son suficientes para este número de parámetros?",
      ],
      colab: [
        "entradas = 2",
        "ocultas = 3",
        "pesos = entradas * ocultas",
        "sesgos = ocultas",
        "total = pesos + sesgos",
        "print('pesos:', pesos, 'sesgos:', sesgos, 'total:', total)",
      ],
    };
    c323.evaluation = {
      question: "Si tienes una capa de entrada con 2 características y una capa oculta con 3 neuronas (cada una con su propio sesgo), ¿cuántos pesos y cuántos sesgos hay entre la entrada y esa capa oculta?",
      options: [
        "2 pesos y 3 sesgos.",
        "6 pesos y 3 sesgos (total 9 parámetros).",
        "3 pesos y 2 sesgos.",
        "5 pesos y 5 sesgos.",
      ],
      answer: 1,
      explanation: "Son 2×3=6 pesos (cada una de las 2 entradas se conecta con cada una de las 3 neuronas) y 3 sesgos (uno por neurona oculta), en total 9 parámetros.",
    };
    c323.resources = {
      readings: [
        { title: "Conteo de parámetros en redes neuronales", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Cómo dimensionar capas." },
        { title: "Sobreparametrización", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Riesgo de demasiados parámetros." },
      ],
      videos: [
        { title: "Contar parametros red neuronal Excel", url: "https://www.youtube.com/results?search_query=contar+parametros+red+neuronal+pesos+sesgos+excel", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para contar pesos y sesgos." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de parámetros y sobreparametrización." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-12.js cargado: lecciones 3.2.1, 3.2.2, 3.2.3 expandidas"); }
})();
