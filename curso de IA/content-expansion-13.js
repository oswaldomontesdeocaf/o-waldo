/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 4.1 (Retropropagación y Ciclo Completo)
   Lecciones 4.1.1, 4.1.2, 4.1.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_B = window.LESSON_CONTENT_B || {};
  if (!window.LESSON_CONTENT_B["4.1.1"]) window.LESSON_CONTENT_B["4.1.1"] = {};
  if (!window.LESSON_CONTENT_B["4.1.2"]) window.LESSON_CONTENT_B["4.1.2"] = {};
  if (!window.LESSON_CONTENT_B["4.1.3"]) window.LESSON_CONTENT_B["4.1.3"] = {};

  /* ---------- 4.1.1 Repartir el error hacia atrás ---------- */
  const c411 = window.LESSON_CONTENT_B["4.1.1"];
  if (c411) {
    c411.concept = [
      "La retropropagación (backward) es el sentido inverso del forward pass: en lugar de predecir, rastrea el error desde la salida hacia las capas anteriores para saber qué aportó cada peso. Es como distribuir la responsabilidad del error a través de las conexiones, para saber qué pesos deben cambiar y en qué dirección.",
      "En Excel puedes hacer este flujo hacia atrás con celdas intermedias claras, sin cálculo simbólico complejo. Cada conexión recibe una parte del error proporcional a su influencia, y así sabes exactamente qué ajustar para mejorar la predicción.",
      "Entender el backward es completar el ciclo de aprendizaje: forward predice, pérdida mide, backward reparte, y actualización corrige.",
      "Imagina que un equipo de cocina preparó un plato que salió mal. El backward es como el chef que revisa cada estación: ¿fue la sal? ¿el tiempo de cocción? ¿el horno? Cada estación recibe una parte de la responsabilidad del error, y así sabe qué ajustar para la próxima vez.",
      "Sin backward, el modelo sabría que se equivocó pero no sabría qué cambiar. Es el paso que convierte el error en información útil.",
    ];
    c411.mechanics = [
      "Flujo inverso del error: desde la salida hacia las capas previas.",
      "Atribución de responsabilidad: cuánto influyó cada conexión en el error final.",
      "Sentido inverso al forward pass.",
      "Celdas intermedias para auditar cada paso del backward.",
    ];
    c411.example = {
      title: "Repartir el error desde la salida hacia atrás",
      steps: [
        "En una hoja con forward pass ya calculado, pon el error final en una celda (predicción menos real).",
        "En la capa anterior, calcula cuánto contribuyó cada peso a ese error (error × activación de la neurona anterior).",
        "Repite hacia atrás hasta llegar a los pesos de la primera capa oculta.",
        "Observa que cada peso recibe una señal diferente según su influencia.",
        "Anota qué pesos deben aumentarse y cuáles disminuirse para reducir el error.",
      ],
      result: "Una hoja donde el error se reparte hacia atrás y cada peso recibe su parte de responsabilidad.",
    };
    c411.exercise = {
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
    };
    c411.lab = {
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
    };
    c411.evaluation = {
      question: "¿Cuál es el propósito del paso hacia atrás (backward) después de calcular la pérdida en una red neuronal?",
      options: [
        "Calcular una nueva predicción con los mismos pesos.",
        "Determinar cuánto contribuyó cada peso y sesgo al error, para obtener las señales que permiten actualizar los parámetros.",
        "Eliminar los datos de entrenamiento.",
        "Cambiar la arquitectura de la red automáticamente.",
      ],
      answer: 1,
      explanation: "El backward calcula la contribución de cada peso y sesgo al error final, dando las señales (gradientes) que guían la actualización de los parámetros.",
    };
    c411.resources = {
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
    };
  }

  /* ---------- 4.1.2 Encadenar cambios paso a paso ---------- */
  const c412 = window.LESSON_CONTENT_B["4.1.2"];
  if (c412) {
    c412.concept = [
      "La regla de la cadena suena compleja, pero en la práctica es solo encadenar cambios: cómo un peso temprano afecta una activación intermedia, cómo esa afecta la siguiente, y cómo la última afecta el error final. Multiplicar esas sensibilidades paso a paso, a través de celdas intermedias claras, permite ajustar pesos ocultos sin fórmulas simbólicas complicadas.",
      "En Excel, cada celda intermedia guarda un factor del encadenamiento. Puedes ver exactamente cómo una variación en un peso oculto llega hasta el cambio en la pérdida, pasando por cada capa. Esto desmitifica la retropropagación y la convierte en un cálculo mecánico que puedes auditar celda por celda.",
      "Entender este encadenamiento es lo que te permite confiar en el backward antes de automatizarlo con código.",
      "Es como un juego del teléfono desnudo: un mensaje pasa por varias personas y cada una lo modifica un poco. La regla de la cadena te permite rastrear exactamente cómo cada persona contribuyó al mensaje final distorsionado.",
    ];
    c412.mechanics = [
      "Encadenamiento de sensibilidades a través de celdas intermedias.",
      "Conexión entre un peso oculto y el cambio en la pérdida final.",
      "Regla de la cadena como multiplicación de factores paso a paso.",
      "Ajuste de pesos ocultos sin cálculo simbólico complejo.",
    ];
    c412.example = {
      title: "Encadenar cambios de un peso oculto hasta el error",
      steps: [
        "En una red con entrada → oculta → salida, pon un peso oculto en una celda (p. ej. w1 = 0.5).",
        "Calcula cómo w1 afecta a la activación de su neurona oculta (celda intermedia 1).",
        "Calcula cómo esa activación afecta a la salida (celda intermedia 2).",
        "Calcula cómo la salida afecta al error final (celda intermedia 3).",
        "Multiplica los tres factores: esa es la sensibilidad total del error a w1.",
      ],
      result: "Un producto de factores intermedios que dice cuánto cambia el error al variar w1.",
    };
    c412.exercise = {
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
    };
    c412.lab = {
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
    };
    c412.evaluation = {
      question: "¿Por qué se multiplican sensibilidades al propagar el error hacia atrás?",
      options: [
        "Para hacer el cálculo más lento y difícil.",
        "Porque cada capa transforma la señal, y el cambio total es el producto de los cambios intermedios (regla de la cadena).",
        "Para olvidar los pesos iniciales.",
        "Porque Excel solo permite multiplicar, no sumar.",
      ],
      answer: 1,
      explanation: "Cada capa transforma la señal, así que el efecto total de un peso temprano sobre el error es el producto de todos los efectos intermedios.",
    };
    c412.resources = {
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
    };
  }

  /* ---------- 4.1.3 Entrenamiento completo en Excel ---------- */
  const c413 = window.LESSON_CONTENT_B["4.1.3"];
  if (c413) {
    c413.concept = [
      "El entrenamiento completo integra todo lo que has visto: forward (predecir), cálculo de pérdida (medir el error), backward (repartir el error hacia atrás) y actualización de parámetros (corregir pesos y sesgos). Repetir este ciclo una y otra vez es lo que hace que la red aprenda. En Excel puedes auditar cada ciclo celda por celda, viendo exactamente qué ocurre en cada etapa.",
      "Este es el núcleo mecánico de una red neuronal, sin usar código. Cuando después veas el equivalente en Python o PyTorch, sabrás que cada bloque de código hace exactamente una de estas cuatro etapas. No es magia: es un ciclo repetido de predecir, medir, repartir y corregir.",
      "Completar este ciclo en Excel te da la intuición necesaria para entender cualquier framework de deep learning moderno.",
      "Es como aprender a montar en bicicleta con ruedas de entrenamiento: puedes ver cada parte del mecanismo y entender cómo funciona. Cuando quites las ruedas de entrenamiento (pases a Python), ya sabes cómo se mueven todas las piezas.",
    ];
    c413.mechanics = [
      "Forward: predecir con los parámetros actuales.",
      "Pérdida: medir qué tan mal se predijo (MAE o MSE).",
      "Backward: repartir el error hacia atrás para saber qué pesas ajustar.",
      "Actualización: corregir pesos y sesgos con la tasa de aprendizaje, y repetir.",
    ];
    c413.example = {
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
    };
    c413.exercise = {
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
    };
    c413.lab = {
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
    };
    c413.evaluation = {
      question: "¿Cuáles son las cuatro etapas de un ciclo completo de entrenamiento?",
      options: [
        "Solo forward y pérdida.",
        "Forward → Pérdida → Backward → Actualización, repetido época tras época.",
        "Solo backward y actualización.",
        "Cargar datos, entrenar, predecir y guardar.",
      ],
      answer: 1,
      explanation: "Un ciclo completo es: predecir (forward), medir el error (pérdida), repartirlo hacia atrás (backward) y corregir los parámetros (actualización).",
    };
    c413.resources = {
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
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-13.js cargado: lecciones 4.1.1, 4.1.2, 4.1.3 expandidas"); }
})();
