/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 5 (Transición a Python y Ecosistema)
   Lecciones 5.1.1, 5.1.2, 5.1.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["5.1.1"]) window.LESSON_CONTENT_C["5.1.1"] = {};
  if (!window.LESSON_CONTENT_C["5.1.2"]) window.LESSON_CONTENT_C["5.1.2"] = {};
  if (!window.LESSON_CONTENT_C["5.1.3"]) window.LESSON_CONTENT_C["5.1.3"] = {};

  /* ---------- 5.1.1 Primeros pasos en Google Colab ---------- */
  const c511 = window.LESSON_CONTENT_C["5.1.1"];
  if (c511) {
    c511.concept = [
      "Google Colab te permite ejecutar código en el navegador sin instalar nada en tu computadora. Es como un cuaderno de notas donde mezclas celdas de texto (explicaciones) con celdas de código que ejecutas una a una. Esto elimina la fricción de configurar entornos locales, que suele ser la primera causa de frustración al aprender a programar.",
      "Tu primera tarea es crear variables simples y leer los mensajes de error sin frustrarte. Un error no es un fracaso: es información que te dice qué revisar. Con la lógica que ya dominas de Excel, entenderás qué hace cada línea de Python antes de escribirla.",
      "Empezar en Colab te da resultados inmediatos y te deja concentrarte en la lógica, no en la instalación.",
      "Imagina que quieres cocinar una receta nueva. Puedes pasar tres días comprando ingredientes y configurando la cocina (instalar Python, configurar entornos virtuales, librerías), o puedes ir a una cocina ya equipada y empezar a cocinar inmediatamente (Colab). Colab es esa cocina lista para usar.",
      "Cuando estés listo para instalar Python en tu propia computadora, ya sabrás programar. La configuración del entorno será solo un detalle técnico, no una barrera que te impida empezar.",
    ];
    c511.mechanics = [
      "Google Colab: cuadernos en la nube que ejecutan Python en el navegador.",
      "Celdas de texto y código: explicación y ejecución separadas pero juntas.",
      "Variables básicas y ejecución de celdas paso a paso.",
      "Lectura e interpretación inicial de errores comunes en Python.",
    ];
    c511.example = {
      title: "Tu primera celda de código en Colab",
      steps: [
        "Abre Google Colab y crea un cuaderno nuevo.",
        "Escribe en una celda de código: mensaje = 'Hola IA' y ejecútala (Shift+Enter).",
        "Escribe en otra celda: print(mensaje) y ejecútala.",
        "Cambia el mensaje y vuelve a ejecutar para ver el resultado actualizado.",
        "Añade una celda de texto arriba para explicar qué hace el código.",
      ],
      result: "Un cuaderno de Colab con al menos dos celdas de código ejecutadas y una celda de texto explicativa.",
    };
    c511.exercise = {
      title: "Primeros pasos en Google Colab",
      goal: "Ejecutar celdas de código y leer errores básicos.",
      steps: [
        "Crea un cuaderno nuevo en Google Colab.",
        "Crea tres variables con números (p. ej. a = 3, b = 7, c = 2).",
        "Escribe una celda que calcule a + b * c e imprima el resultado.",
        "Introduce a propósito un error (p. ej. escribe una variable inexistente) y lee el mensaje de error.",
        "Corrige el error y vuelve a ejecutar hasta que funcione.",
      ],
      deliverable: "Un cuaderno de Colab con variables, un cálculo, un error intencional corregido y una celda de texto explicativa.",
    };
    c511.lab = {
      title: "Cuaderno base de inicio rápido en Google Colab",
      colab: [
        "# Tu primer cuaderno de Colab",
        "mensaje = 'Estoy aprendiendo IA desde Excel'",
        "print(mensaje)",
        "a = 3",
        "b = 7",
        "c = 2",
        "resultado = a + b * c",
        "print('Resultado:', resultado)",
      ],
      excel: [],
    };
    c511.evaluation = {
      question: "¿Qué ventaja tiene empezar en Google Colab frente a configurar Python en local cuando das tus primeros pasos en Python?",
      options: [
        "Que Colab es más lento que Python local.",
        "Que no instalas nada, todo corre en el navegador y puedes mezclar texto y código en un mismo cuaderno.",
        "Que Colab solo funciona con Excel.",
        "Que en Colab no se pueden leer errores de código.",
      ],
      answer: 1,
      explanation: "Colab elimina la fricción de instalación y te permite centrarte en la lógica, viendo resultados inmediatos en el navegador.",
    };
    c511.resources = {
      readings: [
        { title: "Google Colab para principiantes", url: "https://colab.research.google.com/", note: "Entorno oficial de cuadernos en la nube." },
        { title: "Variables en Python", url: "https://www.python.org/", note: "Concepto de variable en el lenguaje." },
      ],
      videos: [
        { title: "Primeros pasos Google Colab Python", url: "https://www.youtube.com/results?search_query=primeros+pasos+Google+Colab+Python+principiantes", note: "Busca una explicación visual breve de Colab." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Cuadernos de Python sin instalación." },
      ],
      sites: [
        { title: "Python.org", url: "https://www.python.org/", note: "Sitio oficial del lenguaje Python." },
      ],
    };
  }

  /* ---------- 5.1.2 Tablas y cálculos en Python (Pandas y NumPy) ---------- */
  const c512 = window.LESSON_CONTENT_C["5.1.2"];
  if (c512) {
    c512.concept = [
      "Las tablas de Excel se traducen directamente a DataFrames de Pandas y los rangos numéricos a arrays de NumPy. Un DataFrame es como una hoja de cálculo con filas, columnas y nombres; un array de NumPy es un bloque numérico homogéneo sobre el que haces operaciones vectorizadas. En lugar de arrastrar fórmulas hacia abajo, escribes una operación que se aplica a toda la columna de una vez.",
      "Conectar tu experiencia de hojas de cálculo con estas herramientas estándar de datos te permite pasar de Excel a Python sin perder el significado de lo que haces. Cada operación que hacías a mano ahora se expresa en una línea de código.",
      "Esta lección es el puente concreto entre el mundo de celdas y el mundo de arrays.",
      "Un DataFrame es como una hoja de Excel con encabezados de columna. Un array de NumPy es como un rango de celdas solo con números, sin encabezados. Ambos son estructuras que ya conoces, solo con otro nombre.",
      "La gran ventaja de Python es que las operaciones se aplican a toda la columna de una vez, sin tener que arrastrar fórmulas fila por fila. Eso se llama vectorización y es mucho más rápido.",
    ];
    c512.mechanics = [
      "DataFrame de Pandas: tabla con filas, columnas y nombres, como Excel.",
      "Array de NumPy: bloque numérico homogéneo, como un rango de Excel.",
      "Operaciones vectorizadas: aplicar una operación a toda una columna de una vez.",
      "Selección de filas y columnas en código.",
    ];
    c512.example = {
      title: "De una tabla de Excel a un DataFrame",
      steps: [
        "En Excel tienes una tabla con columnas 'horas' y 'nota'.",
        "En Python: df = pd.DataFrame({'horas': [1,2,3,4,5], 'nota': [50,60,65,75,85]}).",
        "Calcula el promedio de notas: df['nota'].mean().",
        "Crea una columna nueva con una operación vectorizada: df['doble'] = df['horas'] * 2.",
        "Compara el resultado con lo que harías en Excel con fórmulas arrastradas.",
      ],
      result: "Un DataFrame con operaciones vectorizadas que equivalen a fórmulas de Excel aplicadas a columnas enteras.",
    };
    c512.exercise = {
      title: "Traducir una tabla de Excel a Pandas",
      goal: "Crear un DataFrame y hacer operaciones vectorizadas.",
      steps: [
        "Crea un DataFrame con al menos 3 columnas y 5 filas (puedes usar datos del curso).",
        "Calcula el promedio de una columna numérica.",
        "Crea una columna nueva con una operación entre dos columnas existentes.",
        "Filtra las filas donde una columna supere un umbral.",
        "Escribe una frase comparando cuánto código necesitas frente a arrastrar fórmulas en Excel.",
      ],
      deliverable: "Un cuaderno de Colab con un DataFrame, operaciones vectorizadas y un filtro, con comentarios explicando la equivalencia con Excel.",
    };
    c512.lab = {
      title: "Tabla de traducción Excel ↔ Pandas/NumPy",
      colab: [
        "import pandas as pd",
        "import numpy as np",
        "df = pd.DataFrame({'x':[1,2,3,4,5], 'y':[10,20,30,40,50]})",
        "print('promedio y:', df['y'].mean())",
        "df['doble_x'] = df['x'] * 2",
        "filtro = df[df['y'] > 30]",
        "print(filtro)",
        "arr = np.array([1,2,3,4,5])",
        "print('array * 2:', arr * 2)",
      ],
      excel: [
        "A1:B1 encabezados: x, y.",
        "A2:A6 valores 1 a 5.",
        "B2:B6 valores 10, 20, 30, 40, 50.",
        "C2: =A2*2, arrástrate.",
      ],
    };
    c512.evaluation = {
      question: "¿Qué representan en Python un DataFrame de Pandas y un array de NumPy en comparación con las estructuras que usabas en Excel?",
      options: [
        "Un DataFrame es como un gráfico; un array es como una celda.",
        "DataFrame es equivalente a una tabla de Excel; array de NumPy es equivalente a un rango numérico homogéneo.",
        "Son lo mismo que una hoja de Excel, solo que con otro nombre.",
        "Solo se usan en estadística avanzada, no en datos simples.",
      ],
      answer: 1,
      explanation: "Un DataFrame es tu tabla de Excel con filas y columnas; un array es un bloque numérico como un rango de celdas.",
    };
    c512.resources = {
      readings: [
        { title: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Puente de Excel a DataFrames." },
        { title: "NumPy arrays", url: "https://numpy.org/doc/stable/", note: "Equivalente de rangos numéricos de Excel." },
      ],
      videos: [
        { title: "Pandas DataFrame desde Excel", url: "https://www.youtube.com/results?search_query=Pandas+DataFrame+desde+Excel+equivalencia", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar Pandas y NumPy." },
      ],
      sites: [
        { title: "Pandas documentation", url: "https://pandas.pydata.org/docs/", note: "Referencia oficial de Pandas." },
      ],
    };
  }

  /* ---------- 5.1.3 Visualización con Matplotlib ---------- */
  const c513 = window.LESSON_CONTENT_C["5.1.3"];
  if (c513) {
    c513.concept = [
      "Matplotlib te permite generar gráficos de dispersión, líneas de ajuste y curvas de pérdida desde Python, replicando en código las visualizaciones que antes armabas con el menú de gráficos de Excel. La diferencia es que ahora el gráfico se genera automáticamente a partir de tus datos y puedes modificarlo con unas pocas líneas.",
      "Inspeccionar datos y resultados gráficamente desde el cuaderno te da una retroalimentación inmediata: ves si la recta de ajuste sigue los puntos, si la curva de pérdida baja o si hay valores atípicos. Esta lectura visual es la misma que hacías en Excel, ahora automatizada.",
      "Esta lección te enseña a crear las mismas visualizaciones de Excel en Python, cerrando el puente entre ambos mundos.",
      "En Excel, hacer un gráfico requiere hacer clic en menús y botones. En Python, escribes unas líneas de código y el gráfico aparece. Si cambias los datos, el gráfico se actualiza automáticamente cuando vuelves a ejecutar la celda. Eso es reproducible y auditable.",
    ];
    c513.mechanics = [
      "Gráficos de dispersión: puntos de datos en un plano.",
      "Líneas de ajuste: recta o curva que sigue la tendencia de los puntos.",
      "Curvas de pérdida: error a lo largo de las épocas de entrenamiento.",
      "Inspección visual de datos y resultados desde Python.",
    ];
    c513.example = {
      title: "Gráfico de dispersión y línea de ajuste en Matplotlib",
      steps: [
        "Importa matplotlib.pyplot como plt.",
        "Crea dos listas: x = [1,2,3,4,5] y y = [50,60,65,75,85].",
        "Dibuja los puntos: plt.scatter(x, y).",
        "Dibuja la recta de ajuste: plt.plot(x, [60,64,68,72,76]).",
        "Añade etiquetas y muestra: plt.xlabel, plt.ylabel, plt.show().",
        "Compara el resultado con el gráfico de dispersión de Excel.",
      ],
      result: "Un gráfico con puntos de datos y una línea de ajuste, generado desde código.",
    };
    c513.exercise = {
      title: "Reproducir visualizaciones de Excel en Python",
      goal: "Crear gráficos de dispersión y líneas con Matplotlib.",
      steps: [
        "Crea un cuaderno de Colab con una lista de datos (p. ej. horas y notas).",
        "Genera un gráfico de dispersión con plt.scatter.",
        "Añade una línea de ajuste con plt.plot.",
        "Etiqueta los ejes y da un título al gráfico.",
        "Escribe una frase sobre qué aprendiste al ver los mismos datos en código y en Excel.",
      ],
      deliverable: "Un cuaderno de Colab con un gráfico de dispersión y línea de ajuste generados con Matplotlib.",
    };
    c513.lab = {
      title: "Cuaderno con plantillas gráficas reproducibles",
      colab: [
        "import matplotlib.pyplot as plt",
        "x = [1,2,3,4,5]",
        "y = [50,60,65,75,85]",
        "plt.scatter(x, y)",
        "plt.plot(x, [60,64,68,72,76], color='orange')",
        "plt.xlabel('Horas de estudio')",
        "plt.ylabel('Nota')",
        "plt.title('Regresión lineal')",
        "plt.show()",
      ],
      excel: [
        "Hoja con gráfico de dispersión de horas vs nota y recta de ajuste.",
      ],
    };
    c513.evaluation = {
      question: "¿Qué gráficos de Excel puedes reproducir directamente con Matplotlib?",
      options: [
        "Solo gráficos de torta.",
        "Gráficos de dispersión, líneas de ajuste y curvas de pérdida.",
        "Solo gráficos de barras.",
        "Ninguno; Matplotlib no hace gráficos.",
      ],
      answer: 1,
      explanation: "Matplotlib permite crear dispersión, líneas de ajuste y curvas de pérdida, equivalentes a las visualizaciones de Excel.",
    };
    c513.resources = {
      readings: [
        { title: "Matplotlib tutorial", url: "https://matplotlib.org/stable/", note: "Librería oficial de gráficos de Python." },
        { title: "Gráficos de dispersión en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Crear scatter plots en Excel." },
      ],
      videos: [
        { title: "Matplotlib grafico de dispersión Python", url: "https://www.youtube.com/results?search_query=Matplotlib+grafico+de+dispersion+Python+principiantes", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar Matplotlib." },
      ],
      sites: [
        { title: "Matplotlib documentation", url: "https://matplotlib.org/stable/", note: "Referencia oficial de gráficos en Python." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-15.js cargado: lecciones 5.1.1, 5.1.2, 5.1.3 expandidas"); }
})();
