window.LESSON_CONTENT_B = {};

LESSON_CONTENT_B["3.1.1"] = {
  concept: [
    "Una neurona artificial es la unidad básica de las redes neuronales. Recibe varias entradas, multiplica cada una por un peso, suma un sesgo y pasa el resultado por una función de activación. Esa suma ponderada más el sesgo se llama z, y la salida tras la activación es lo que la neurona \"dice\".",
    "Todo esto se puede desplegar en celdas de Excel: una columna para las entradas, otra para los pesos, una celda para el sesgo, una fórmula para z y otra para la activación. Así puedes auditar exactamente cómo la neurona combina sus entradas para decidir su salida.",
    "Entender una neurona es entender el bloque de construcción de toda red profunda. Todo lo que viene después son muchas neuronas conectadas entre sí.",
  ],
  mechanics: [
    "Suma ponderada más sesgo: z = Σ(w·x) + b.",
    "Función de activación: transforma z en la salida de la neurona.",
    "Entradas multiplicadas por pesos, todas en celdas visibles y auditables.",
  ],
  example: {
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
  },
  terms: [
    { term: "Neurona artificial", def: "Unidad básica que combina entradas, pesos, sesgo y una función de activación." },
    { term: "Suma ponderada (z)", def: "Resultado de multiplicar entradas por pesos y sumar el sesgo." },
    { term: "Peso", def: "Valor que determina cuánto contribuye cada entrada a la salida." },
    { term: "Sesgo (bias)", def: "Valor independiente que desplaza la activación de la neurona." },
    { term: "Activación", def: "Salida final de la neurona tras pasar z por una función de activación." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué partes intervienen en el cálculo de una neurona artificial?",
    options: [
      "Solo las entradas y la salida; los pesos son opcionales.",
      "Entradas multiplicadas por pesos, más un sesgo (z), y después una función de activación para obtener la salida.",
      "Solo el sesgo y la activación; las entradas no importan.",
      "Una neurona no necesita sesgo, solo pesos y activación.",
    ],
    answer: 1,
    explanation: "z = Σ(w·x) + b combina entradas con pesos y sesgo; la activación transforma z en la salida final.",
  },
  resources: {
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
  },
  visual: "neurona",
};

LESSON_CONTENT_B["3.1.2"] = {
  concept: [
    "No todas las funciones de activación se comportan igual. La sigmoide comprime z entre 0 y 1, ideal para probabilidades, pero se satura en los extremos (su pendiente se acerca a cero y el aprendizaje se ralentiza). La tangente hiperbólica (tanh) comprime entre -1 y 1, centrada en cero, pero también satura. ReLU devuelve 0 para valores negativos y el valor mismo para positivos: es simple, no satura por el lado positivo, pero tiene pendiente nula en negativos.",
    "Elegir la activación adecuada depende del rango de tus datos y del problema. En Excel puedes graficar las tres lado a lado y ver exactamente qué ocurre cuando z crece o se vuelve negativo. Esta comparación visual es más útil que memorizar fórmulas.",
    "La saturación y la pendiente nula son problemas reales que afectan cómo aprende una red; verlos en una hoja te ayuda a evitarlos.",
  ],
  mechanics: [
    "Sigmoide: rango 0 a 1, se satura en extremos, pendiente casi cero ahí.",
    "tanh: rango -1 a 1, centrada en cero, también se satura.",
    "ReLU: 0 para negativos, identidad para positivos, pendiente nula en negativos.",
    "Comparación visual de los tres gráficos en Excel.",
  ],
  example: {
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
  },
  terms: [
    { term: "Sigmoide", def: "Función de activación que comprime z entre 0 y 1; satura en extremos." },
    { term: "tanh", def: "Tangente hiperbólica; comprime z entre -1 y 1; centrada en cero." },
    { term: "ReLU", def: "Unidad lineal rectificada; devuelve 0 en negativos y z en positivos." },
    { term: "Saturación", def: "Zona donde la pendiente de la activación es casi cero y el aprendizaje se ralentiza." },
    { term: "Pendiente nula", def: "Región donde la activación no cambia al variar z (ReLU en negativos)." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué problema aparece cuando una función de activación satura?",
    options: [
      "La activación devuelve valores negativos siempre.",
      "La pendiente se acerca a cero y el aprendizaje se vuelve muy lento.",
      "La activación deja de funcionar en Excel.",
      "Solo afecta a ReLU, no a sigmoide ni tanh.",
    ],
    answer: 1,
    explanation: "Cuando satura, la pendiente es casi cero, así que los ajustes de pesos son mínimos y el aprendizaje casi se detiene.",
  },
  resources: {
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
  },
  visual: "activaciones",
};

LESSON_CONTENT_B["3.1.3"] = {
  concept: [
    "Una sola neurona puede separar datos que se dividen con una línea recta (separables linealmente), pero falla en problemas como XOR, donde las clases están entrelazadas de forma que ninguna recta las separa. Este es el límite exacto de una neurona aislada: solo produce fronteras de decisión lineales.",
    "En Excel puedes demostrarlo visualmente: intenta trazar una recta que separe los puntos de XOR y verás que es imposible. La solución es combinar varias neuronas en una capa oculta, cada una trazando su propia recta, y juntas forman una frontera compleja. Así nace la necesidad de redes multicapa.",
    "Esta lección te muestra por qué una neurona sola no basta y por qué necesitamos apilar unidades para resolver problemas no lineales.",
  ],
  mechanics: [
    "Separabilidad lineal: datos que se dividen con una sola recta.",
    "Problema XOR: clases que no se pueden separar con una recta.",
    "Límite de una neurona: solo fronteras lineales.",
    "Solución: varias neuronas ocultas combinadas.",
  ],
  example: {
    title: "Por qué una neurona no resuelve XOR",
    steps: [
      "En A2:C5 pon los 4 puntos de XOR: (0,0)->0, (0,1)->1, (1,0)->1, (1,1)->0.",
      "Inserta un gráfico de dispersión con los puntos.",
      "Intenta dibujar mentalmente una recta que separe los 0 de los 1: verás que es imposible.",
      "Anota que una sola neurona solo traza una frontera lineal.",
      "Concluye que se necesitan varias neuronas ocultas para resolver XOR.",
    ],
    result: "Un gráfico de XOR donde queda claro que ninguna recta separa las clases.",
  },
  terms: [
    { term: "Separabilidad lineal", def: "Capacidad de dividir dos clases con una única frontera recta." },
    { term: "Problema XOR", def: "Clasificación donde las clases están entrelazadas y no se separan con una recta." },
    { term: "Frontera de decisión", def: "Línea o superficie que separa las clases predichas por el modelo." },
    { term: "Neurona aislada", def: "Una sola unidad que solo puede aprender fronteras lineales." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué una sola neurona con activación estándar no logra resolver por sí misma el problema XOR?",
    options: [
      "Porque XOR tiene demasiados datos para una neurona.",
      "Porque una neurona solo traza una frontera lineal y las clases de XOR no son separables linealmente.",
      "Porque Excel no puede calcular XOR.",
      "Porque la activación estándar siempre devuelve 0 en XOR.",
    ],
    answer: 1,
    explanation: "Una sola neurona produce una frontera de decisión lineal; los puntos de XOR no se pueden separar con una sola recta, por eso se necesita una capa oculta con varias neuronas.",
  },
  resources: {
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
  },
  visual: "xor",
};

LESSON_CONTENT_B["3.2.1"] = {
  concept: [
    "Una red multicapa organiza neuronas en capas: entrada, ocultas y salida. La clave para no perderse al escalar es ordenar cada capa en bloques separados, con convenciones de color y estructura claras, para que las conexiones entre capas sean fáciles de auditar. Sin ese orden, las fórmulas se vuelven un caos imposible de revisar.",
    "En Excel puedes diseñar una red de 2 entradas, 3 neuronas ocultas y 1 salida con bloques bien definidos: entradas a la izquierda, pesos y sesgos de la capa oculta en el medio, y la salida a la derecha. Cada referencia entre capas se sigue visualmente sin fórmulas cruzadas.",
    "Esta lección te enseña a organizar una red por capas de forma auditable, sentando la base para entender cómo fluye la información hacia adelante (forward pass).",
  ],
  mechanics: [
    "Capas: entrada, ocultas y salida, organizadas en bloques separados.",
    "Convenciones de color y estructura para auditar conexiones entre capas.",
    "Evitar fórmulas cruzadas al escalar el tamaño de la red.",
    "Forward pass: información fluye de entrada a salida.",
  ],
  example: {
    title: "Red 2 entradas → 3 ocultas → 1 salida",
    steps: [
      "Bloque Entrada: celdas A2:B2 con las 2 entradas.",
      "Bloque Capa Oculta: 3 neuronas, cada una con 2 pesos y un sesgo, en celdas separadas.",
      "Bloque Salida: 1 neurona que combina las 3 activaciones ocultas.",
      "Escribe fórmulas que conecten cada bloque con el siguiente, sin saltar bloques.",
      "Usa colores para diferenciar entradas, pesos ocultos y pesos de salida.",
    ],
    result: "Una hoja con 3 bloques diferenciados por color donde cada conexión entre capas es visible.",
  },
  terms: [
    { term: "Capa de entrada", def: "Primera capa que recibe los datos iniciales." },
    { term: "Capa oculta", def: "Capa intermedia entre entrada y salida; puede haber varias." },
    { term: "Capa de salida", def: "Última capa que produce la predicción final." },
    { term: "Forward pass", def: "Flujo de información de la capa de entrada a la de salida." },
    { term: "Bloque auditables", def: "Zonas separadas de la hoja con un propósito claro para cada capa." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Cómo evitas el caos de fórmulas al escalar una red en Excel?",
    options: [
      "Escribiendo todas las fórmulas en una sola celda gigante.",
      "Separando cada capa en bloques con colores consistentes y convenciones fijas.",
      "Usando solo una neurona por capa.",
      "No usando fórmulas, solo valores escritos a mano.",
    ],
    answer: 1,
    explanation: "Bloques separados con colores y convenciones fijas permiten seguir cada referencia entre capas sin perderse.",
  },
  resources: {
    readings: [
      { title: "Redes multicapa y forward pass", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Arquitectura de capas y flujo de información." },
      { title: "Organizar datos en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de bloques y colores." },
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
  },
  visual: "matriz",
};

LESSON_CONTENT_B["3.2.2"] = {
  concept: [
    "Una red con varias capas pero sin activación no lineal equivale a una sola transformación lineal: apilar capas lineales no añade capacidad, porque la composición de funciones lineales sigue siendo lineal. La no linealidad es lo que permite que varias neuronas ocultas combinen regiones y construyan fronteras de decisión complejas.",
    "En Excel puedes comparar una red con y sin activación no lineal: con activación, la red aprende patrones como XOR; sin ella, colapsa a una recta aunque tenga muchas capas. Esta demostración es la clave para entender por qué las funciones de activación hacen posible el aprendizaje profundo.",
    "Sin no linealidad, por muchas capas que apiles, el modelo sigue siendo tan limitado como una sola neurona.",
  ],
  mechanics: [
    "Sin activación no lineal, varias capas equivalen a una transformación lineal única.",
    "Con activación no lineal, las neuronas ocultas combinan regiones para formar fronteras complejas.",
    "La no linealidad es lo que permite el aprendizaje profundo.",
    "Simulación comparativa en Excel con y sin activación.",
  ],
  example: {
    title: "Red con y sin activación no lineal",
    steps: [
      "Construye una red simple con 2 entradas, 1 capa oculta de 2 neuronas y 1 salida.",
      "Versión A: aplica sigmoide en las neuronas ocultas (con no linealidad).",
      "Versión B: no apliques ninguna activación en las ocultas (solo suma ponderada).",
      "Entrena ambas con el mismo dataset XOR y compara los resultados.",
      "Observa que la versión sin activación no resuelve XOR, mientras que la con sigmoide sí puede aproximarlo.",
    ],
    result: "Dos versiones de la red que demuestran por qué la no linealidad es imprescindible.",
  },
  terms: [
    { term: "No linealidad", def: "Propiedad que permite combinar regiones y formar fronteras de decisión complejas." },
    { term: "Activación no lineal", def: "Función como sigmoide, tanh o ReLU que introduce no linealidad en la red." },
    { term: "Colapso lineal", def: "Cuando varias capas sin activación equivalen a una sola transformación lineal." },
    { term: "Frontera de decisión compleja", def: "Límite entre clases que no es una simple recta." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué pasaría si quitaras la activación no lineal de una red multicapa?",
    options: [
      "La red aprendería más rápido.",
      "La red se reduciría a una sola transformación lineal equivalente, perdiendo capacidad de modelar patrones complejos.",
      "La red solo funcionaría con datos lineales, lo cual es mejor.",
      "No pasaría nada; las capas seguirían siendo independientes.",
    ],
    answer: 1,
    explanation: "Sin activación no lineal, la composición de capas lineales sigue siendo lineal, equivalente a una sola capa, por lo que no puede modelar patrones como XOR.",
  },
  resources: {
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
  },
  visual: "xor",
};

LESSON_CONTENT_B["3.2.3"] = {
  concept: [
    "Contar parámetros es esencial para dimensionar una red: entre dos capas consecutivas, cada neurona de la capa anterior se conecta con cada neurona de la siguiente, más un sesgo por neurona. Si la entrada tiene 2 características y la oculta tiene 3 neuronas, hay 2×3=6 pesos y 3 sesgos, es decir, 9 parámetros solo entre esas dos capas.",
    "Tener demasiados parámetros para pocos datos provoca sobreparametrización: la red puede memorizar los ejemplos en vez de aprender el patrón general. Dimensionar con criterio significa equilibrar la capacidad de la red con la cantidad de datos disponibles.",
    "Esta lección te enseña a contar pesos y sesgos y a analizar el riesgo de una red demasiado grande para tu dataset.",
  ],
  mechanics: [
    "Pesos entre capas: neuronas_entrada × neuronas_siguiente.",
    "Sesgos: uno por neurona de la capa de destino.",
    "Total de parámetros: pesos + sesgos.",
    "Riesgo de sobreparametrización con pocos datos.",
  ],
  example: {
    title: "Contar parámetros entrada → oculta",
    steps: [
      "Entrada: 2 características.",
      "Capa oculta: 3 neuronas, cada una con su propio sesgo.",
      "Pesos: 2 entradas × 3 neuronas = 6 pesos.",
      "Sesgos: 1 por neurona oculta = 3 sesgos.",
      "Total entre esas dos capas: 6 + 3 = 9 parámetros.",
    ],
    result: "Un recuento claro de 6 pesos y 3 sesgos entre la entrada y la capa oculta.",
  },
  terms: [
    { term: "Peso", def: "Parámetro de conexión entre una neurona de una capa y una de la siguiente." },
    { term: "Sesgo (bias)", def: "Parámetro independiente por neurona que desplaza la activación." },
    { term: "Sobreparametrización", def: "Demasiados parámetros para la cantidad de datos; riesgo de memorizar en vez de generalizar." },
    { term: "Dimensionar", def: "Elegir el tamaño de las capas según los datos disponibles." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "Si tienes una capa de entrada con 2 características y una capa oculta con 3 neuronas (cada una con su propio sesgo), ¿cuántos pesos y cuántos sesgos hay entre la entrada y esa capa oculta?",
    options: [
      "2 pesos y 3 sesgos.",
      "6 pesos y 3 sesgos (total 9 parámetros).",
      "3 pesos y 2 sesgos.",
      "5 pesos y 5 sesgos.",
    ],
    answer: 1,
    explanation: "Son 2×3=6 pesos (cada una de las 2 entradas se conecta con cada una de las 3 neuronas) y 3 sesgos (uno por neurona oculta), en total 9 parámetros.",
  },
  resources: {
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
  },
  visual: "matriz",
};

LESSON_CONTENT_B["4.1.1"] = {
  concept: [
    "La retropropagación (backward) es el sentido inverso del forward pass: en lugar de predecir, rastrea el error desde la salida hacia las capas anteriores para saber qué aportó cada peso. Es como distribuir la responsabilidad del error a través de las conexiones, para saber qué pesos deben cambiar y en qué dirección.",
    "En Excel puedes hacer este flujo hacia atrás con celdas intermedias claras, sin cálculo simbólico complejo. Cada conexión recibe una parte del error proporcional a su influencia, y así sabes exactamente qué ajustar para mejorar la predicción.",
    "Entender el backward es completar el ciclo de aprendizaje: forward predice, pérdida mide, backward reparte, y actualización corrige.",
  ],
  mechanics: [
    "Flujo inverso del error: desde la salida hacia las capas previas.",
    "Atribución de responsabilidad: cuánto influyó cada conexión en el error final.",
    "Sentido inverso al forward pass.",
    "Celdas intermedias para auditar cada paso del backward.",
  ],
  example: {
    title: "Repartir el error desde la salida hacia atrás",
    steps: [
      "En una hoja con forward pass ya calculado, pon el error final en una celda (predicción menos real).",
      "En la capa anterior, calcula cuánto contribuyó cada peso a ese error (error × activación de la neurona anterior).",
      "Repite hacia atrás hasta llegar a los pesos de la primera capa oculta.",
      "Observa que cada peso recibe una señal diferente según su influencia.",
      "Anota qué pesos deben aumentarse y cuáles disminuirse para reducir el error.",
    ],
    result: "Una hoja donde el error se reparte hacia atrás y cada peso recibe su parte de responsabilidad.",
  },
  terms: [
    { term: "Backward (retropropagación)", def: "Flujo inverso que reparte el error desde la salida hacia las capas anteriores." },
    { term: "Responsabilidad del error", def: "Cuánto influyó cada peso o conexión en el error final." },
    { term: "Forward pass", def: "Flujo de entrada a salida para hacer una predicción." },
    { term: "Celdas intermedias", def: "Celdas de Excel que almacenan los valores parciales del backward para auditoría." },
  ],
  exercise: {
    title: "Hacer backward manual en una red pequeña",
    goal: "Rastrear el error desde la salida hacia los pesos iniciales.",
    steps: [
      "Toma una red ya entrenada con forward pass calculado en Excel.",
      "Calcula el error final (predicción menos valor real).",
      "Para cada peso de la última capa, calcula su contribución al error.",
      "Repite el proceso hacia la capa anterior hasta llegar a la entrada.",
      "Escribe qué pesos aumentar o disminuir para reducir el error.",
    ],
    deliverable: "Una hoja con el error repartido hacia atrás y una lista de ajustes sugeridos por peso.",
  },
  lab: {
    title: "Diagrama de flujo bidireccional (Forward vs. Backward)",
    excel: [
      "Bloque Forward: entrada → oculta → salida con fórmulas hacia adelante.",
      "Bloque Backward: salida → oculta → entrada con fórmulas hacia atrás.",
      "Conexiones visuales que muestran el sentido inverso.",
    ],
    colab: [
      "import numpy as np",
      "x = np.array([0.8, 0.3])",
      "y_real = 1.0",
      "w = np.array([0.5, -0.4])",
      "b = 0.1",
      "z = np.dot(x, w) + b",
      "pred = 1/(1+np.exp(-z))",
      "error = pred - y_real",
      "dz = error * pred * (1 - pred)",
      "dw = dz * x",
      "print('error =', error)",
      "print('dw (gradiente) =', dw)",
    ],
  },
  evaluation: {
    question: "¿Cuál es el propósito del paso hacia atrás (backward) después de calcular la pérdida en una red neuronal?",
    options: [
      "Calcular una nueva predicción con los mismos pesos.",
      "Determinar cuánto contribuyó cada peso y sesgo al error, para obtener las señales que permiten actualizar los parámetros.",
      "Eliminar los datos de entrenamiento.",
      "Cambiar la arquitectura de la red automáticamente.",
    ],
    answer: 1,
    explanation: "El backward calcula la contribución de cada peso y sesgo al error final, dando las señales (gradientes) que guían la actualización de los parámetros.",
  },
  resources: {
    readings: [
      { title: "Retropropagación (backpropagation)", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual del backward." },
      { title: "Regla de la cadena", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Base matemática del backward." },
    ],
    videos: [
      { title: "Retropropagacion hacia atras Excel", url: "https://www.youtube.com/results?search_query=retropropagacion+hacia+atras+backpropagation+excel+error+peso", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para hacer backward con celdas intermedias." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de la retropropagación." },
    ],
  },
  visual: "backprop",
};

LESSON_CONTENT_B["4.1.2"] = {
  concept: [
    "La regla de la cadena suena compleja, pero en la práctica es solo encadenar cambios: cómo un peso temprano afecta una activación intermedia, cómo esa afecta la siguiente, y cómo la última afecta el error final. Multiplicar esas sensibilidades paso a paso, a través de celdas intermedias claras, permite ajustar pesos ocultos sin fórmulas simbólicas complicadas.",
    "En Excel, cada celda intermedia guarda un factor del encadenamiento. Puedes ver exactamente cómo una variación en un peso oculto llega hasta el cambio en la pérdida, pasando por cada capa. Esto desmitifica la retropropagación y la convierte en un cálculo mecánico que puedes auditar celda por celda.",
    "Entender este encadenamiento es lo que te permite confiar en el backward antes de automatizarlo con código.",
  ],
  mechanics: [
    "Encadenamiento de sensibilidades a través de celdas intermedias.",
    "Conexión entre un peso oculto y el cambio en la pérdida final.",
    "Regla de la cadena como multiplicación de factores paso a paso.",
    "Ajuste de pesos ocultos sin cálculo simbólico complejo.",
  ],
  example: {
    title: "Encadenar cambios de un peso oculto hasta el error",
    steps: [
      "En una red con entrada → oculta → salida, pon un peso oculto en una celda (p. ej. w1 = 0.5).",
      "Calcula cómo w1 afecta a la activación de su neurona oculta (celda intermedia 1).",
      "Calcula cómo esa activación afecta a la salida (celda intermedia 2).",
      "Calcula cómo la salida afecta al error final (celda intermedia 3).",
      "Multiplica los tres factores: esa es la sensibilidad total del error a w1.",
    ],
    result: "Un producto de factores intermedios que dice cuánto cambia el error al variar w1.",
  },
  terms: [
    { term: "Regla de la cadena", def: "Método para calcular cómo un cambio temprano afecta el resultado final multiplicando factores intermedios." },
    { term: "Sensibilidad", def: "Cuánto cambia el error final cuando varía un peso concreto." },
    { term: "Celdas intermedias", def: "Celdas de Excel que almacenan cada factor del encadenamiento para auditoría." },
    { term: "Backward práctico", def: "Aplicar la regla de la cadena paso a paso en hojas de cálculo." },
  ],
  exercise: {
    title: "Calcular sensibilidades encadenadas",
    goal: "Ver cómo un peso oculto influye en el error final mediante celdas intermedias.",
    steps: [
      "Toma una red pequeña con forward pass ya calculado.",
      "Identifica un peso oculto y las celdas intermedias entre él y el error final.",
      "Escribe en cada celda intermedia el factor de influencia (p. ej. derivada de activación, peso de la siguiente capa).",
      "Multiplica todos los factores para obtener la sensibilidad total.",
      "Escribe si ese peso debe aumentarse o disminuirse para reducir el error.",
    ],
    deliverable: "Una hoja con celdas intermedias, el producto de factores y el ajuste sugerido para el peso.",
  },
  lab: {
    title: "Hoja guiada de cálculo encadenado de sensibilidades",
    excel: [
      "Celda A: peso oculto w_oculto.",
      "Celda B: activación de la neurona oculta (depende de w_oculto).",
      "Celda C: salida de la red (depende de B).",
      "Celda D: error final (depende de C).",
      "Celdas intermedias: dB/dw_oculto, dC/dB, dD/dC.",
      "Celda final: producto dD/dw_oculto = (dB/dw_oculto)*(dC/dB)*(dD/dC).",
    ],
    colab: [
      "import numpy as np",
      "x = 0.8",
      "w_oculto = 0.5",
      "b_oculto = 0.1",
      "z_oculto = x * w_oculto + b_oculto",
      "a_oculto = 1/(1+np.exp(-z_oculto))",
      "w_salida = 0.4",
      "b_salida = 0.0",
      "z_salida = a_oculto * w_salida + b_salida",
      "pred = 1/(1+np.exp(-z_salida))",
      "y_real = 1.0",
      "error = pred - y_real",
      "d_pred = error",
      "d_zsalida = d_pred * pred * (1-pred)",
      "d_aoculto = d_zsalida * w_salida",
      "d_zoculto = d_aoculto * a_oculto * (1-a_oculto)",
      "d_woculto = d_zoculto * x",
      "print('sensibilidad total d_error/d_w_oculto =', d_woculto)",
    ],
  },
  evaluation: {
    question: "¿Por qué se multiplican sensibilidades al propagar el error hacia atrás?",
    options: [
      "Para hacer el cálculo más lento y difícil.",
      "Porque cada capa transforma la señal, y el cambio total es el producto de los cambios intermedios (regla de la cadena).",
      "Para olvidar los pesos iniciales.",
      "Porque Excel solo permite multiplicar, no sumar.",
    ],
    answer: 1,
    explanation: "Cada capa transforma la señal, así que el efecto total de un peso temprano sobre el error es el producto de todos los efectos intermedios.",
  },
  resources: {
    readings: [
      { title: "Regla de la cadena y retropropagación", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Encadenamiento de sensibilidades." },
      { title: "Backpropagation paso a paso", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Cómo se propaga el error." },
    ],
    videos: [
      { title: "Regla de la cadena retropropagacion Excel", url: "https://www.youtube.com/results?search_query=regla+de+la+cadena+retropropagacion+excel+sensibilidades", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para calcular sensibilidades encadenadas." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de la regla de la cadena." },
    ],
  },
  visual: "backprop",
};

LESSON_CONTENT_B["4.1.3"] = {
  concept: [
    "El entrenamiento completo integra todo lo que has visto: forward (predecir), cálculo de pérdida (medir el error), backward (repartir el error hacia atrás) y actualización de parámetros (corregir pesos y sesgos). Repetir este ciclo una y otra vez es lo que hace que la red aprenda. En Excel puedes auditar cada ciclo celda por celda, viendo exactamente qué ocurre en cada etapa.",
    "Este es el núcleo mecánico de una red neuronal, sin usar código. Cuando después veas el equivalente en Python o PyTorch, sabrás que cada bloque de código hace exactamente una de estas cuatro etapas. No es magia: es un ciclo repetido de predecir, medir, repartir y corregir.",
    "Completar este ciclo en Excel te da la intuición necesaria para entender cualquier framework de deep learning moderno.",
  ],
  mechanics: [
    "Forward: predecir con los parámetros actuales.",
    "Pérdida: medir qué tan mal se predijo (MAE o MSE).",
    "Backward: repartir el error hacia atrás para saber qué pesas ajustar.",
    "Actualización: corregir pesos y sesgos con la tasa de aprendizaje, y repetir.",
  ],
  example: {
    title: "Ciclo completo de entrenamiento en Excel",
    steps: [
      "Bloque Forward: calcula la predicción con los pesos actuales.",
      "Bloque Pérdida: calcula el error frente al valor real (p. ej. MSE).",
      "Bloque Backward: reparte el error hacia atrás y obtiene la señal de cada peso.",
      "Bloque Actualización: ajusta cada peso con w = w - α × señal.",
      "Copia la fila de resultados a la siguiente fila y repite el ciclo (época tras época).",
      "Observa cómo el error cae a medida que avanzan las épocas.",
    ],
    result: "Una tabla donde cada fila es una época completa de forward → pérdida → backward → actualización.",
  },
  terms: [
    { term: "Forward", def: "Etapa de predicción con los parámetros actuales." },
    { term: "Pérdida", def: "Medida del error entre predicción y valor real." },
    { term: "Backward", def: "Etapa que reparte el error hacia atrás para saber qué ajustar." },
    { term: "Actualización", def: "Corrección de pesos y sesgos usando la señal del backward y la tasa de aprendizaje." },
    { term: "Ciclo de entrenamiento", def: "Repetición de forward → pérdida → backward → actualización." },
  ],
  exercise: {
    title: "Entrenar una red completa en Excel",
    goal: "Ejecutar el ciclo forward → pérdida → backward → actualización varias veces.",
    steps: [
      "Configura una hoja con los cuatro bloques en filas separadas.",
      "Ejecuta una época completa y registra el error.",
      "Copia los parámetros actualizados a la siguiente fila y ejecuta otra época.",
      "Repite al menos 10 épocas y observa cómo cambia el error.",
      "Grafica el error vs. época para ver la convergencia.",
    ],
    deliverable: "Una hoja con 10 épocas de ciclo completo y un gráfico de error vs. época.",
  },
  lab: {
    title: "Libro de trabajo Entrenamiento Completo con auditoría de sensibilidad",
    excel: [
      "Bloque 1 Forward: predicción con pesos actuales.",
      "Bloque 2 Pérdida: error frente al valor real.",
      "Bloque 3 Backward: señal de cada peso hacia atrás.",
      "Bloque 4 Actualización: w = w - α × señal.",
      "Filas sucesivas: épocas 1 a 10 con auditoría celda por celda.",
    ],
    colab: [
      "import numpy as np",
      "x = np.array([0.8, 0.3])",
      "y_real = 1.0",
      "w = np.array([0.5, -0.4])",
      "b = 0.1",
      "alpha = 0.1",
      "for epoca in range(10):",
      "    z = np.dot(x, w) + b",
      "    pred = 1/(1+np.exp(-z))",
      "    error = pred - y_real",
      "    loss = error**2",
      "    dz = error * pred * (1-pred)",
      "    dw = dz * x",
      "    db = dz",
      "    w = w - alpha * dw",
      "    b = b - alpha * db",
      "    print(epoca, 'loss=', loss, 'pred=', pred)",
    ],
  },
  evaluation: {
    question: "¿Cuáles son las cuatro etapas de un ciclo completo de entrenamiento?",
    options: [
      "Solo forward y pérdida.",
      "Forward → Pérdida → Backward → Actualización, repetido época tras época.",
      "Solo backward y actualización.",
      "Cargar datos, entrenar, predecir y guardar.",
    ],
    answer: 1,
    explanation: "Un ciclo completo es: predecir (forward), medir el error (pérdida), repartirlo hacia atrás (backward) y corregir los parámetros (actualización).",
  },
  resources: {
    readings: [
      { title: "Ciclo de entrenamiento de redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Las cuatro etapas del aprendizaje." },
      { title: "Forward y backward", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Predicción y retropropagación." },
    ],
    videos: [
      { title: "Ciclo entrenamiento red neuronal Excel", url: "https://www.youtube.com/results?search_query=ciclo+de+entrenamiento+red+neuronal+forward+backward+excel", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para ejecutar el ciclo completo de entrenamiento." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización del ciclo de entrenamiento." },
    ],
  },
  visual: "backprop",
};

LESSON_CONTENT_B["4.2.1"] = {
  concept: [
    "Excel tiene herramientas avanzadas que cierran el bloque sin código: Solver busca automáticamente los parámetros que minimizan una celda objetivo (como el error), y las simulaciones de Monte Carlo repiten cálculos con valores aleatorios para explorar resultados. Son útiles para optimización y estimación, pero tienen un techo práctico: no escalan a redes grandes ni a datasets masivos.",
    "Conocer este techo es tan importante como saber usarlas: te dice hasta dónde puedes llegar con Excel y cuándo el salto a código es una necesidad técnica, no un capricho. Solver y Monte Carlo son herramientas de exploración, no sustitutos de un framework de deep learning.",
    "Esta lección te muestra el alcance y los límites de estas herramientas dentro de una hoja de cálculo.",
  ],
  mechanics: [
    "Solver: optimización que busca minimizar o maximizar una celda objetivo cambiando celdas de decisión.",
    "Monte Carlo: simulaciones repetidas con muestreo aleatorio para explorar resultados.",
    "Alcance práctico: útiles para problemas pequeños, límite con datasets grandes o redes con millones de parámetros.",
  ],
  example: {
    title: "Usar Solver para ajustar una regresión",
    steps: [
      "En una hoja con una regresión lineal, pon el error (MAE o MSE) en una celda objetivo.",
      "Ve a Datos > Solver, establece el objetivo como esa celda de error a minimizar.",
      "Selecciona las celdas de pesos y sesgo como celdas variables.",
      "Ejecuta Solver y observa cómo encuentra los valores que reducen el error.",
      "Compara el resultado con tu ajuste manual anterior.",
    ],
    result: "Solver encuentra automáticamente los pesos que minimizan el error de la regresión.",
  },
  terms: [
    { term: "Solver", def: "Herramienta de Excel que encuentra valores óptimos para celdas variables según un objetivo." },
    { term: "Monte Carlo", def: "Método de simulación que repite cálculos con valores aleatorios para estimar resultados." },
    { term: "Celda objetivo", def: "Celda que Solver busca minimizar o maximizar (p. ej. el error del modelo)." },
    { term: "Techo práctico", def: "Límite de tamaño y complejidad que Excel puede manejar antes de requerir código." },
  ],
  exercise: {
    title: "Probar Solver y Monte Carlo en Excel",
    goal: "Ver el alcance y los límites de las herramientas avanzadas de Excel.",
    steps: [
      "Crea una hoja con un modelo simple y una celda de error objetivo.",
      "Usa Solver para minimizar ese error cambiando los parámetros del modelo.",
      "Configura una simulación de Monte Carlo sencilla (p. ej. repetir un cálculo con valores aleatorios en un rango).",
      "Observa cuánto tarda y hasta dónde llega Excel antes de volverse lento.",
      "Escribe una frase sobre cuándo considerar pasar a Python.",
    ],
    deliverable: "Una hoja con el resultado de Solver, una simulación de Monte Carlo y una observación sobre límites.",
  },
  lab: {
    title: "Plantilla de cierre con ejemplo de optimización y simulación",
    excel: [
      "Hoja Optimización: modelo con parámetros ajustables y celda de error objetivo para Solver.",
      "Hoja Simulación: cálculo repetido con valores aleatorios (Monte Carlo) y resumen de resultados.",
    ],
    colab: [
      "import numpy as np",
      "from scipy.optimize import minimize",
      "def error(w):",
      "    return (w-4)**2 + 2",
      "resultado = minimize(error, x0=0)",
      "print('w optimo:', resultado.x[0])",
      "simulaciones = np.random.normal(0, 1, 1000)",
      "print('promedio simulado:', simulaciones.mean())",
    ],
  },
  evaluation: {
    question: "¿Qué puedes resolver con Solver y Monte Carlo dentro de Excel?",
    options: [
      "Cualquier problema de IA, sin importar su tamaño.",
      "Solver optimiza parámetros minimizando una celda objetivo; Monte Carlo explora resultados con muestreo aleatorio. Ambos son útiles pero no escalan a redes grandes.",
      "Solo se pueden usar para sumar columnas.",
      "Reemplazan completamente a Python y a las librerías de deep learning.",
    ],
    answer: 1,
    explanation: "Solver y Monte Carlo son útiles para problemas pequeños, pero tienen un techo práctico y no reemplazan a un framework al escalar.",
  },
  resources: {
    readings: [
      { title: "Solver de Excel", url: "https://support.microsoft.com/es-es/office/definir-y-resolver-un-problema-mediante-solver-65135769-6513-4c21-a5b4-3e2c4d7f8a3d", note: "Cómo usar Solver para optimización." },
      { title: "Simulación Monte Carlo", url: "https://support.microsoft.com/es-es/excel", note: "Simulaciones con valores aleatorios." },
    ],
    videos: [
      { title: "Solver Excel optimizacion parametros", url: "https://www.youtube.com/results?search_query=Solver+Excel+optimizacion+parametros+minimizar+error", note: "Busca una demostración visual breve de Solver." },
    ],
    tools: [
      { title: "Excel Solver", url: "https://support.microsoft.com/es-es/excel", note: "Complemento de optimización de Excel." },
    ],
    sites: [
      { title: "Soporte Microsoft Solver", url: "https://support.microsoft.com/es-es/office/definir-y-resolver-un-problema-mediante-solver-65135769-6513-4c21-a5b4-3e2c4d7f8a3d", note: "Guía oficial de Solver." },
    ],
  },
  visual: "xls-python",
};

LESSON_CONTENT_B["4.2.2"] = {
  concept: [
    "Hay un punto en el que Excel deja de ser la herramienta adecuada: cuando los datos no caben en las filas disponibles, cuando el cálculo se vuelve lento, o cuando la red tiene millones de parámetros y necesita hardware acelerado como GPU. Reconocer este punto no es un fracaso de Excel, sino una señal de que el problema ha crecido y el salto a código es una necesidad técnica natural.",
    "En esta lección analizas los límites de filas, memoria y velocidad de las hojas de cálculo frente a datasets grandes, y entiendes por qué redes grandes y entrenamientos masivos requieren Python y GPU. El objetivo es que no veas el código como un muro, sino como el siguiente paso lógico una vez dominas la lógica en Excel.",
    "Esta es la frontera tecnológica: saber cuándo Excel es suficiente y cuándo necesitas algo más potente.",
  ],
  mechanics: [
    "Límites de filas, memoria y velocidad en hojas de cálculo.",
    "Datasets grandes que superan la capacidad de Excel.",
    "Redes con millones de parámetros que requieren Python y GPU.",
    "Salto a código como necesidad técnica, no como capricho.",
  ],
  example: {
    title: "Reconocer la frontera de Excel",
    steps: [
      "Intenta cargar en Excel un dataset con 100,000 filas y observa el rendimiento.",
      "Compara con el mismo cálculo en Python (Pandas) y nota la diferencia de velocidad.",
      "Imagina una red con millones de parámetros: ¿cuántas celdas necesitarías? ¿Es práctico?",
      "Anota dos señales claras de que Excel ya no es suficiente para tu problema.",
      "Escribe cuándo consideraría el salto a Python como una decisión técnica, no opcional.",
    ],
    result: "Una lista de señales que indican cuándo Excel se queda corto y por qué Python/GPU es el siguiente paso.",
  },
  terms: [
    { term: "Frontera tecnológica", def: "Punto en el que una herramienta (Excel) deja de ser adecuada y se requiere otra (Python, GPU)." },
    { term: "Dataset grande", def: "Volumen de datos que supera la capacidad práctica de una hoja de cálculo." },
    { term: "GPU", def: "Unidad de procesamiento gráfico que acelera el entrenamiento de redes neuronales grandes." },
    { term: "Millones de parámetros", def: "Tamaño de redes profundas que Excel no puede manejar de forma práctica." },
  ],
  exercise: {
    title: "Identificar cuándo pasar a Python",
    goal: "Reconocer señales de que un problema superó la frontera de Excel.",
    steps: [
      "Enumera tres problemas que hayas resuelto en Excel durante el curso.",
      "Para cada uno, anota cuántos datos usaste y cuánto tardó el cálculo.",
      "Imagina multiplicar esos datos por 100 o 1000: ¿sigue siendo práctico en Excel?",
      "Escribe dos señales claras de que necesitas Python para cada problema.",
      "Justifica por qué el salto a código es una necesidad técnica, no un capricho.",
    ],
    deliverable: "Una hoja con 3 problemas, sus límites en Excel y las señales de salto a Python para cada uno.",
  },
  lab: {
    title: "Guía visual de la frontera tecnológica de Excel",
    excel: [
      "Celda A: nº de filas manejables en Excel (p. ej. 1 millón).",
      "Celda B: nº de filas donde Excel se vuelve lento.",
      "Celda C: parámetros máximos prácticos en una red de Excel.",
      "Celda D: cuándo se necesita GPU (millones de parámetros).",
      "Resumen escrito de la frontera tecnológica.",
    ],
    colab: [
      "import pandas as pd",
      "import numpy as np",
      "grande = pd.DataFrame(np.random.randn(100000, 10))",
      "print('filas:', len(grande))",
      "print('Excel manejaria esto con lentitud; Python/Pandas es inmediato')",
    ],
  },
  evaluation: {
    question: "Menciona dos señales claras de que un problema ya superó la frontera práctica de Excel y justifica el paso a Python.",
    options: [
      "Que Excel se vea bonito y que tenga colores.",
      "Demasiadas filas/columnas que vuelven lentas las hojas y gráficos; redes con millones de parámetros que requieren GPU y automatización.",
      "Que no te gusten las fórmulas de Excel.",
      "Que Python sea más moderno sin importar el tamaño del problema.",
    ],
    answer: 1,
    explanation: "Cuando los datos no caben o vuelven lentos los cálculos, y cuando las redes son tan grandes que exigen GPU y automatización, Python es el paso técnico necesario.",
  },
  resources: {
    readings: [
      { title: "Límites de Excel", url: "https://support.microsoft.com/es-es/excel", note: "Filas, columnas y memoria de Excel." },
      { title: "Python para datasets grandes", url: "https://pandas.pydata.org/docs/", note: "Pandas para manejar datos que no caben en Excel." },
    ],
    videos: [
      { title: "Cuando dejar Excel y pasar a Python", url: "https://www.youtube.com/results?search_query=cuando+dejar+Excel+y+pasar+a+Python+datos+grandes", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para reconocer sus propios límites." },
    ],
    sites: [
      { title: "Pandas documentation", url: "https://pandas.pydata.org/docs/", note: "Referencia para manejar datasets grandes en Python." },
    ],
  },
  visual: "xls-python",
};

LESSON_CONTENT_B["4.2.3"] = {
  concept: [
    "Todo lo que hiciste en Excel tiene un equivalente en Python: rangos y tablas se convierten en arrays de NumPy o DataFrames de Pandas; una celda de parámetro se convierte en una variable o tensor; las fórmulas arrastradas se convierten en operaciones vectorizadas que se aplican a toda una columna de una vez. Conocer esta correspondencia te prepara mentalmente para iniciar el trabajo en Python sin perder la intuición que construiste en celdas.",
    "El objetivo de esta lección es que llegues al Bloque II sabiendo exactamente qué va a hacer el código. Ya no aprenderás Python desde cero: traducirás a código lo que ya entiendes visualmente en Excel.",
    "El puente de equivalencia es la clave para que la transición sea suave y no una ruptura brusca.",
  ],
  mechanics: [
    "Correspondencia celdas/rangos de Excel ↔ tensores/capas en código.",
    "Tabla de Excel → DataFrame de Pandas o array de NumPy.",
    "Celda de parámetro → variable o tensor en código.",
    "Fórmula arrastrada → operación vectorizada.",
  ],
  example: {
    title: "Mapa de equivalencia Excel → Python",
    steps: [
      "En Excel: columna A (entradas), columna B (pesos), celda C (resultado =A*B).",
      "En Python: x = np.array([...]), w = np.array([...]), y = x * w.",
      "Compara que ambos dan el mismo resultado fila por fila.",
      "Anota la equivalencia: rango de Excel = array de NumPy; celda de parámetro = variable; fórmula arrastrada = operación vectorizada.",
    ],
    result: "Una tabla de dos columnas donde cada operación de Excel tiene su equivalente en Python.",
  },
  terms: [
    { term: "Array de NumPy", def: "Equivalente de un rango o columna de Excel en Python, para operaciones numéricas vectorizadas." },
    { term: "DataFrame de Pandas", def: "Equivalente de una tabla de Excel con filas y columnas etiquetadas." },
    { term: "Tensor", def: "Generalización de array en frameworks de deep learning (PyTorch, TensorFlow)." },
    { term: "Operación vectorizada", def: "Operación que se aplica a todo un array de una vez, sin bucles fila por fila." },
  ],
  exercise: {
    title: "Traducir Excel a Python",
    goal: "Escribir el equivalente en Python de lo que hiciste en Excel.",
    steps: [
      "Toma una hoja de Excel con una operación sencilla (p. ej. regresión lineal o producto punto).",
      "Escribe en una nota los pasos que hace Excel (qué celdas usa, qué fórmula).",
      "Traduce cada paso a Python con NumPy o Pandas.",
      "Compara los resultados de ambos para verificar que coinciden.",
      "Escribe una frase sobre qué te resultó más fácil de entender tras verlo en Excel primero.",
    ],
    deliverable: "Una hoja o nota con el mapeo operación-Excel → código-Python y la verificación de resultados.",
  },
  lab: {
    title: "Tabla de equivalencia (Excel ↔ Python/PyTorch)",
    excel: [
      "Columna A: operación en Excel (p. ej. =SUMA(A2:A10)).",
      "Columna B: equivalente en Python (p. ej. np.sum(array)).",
      "Columna C: nota de qué hace cada uno.",
      "Rellenar al menos 8 filas con equivalencias clave.",
    ],
    colab: [
      "import numpy as np",
      "import pandas as pd",
      "excel_rango = [1, 2, 3, 4, 5]",
      "array_numpy = np.array(excel_rango)",
      "df = pd.DataFrame({'entrada': [1,2,3], 'salida': [2,4,6]})",
      "print('suma numpy:', array_numpy.sum())",
      "print('dataframe:')",
      "print(df)",
    ],
  },
  evaluation: {
    question: "¿Cómo se traduce una columna de Excel al mundo de Python?",
    options: [
      "No se puede traducir; Python no lee columnas de Excel.",
      "Una columna se convierte en un array de NumPy o en una columna de un DataFrame de Pandas, y las fórmulas arrastradas en operaciones vectorizadas.",
      "Solo se puede traducir si usas macros de Excel.",
      "Cada columna de Excel es un archivo Python independiente.",
    ],
    answer: 1,
    explanation: "Un rango o columna de Excel es un array de NumPy; una tabla es un DataFrame; y arrastrar una fórmula es una operación vectorizada sobre todo el array.",
  },
  resources: {
    readings: [
      { title: "Excel a Python: Pandas y NumPy", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Puente de tablas de Excel a DataFrames." },
      { title: "Equivalencia Excel → código", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Traducir lógica de Excel a código de ML." },
    ],
    videos: [
      { title: "De Excel a Python NumPy Pandas", url: "https://www.youtube.com/results?search_query=de+Excel+a+Python+NumPy+Pandas+equivalencia", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar Python sin instalar." },
    ],
    sites: [
      { title: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Tu primer puente de Excel a Python." },
    ],
  },
  visual: "xls-python",
};








