/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 2.2 (Descenso del Gradiente)
   Lecciones 2.2.1, 2.2.2, 2.2.3
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 2.2.1 Mover el parámetro y medir el cambio ---------- */
  const c221 = window.LESSON_CONTENT_A["2.2.1"];
  if (c221) {
    c221.concept = [
      "El descenso del gradiente es el motor del aprendizaje: una forma de encontrar el parámetro que minimiza el error sin necesidad de cálculo diferencial formal. La idea es simple: mueves un parámetro un poquito y observas si el error sube o baja. Si baja, sigues en esa dirección; si sube, te das la vuelta.",
      "Eso es leer la pendiente de la curva de pérdida de forma intuitiva. No necesitas fórmulas con símbolos griegos: solo comparar el error antes y después de un pequeño cambio. El modelo 'siente' hacia dónde mejorar observando cómo cambia el error al ajustar un peso.",
      "Esta lección te enseña a saber en qué dirección ajustar un parámetro observando la curva de pérdida, paso a paso, en una hoja de cálculo.",
      "Imagina que estás en una montaña con niebla y quieres llegar al valle. No ves el fondo, pero puedes sentir si el terreno sube o baja bajo tus pies. Si bajas un paso y el terreno sigue bajando, sigues caminando en esa dirección. Si sube, das media vuelta. Eso es exactamente lo que hace el descenso del gradiente.",
      "La clave es que no necesitas conocer todo el mapa (toda la curva de pérdida): solo necesitas saber cuál es la dirección local de descenso.",
    ];
    c221.mechanics = [
      "Perturbar un parámetro ligeramente y observar si el error sube o baja.",
      "Dirección de cambio: si el error baja, seguir en esa dirección; si sube, invertir.",
      "Lectura intuitiva de la pendiente de la curva de pérdida.",
      "No necesitas fórmulas simbólicas: solo comparar errores antes y después.",
    ];
    c221.example = {
      title: "Saber si subir o bajar un peso",
      steps: [
        "En A1 pon un peso inicial (p. ej. 1).",
        "En B1 calcula el error con ese peso (p. ej. =(A1-4)^2).",
        "En A2 pon el peso +0.1 (1.1).",
        "En B2 calcula el error con el nuevo peso.",
        "Compara B1 y B2: si B2 < B1, subir el peso reduce el error, así que sigues subiendo.",
      ],
      result: "Una regla clara: mover el parámetro y comparar errores indica la dirección correcta.",
    };
    c221.exercise = {
      title: "Explorar la dirección del cambio",
      goal: "Determinar la dirección de ajuste comparando errores antes y después.",
      steps: [
        "Elige un parámetro inicial cualquiera (p. ej. w = 2).",
        "Calcula el error con ese peso (p. ej. (w-4)^2).",
        "Prueba w + 0.1 y calcula el error nuevo.",
        "Prueba w - 0.1 y calcula el error nuevo.",
        "Anota en qué dirección el error bajó: esa es la dirección de ajuste.",
        "Repite con otro punto de partida (p. ej. w = 6) y observa si la dirección cambia.",
      ],
      deliverable: "Una hoja con 3 errores (actual, +0.1, -0.1) y la dirección de ajuste determinada.",
    };
    c221.lab = {
      title: "Hoja de exploración de sensibilidad y cambio del error",
      excel: [
        "A1: peso actual (p. ej. 2).",
        "B1: error actual =(A1-4)^2.",
        "A2: =A1+0.1.", "B2: =(A2-4)^2.",
        "A3: =A1-0.1.", "B3: =(A3-4)^2.",
        "C1: texto con la direccion: si B2<B1 entonces subir, si B3<B1 entonces bajar.",
      ],
      colab: [
        "w = 2",
        "error = (w-4)**2",
        "error_mas = (w+0.1-4)**2",
        "error_menos = (w-0.1-4)**2",
        "direccion = 'subir' if error_mas < error else 'bajar'",
      ],
    };
    c221.evaluation = {
      question: "Si al subir un parámetro la pérdida baja, ¿qué indica eso sobre la dirección de ajuste?",
      options: [
        "Que debes bajar el parámetro.",
        "Que debes seguir subiendo el parámetro.",
        "Que el parámetro ya es óptimo.",
        "Que no hay suficiente información para decidir.",
      ],
      answer: 1,
      explanation: "Si subir el parámetro reduce la pérdida, la pendiente indica que conviene seguir aumentando ese parámetro.",
    };
    c221.resources = {
      readings: [
        { title: "Descenso del gradiente intuitivo", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual del descenso del gradiente." },
        { title: "Curva de pérdida", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Medición de error en modelos." },
      ],
      videos: [
        { title: "Descenso del gradiente intuitivo Excel", url: "https://www.youtube.com/results?search_query=descenso+del+gradiente+intuitivo+excel+error+parametro", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para explorar sensibilidad de parámetros." },
      ],
      sites: [
        { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual de gradiente y descenso." },
      ],
    };
  }

  /* ---------- 2.2.2 Tasa de aprendizaje y 30 épocas visibles ---------- */
  const c222 = window.LESSON_CONTENT_A["2.2.2"];
  if (c222) {
    c222.concept = [
      "La tasa de aprendizaje (α) define el tamaño de cada paso al actualizar un parámetro. Si es demasiado pequeña, el modelo avanza muy lentamente y puede tardar eternidad en converger. Si es demasiado grande, los pasos son tan largos que el modelo se pasa del mínimo y el error empieza a oscilar o incluso a divergir.",
      "En esta lección simulas 30 épocas visibles una debajo de otra en Excel, sin referencias circulares. Cada fila es una época: calculas el error, ajustas el parámetro multiplicando el gradiente por α, y repites. Verás cómo cae el error paso a paso, auditable celda por celda.",
      "Esta es la simulación más importante del Bloque I: es el algoritmo de optimización más usado en la IA, desglosado por completo.",
      "Piensa en α como el tamaño de tus pasos al caminar hacia el valle. Si das pasos diminutos, tardarás forever en llegar. Si das pasos enormes, puedes saltar sobre el valle y terminar en el lado opuesto, más alto que cuando empezaste. El tamaño justo te lleva al fondo de forma eficiente.",
      "La tasa de aprendizaje es uno de los hiperparámetros más importantes del deep learning. Elegirla bien es la diferencia entre un modelo que aprende y uno que no converge nunca.",
    ];
    c222.mechanics = [
      "Tasa de aprendizaje (α): tamaño de cada paso de actualización.",
      "Época: una iteración completa de ajuste de parámetros.",
      "Actualización: w_nuevo = w_viejo - α * gradiente.",
      "30 épocas desplegadas fila por fila sin referencias circulares.",
    ];
    c222.example = {
      title: "30 épocas de descenso del gradiente",
      steps: [
        "En A1 pon la tasa de aprendizaje α (p. ej. 0.1).",
        "En A2 pon el peso inicial w (p. ej. 0).",
        "En B2 pon el objetivo (w óptimo = 4).",
        "En C2 calcula el gradiente: =2*(A2-4).",
        "En A3 calcula el nuevo peso: =A2-$A$1*C2.",
        "Arrastra A3:C3 hacia abajo 30 filas para tener 30 épocas visibles.",
        "Inserta un gráfico de la columna de pesos o de error para ver la convergencia.",
      ],
      result: "Una tabla de 30 filas donde el peso se acerca al valor óptimo y el error cae.",
    };
    c222.exercise = {
      title: "Simular 30 épocas en Excel",
      goal: "Desplegar el descenso del gradiente fila por fila y observar la convergencia.",
      steps: [
        "Crea una hoja con α en una celda fija y w inicial en otra.",
        "Crea columnas: época, w, gradiente, error.",
        "Escribe la fórmula de actualización en la fila 2 y arrástrala 29 veces más (30 épocas totales).",
        "Inserta un gráfico de error vs. época.",
        "Prueba con α = 0.01, 0.1 y 0.5 para ver la diferencia en la velocidad y estabilidad.",
      ],
      deliverable: "Una hoja con 30 épocas de actualización, un gráfico de convergencia y observaciones sobre el efecto de α.",
    };
    c222.lab = {
      title: "Simulador de iteraciones en Excel (30 épocas visibles)",
      excel: [
        "A1: tasa de aprendizaje alfa (p. ej. 0.1).",
        "A2: peso inicial w (p. ej. 0).",
        "B2: objetivo w_optimo = 4.",
        "C2: gradiente =2*(A2-4).",
        "A3: nuevo peso =A2-$A$1*C2, arrástrate hasta A31.",
        "Arrastra B2:C2 también para tener 30 filas.",
        "Graficar error o w vs. nro de fila.",
      ],
      colab: [
        "alpha = 0.1",
        "w = 0.0",
        "for i in range(30):",
        "    grad = 2*(w-4)",
        "    w = w - alpha*grad",
        "    print(i, w, (w-4)**2+2)",
      ],
    };
    c222.evaluation = {
      question: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje es demasiado grande?",
      options: [
        "El error baja muy suavemente y nunca sube.",
        "Los pasos son tan grandes que el modelo se pasa del mínimo; el error oscila o diverge.",
        "No ocurre nada; el modelo converge igual de bien.",
        "El modelo deja de actualizarse completamente.",
      ],
      answer: 1,
      explanation: "Con α excesiva, cada salto es tan grande que el modelo sobrepasa el mínimo, provocando oscilaciones o divergencia en la curva de error.",
    };
    c222.resources = {
      readings: [
        { title: "Tasa de aprendizaje en deep learning", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Cómo α afecta la optimización." },
        { title: "Descenso del gradiente", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual del algoritmo." },
      ],
      videos: [
        { title: "tasa de aprendizaje gradiente descendente alpha", url: "https://www.youtube.com/results?search_query=tasa+de+aprendizaje+alpha+gradiente+descendente", note: "Busca una explicación visual breve sobre el efecto de alpha." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular 30 épocas visibles." },
      ],
      sites: [
        { title: "PyTorch optimization tutorial", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Referencia de tasa de aprendizaje y optimización." },
      ],
    };
  }

  /* ---------- 2.2.3 Diagnóstico de convergencia ---------- */
  const c223 = window.LESSON_CONTENT_A["2.2.3"];
  if (c223) {
    c223.concept = [
      "Cuando entrenas un modelo, el error no siempre baja suavemente. Puede estabilizarse (convergencia estable), quedarse estancado (el error deja de cambiar), oscilar (sube y baja sin detenerse) o divergir (el error crece sin control porque la tasa de aprendizaje es excesiva).",
      "Diagnosticar visualmente qué le pasa a tu curva de error te dice exactamente qué ajustar: si oscila, baja la tasa de aprendizaje; si está estancada, súbela un poco o revisa los datos; si diverge, reduce drásticamente α. Saber leer la curva es más importante que correr más épocas a ciegas.",
      "Esta lección te enseña a reconocer cada comportamiento y a ajustar la tasa de aprendizaje en consecuencia, usando una tabla de diagnóstico de síntoma, causa y ajuste.",
      "El diagnóstico de convergencia es una habilidad de depuración: como un mecánico que escucha el motor y sabe si el problema es el aceite, las bujías o la transmisión, tú miras la curva y sabes si el problema es α, los datos o la arquitectura.",
    ];
    c223.mechanics = [
      "Convergencia estable: error baja y se estabiliza cerca del mínimo.",
      "Estancamiento: error deja de cambiar aunque siga habiendo épocas.",
      "Oscilación: error sube y baja repetidamente (α demasiado alta).",
      "Divergencia: error crece sin control (α excesiva).",
    ];
    c223.example = {
      title: "Tabla de diagnóstico de convergencia",
      steps: [
        "Ejecuta la simulación de 30 épocas con α = 0.1 y observa la curva: debería bajar suavemente (convergencia).",
        "Repite con α = 0.5: observa cómo el error salta arriba y abajo (oscilación).",
        "Repite con α = 1.0: observa cómo el error se dispara (divergencia).",
        "Repite con α = 0.001: observa cómo el error casi no cambia (estancamiento).",
        "Anota en cada caso el síntoma, la causa probable y el ajuste recomendado.",
      ],
      result: "Cuatro curvas diferentes que ilustran los cuatro comportamientos posibles del entrenamiento.",
    };
    c223.exercise = {
      title: "Diagnosticar curvas de error",
      goal: "Reconocer los cuatro comportamientos y decidir el ajuste de α.",
      steps: [
        "Ejecuta la simulación de 30 épocas con cuatro valores de α: 0.001, 0.1, 0.5, 1.0.",
        "Para cada uno, anota el comportamiento de la curva de error.",
        "Clasifica cada curva como convergencia, estancamiento, oscilación o divergencia.",
        "Escribe el ajuste de α que usarías en cada caso para mejorar.",
      ],
      deliverable: "Una hoja con cuatro curvas, su clasificación y el ajuste de α recomendado para cada una.",
    };
    c223.lab = {
      title: "Tabla de diagnóstico (Síntoma → Causa → Ajuste)",
      excel: [
        "Ejecuta 4 simulaciones con alpha: 0.001, 0.1, 0.5, 1.0.",
        "Para cada una registra el comportamiento del error en 30 épocas.",
        "Crea una tabla: columna A síntoma, B causa probable, C ajuste de alpha.",
        "Rellena: convergencia/estable/mantener; estancado/subir alpha; oscilacion/bajar alpha; divergencia/bajar alpha mucho.",
      ],
      colab: [
        "for alpha in [0.001, 0.1, 0.5, 1.0]:",
        "    w = 0.0",
        "    for i in range(30):",
        "        grad = 2*(w-4)",
        "        w = w - alpha*grad",
        "    print('alpha', alpha, 'w final', w, 'error', (w-4)**2+2)",
      ],
    };
    c223.evaluation = {
      question: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje (α) es demasiado grande?",
      options: [
        "El error baja de forma suave y estable en cada época.",
        "El parámetro salta demasiado y el error oscila o diverge en vez de converger.",
        "El modelo se detiene tras la primera época sin cambiar el parámetro.",
        "El error siempre baja, independientemente de α.",
      ],
      answer: 1,
      explanation: "Con α excesiva, cada actualización es tan grande que el modelo sobrepasa el mínimo repetidamente, provocando oscilaciones o divergencia.",
    };
    c223.resources = {
      readings: [
        { title: "Diagnóstico de convergencia", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Efecto de la tasa de aprendizaje en la optimización." },
        { title: "Curva de pérdida y convergencia", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de descenso del gradiente." },
      ],
      videos: [
        { title: "Convergencia oscilacion divergencia gradiente", url: "https://www.youtube.com/results?search_query=convergencia+oscilacion+divergencia+gradiente+descendente+tasa+de+aprendizaje", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular y diagnosticar curvas de error." },
      ],
      sites: [
        { title: "PyTorch optimization tutorial", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Referencia de tasa de aprendizaje." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-9.js cargado: lecciones 2.2.1, 2.2.2, 2.2.3 expandidas"); }
})();
