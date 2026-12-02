/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 4.2 (Límites de Excel y Puente al Código)
   Lecciones 4.2.1, 4.2.2, 4.2.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_B = window.LESSON_CONTENT_B || {};
  if (!window.LESSON_CONTENT_B["4.2.1"]) window.LESSON_CONTENT_B["4.2.1"] = {};
  if (!window.LESSON_CONTENT_B["4.2.2"]) window.LESSON_CONTENT_B["4.2.2"] = {};
  if (!window.LESSON_CONTENT_B["4.2.3"]) window.LESSON_CONTENT_B["4.2.3"] = {};

  /* ---------- 4.2.1 Solver y Monte Carlo ---------- */
  const c421 = window.LESSON_CONTENT_B["4.2.1"];
  if (c421) {
    c421.concept = [
      "Excel tiene herramientas avanzadas que cierran el bloque sin código: Solver busca automáticamente los parámetros que minimizan una celda objetivo (como el error), y las simulaciones de Monte Carlo repiten cálculos con valores aleatorios para explorar resultados. Son útiles para optimización y estimación, pero tienen un techo práctico: no escalan a redes grandes ni a datasets masivos.",
      "Conocer este techo es tan importante como saber usarlas: te dice hasta dónde puedes llegar con Excel y cuándo el salto a código es una necesidad técnica, no un capricho. Solver y Monte Carlo son herramientas de exploración, no sustitutos de un framework de deep learning.",
      "Esta lección te muestra el alcance y los límites de estas herramientas dentro de una hoja de cálculo.",
      "Solver es como tener un asistente que prueba miles de combinaciones de parámetros y te dice cuál da el mejor resultado. Monte Carlo es como lanzar miles de dados para ver qué tan probable es un resultado. Ambos son potentes para problemas pequeños, pero no reemplazan a Python cuando trabajas con millones de datos.",
    ];
    c421.mechanics = [
      "Solver: optimización que busca minimizar o maximizar una celda objetivo.",
      "Monte Carlo: simulaciones repetidas con muestreo aleatorio.",
      "Alcance práctico: útiles para problemas pequeños, límite con datasets grandes o redes con millones de parámetros.",
    ];
    c421.example = {
      title: "Usar Solver para ajustar una regresión",
      steps: [
        "En una hoja con una regresión lineal, pon el error (MAE o MSE) en una celda objetivo.",
        "Ve a Datos > Solver, establece el objetivo como esa celda de error a minimizar.",
        "Selecciona las celdas de pesos y sesgo como celdas variables.",
        "Ejecuta Solver y observa cómo encuentra los valores que reducen el error.",
        "Compara el resultado con tu ajuste manual anterior.",
      ],
      result: "Solver encuentra automáticamente los pesos que minimizan el error de la regresión.",
    };
    c421.exercise = {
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
    };
    c421.lab = {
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
    };
    c421.evaluation = {
      question: "¿Qué puedes resolver con Solver y Monte Carlo dentro de Excel?",
      options: [
        "Cualquier problema de IA, sin importar su tamaño.",
        "Solver optimiza parámetros minimizando una celda objetivo; Monte Carlo explora resultados con muestreo aleatorio. Ambos son útiles pero no escalan a redes grandes.",
        "Solo se pueden usar para sumar columnas.",
        "Reemplazan completamente a Python y a las librerías de deep learning.",
      ],
      answer: 1,
      explanation: "Solver y Monte Carlo son útiles para problemas pequeños, pero tienen un techo práctico y no reemplazan a un framework al escalar.",
    };
    c421.resources = {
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
    };
  }

  /* ---------- 4.2.2 Frontera tecnológica ---------- */
  const c422 = window.LESSON_CONTENT_B["4.2.2"];
  if (c422) {
    c422.concept = [
      "Hay un punto en el que Excel deja de ser la herramienta adecuada: cuando los datos no caben en las filas disponibles, cuando el cálculo se vuelve lento, o cuando la red tiene millones de parámetros y necesita hardware acelerado como GPU. Reconocer este punto no es un fracaso de Excel, sino una señal de que el problema ha crecido y el salto a código es una necesidad técnica natural.",
      "En esta lección analizas los límites de filas, memoria y velocidad de las hojas de cálculo frente a datasets grandes, y entiendes por qué redes grandes y entrenamientos masivos requieren Python y GPU. El objetivo es que no veas el código como un muro, sino como el siguiente paso lógico una vez dominas la lógica en Excel.",
      "Esta es la frontera tecnológica: saber cuándo Excel es suficiente y cuándo necesitas algo más potente.",
      "Excel es como una bicicleta: perfecta para recorrer el barrio, pero no para cruzar el país. Python con GPU es como un avión: más complejo de operar, pero capaz de llegar a lugares que Excel simplemente no puede alcanzar.",
    ];
    c422.mechanics = [
      "Límites de filas, memoria y velocidad en hojas de cálculo.",
      "Datasets grandes que superan la capacidad de Excel.",
      "Redes con millones de parámetros que requieren Python y GPU.",
      "Salto a código como necesidad técnica, no como capricho.",
    ];
    c422.example = {
      title: "Reconocer la frontera de Excel",
      steps: [
        "Intenta cargar en Excel un dataset con 100,000 filas y observa el rendimiento.",
        "Compara con el mismo cálculo en Python (Pandas) y nota la diferencia de velocidad.",
        "Imagina una red con millones de parámetros: ¿cuántas celdas necesitarías? ¿Es práctico?",
        "Anota dos señales claras de que Excel ya no es suficiente para tu problema.",
        "Escribe cuándo consideraría el salto a Python como una decisión técnica, no opcional.",
      ],
      result: "Una lista de señales que indican cuándo Excel se queda corto y por qué Python/GPU es el siguiente paso.",
    };
    c422.exercise = {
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
    };
    c422.lab = {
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
    };
    c422.evaluation = {
      question: "Menciona dos señales claras de que un problema ya superó la frontera práctica de Excel y justifica el paso a Python.",
      options: [
        "Que Excel se vea bonito y que tenga colores.",
        "Demasiadas filas/columnas que vuelven lentas las hojas y gráficos; redes con millones de parámetros que requieren GPU y automatización.",
        "Que no te gusten las fórmulas de Excel.",
        "Que Python sea más moderno sin importar el tamaño del problema.",
      ],
      answer: 1,
      explanation: "Cuando los datos no caben o vuelven lentos los cálculos, y cuando las redes son tan grandes que exigen GPU y automatización, Python es el paso técnico necesario.",
    };
    c422.resources = {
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
    };
  }

  /* ---------- 4.2.3 Mapa de equivalencia Excel ↔ Python ---------- */
  const c423 = window.LESSON_CONTENT_B["4.2.3"];
  if (c423) {
    c423.concept = [
      "Todo lo que hiciste en Excel tiene un equivalente en Python: rangos y tablas se convierten en arrays de NumPy o DataFrames de Pandas; una celda de parámetro se convierte en una variable o tensor; las fórmulas arrastradas se convierten en operaciones vectorizadas que se aplican a toda una columna de una vez. Conocer esta correspondencia te prepara mentalmente para iniciar el trabajo en Python sin perder la intuición que construiste en celdas.",
      "El objetivo de esta lección es que llegues al Bloque II sabiendo exactamente qué va a hacer el código. Ya no aprenderás Python desde cero: traducirás a código lo que ya entiendes visualmente en Excel.",
      "El puente de equivalencia es la clave para que la transición sea suave y no una ruptura brusca.",
      "Es como aprender a conducir un automóvil después de andar en bicicleta: los conceptos son similares (dirección, frenos, acelerador), pero los controles son diferentes. Ya sabes adónde quieres ir, solo necesitas aprender los nuevos controles.",
    ];
    c423.mechanics = [
      "Correspondencia celdas/rangos de Excel ↔ tensores/capas en código.",
      "Tabla de Excel → DataFrame de Pandas o array de NumPy.",
      "Celda de parámetro → variable o tensor en código.",
      "Fórmula arrastrada → operación vectorizada.",
    ];
    c423.example = {
      title: "Mapa de equivalencia Excel → Python",
      steps: [
        "En Excel: columna A (entradas), columna B (pesos), celda C (resultado =A*B).",
        "En Python: x = np.array([...]), w = np.array([...]), y = x * w.",
        "Compara que ambos dan el mismo resultado fila por fila.",
        "Anota la equivalencia: rango de Excel = array de NumPy; celda de parámetro = variable; fórmula arrastrada = operación vectorizada.",
      ],
      result: "Una tabla de dos columnas donde cada operación de Excel tiene su equivalente en Python.",
    };
    c423.exercise = {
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
    };
    c423.lab = {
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
    };
    c423.evaluation = {
      question: "¿Cómo se traduce una columna de Excel al mundo de Python?",
      options: [
        "No se puede traducir; Python no lee columnas de Excel.",
        "Una columna se convierte en un array de NumPy o en una columna de un DataFrame de Pandas, y las fórmulas arrastradas en operaciones vectorizadas.",
        "Solo se puede traducir si usas macros de Excel.",
        "Cada columna de Excel es un archivo Python independiente.",
      ],
      answer: 1,
      explanation: "Un rango o columna de Excel es un array de NumPy; una tabla es un DataFrame; y arrastrar una fórmula es una operación vectorizada sobre todo el array.",
    };
    c423.resources = {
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
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-14.js cargado: lecciones 4.2.1, 4.2.2, 4.2.3 expandidas"); }
})();
