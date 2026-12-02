/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 2.1 (Regresión y Funciones de Pérdida)
   Lecciones 2.1.1, 2.1.2, 2.1.3
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 2.1.1 La ecuación de la recta ---------- */
  const c211 = window.LESSON_CONTENT_A["2.1.1"];
  if (c211) {
    c211.concept = [
      "La regresión lineal es el modelo más simple de predicción: asume que la salida crece (o decrece) de forma proporcional a la entrada. Su ecuación es y = w·x + b, donde w es la pendiente (cuánto cambia y por cada unidad de x) y b es el intercepto (el valor de y cuando x es cero).",
      "Geométricamente, w controla la inclinación de la recta y b controla su altura. Al modificar estos dos parámetros en Excel, ves en tiempo real cómo la recta se acerca o se aleja de los puntos de datos. Entender esto visualmente es la base de todo modelo predictivo.",
      "Esta lección te enseña a calcular predicciones fila por fila con parámetros ajustables, sin escribir código, para que entiendas qué hace realmente un modelo lineal antes de ver librerías complejas.",
      "Piensa en la pendiente como el 'precio por hora' de estudio: si w = 7, cada hora extra te da 7 puntos más. El intercepto b es tu 'nota base' si no estudias nada: si b = 45, empiezas con 45 aunque no hagas nada.",
      "Una vez que entiendes y = w·x + b en Excel, ya entiendes el 80% de lo que ocurre dentro de una regresión en Python. Solo cambia el nombre de las variables.",
    ];
    c211.mechanics = [
      "Ecuación de la recta: y = w·x + b.",
      "Pendiente (w): cuánto cambia la predicción por cada unidad de entrada.",
      "Intercepto (b): valor de predicción cuando la entrada es cero.",
      "Predicción fila por fila con parámetros ajustables.",
    ];
    c211.example = {
      title: "Recta que predice notas por horas de estudio",
      steps: [
        "En A2:A6 pon horas de estudio (1 a 5).",
        "En B2:B6 pon notas reales (50, 60, 65, 75, 85).",
        "En E2 pon w (pendiente) inicial 6, en E3 pon b (intercepto) inicial 45.",
        "En C2 escribe la predicción: =A2*$E$2+$E$3 y arrástrala hasta C6.",
        "Cambia E2 y E3 y observa cómo la recta (predicción en C) se acerca o aleja de las notas reales en B.",
      ],
      result: "Una hoja donde modificar dos celdas (w y b) mueve toda la recta de predicción.",
    };
    c211.exercise = {
      title: "Ajustar una recta a datos",
      goal: "Encontrar valores de w y b que hagan que la recta se acerque a los puntos.",
      steps: [
        "Crea una hoja con 6 pares de entrada/salida (p. ej. horas y nota).",
        "Crea dos celdas para w y b con valores iniciales cualquiera.",
        "Escribe la fórmula de predicción en una columna y arrástrala.",
        "Prueba distintos valores de w y b hasta que las predicciones se acerquen a los valores reales.",
        "Anota los valores de w y b que mejor funcionaron.",
      ],
      deliverable: "Una hoja con datos, parámetros ajustables, columna de predicción y los mejores valores de w y b encontrados.",
    };
    c211.lab = {
      title: "Plantilla interactiva de regresión lineal",
      excel: [
        "A2:A6: horas de estudio.",
        "B2:B6: nota real.",
        "E2: peso w (inicial 6).",
        "E3: sesgo b (inicial 45).",
        "C2: =A2*$E$2+$E$3, arrástrate hasta C6.",
        "Opcional: insertar gráfico de dispersión con A:B y añadir la recta de C.",
      ],
      colab: [
        "import numpy as np",
        "x = np.array([1,2,3,4,5])",
        "y = np.array([50,60,65,75,85])",
        "w, b = 6, 45",
        "pred = w*x + b",
        "print(pred)",
      ],
    };
    c211.evaluation = {
      question: "¿Qué efecto tiene modificar la pendiente y el intercepto sobre la recta predicha?",
      options: [
        "Solo cambia el color de la recta.",
        "La pendiente controla la inclinación y el intercepto controla la altura donde cruza el eje vertical.",
        "No tienen efecto; la recta siempre es la misma.",
        "Solo afectan a la primera fila de datos.",
      ],
      answer: 1,
      explanation: "w (pendiente) determina cuán inclinada está la recta; b (intercepto) determina dónde cruza el eje vertical cuando x es cero.",
    };
    c211.resources = {
      readings: [
        { title: "Regresión lineal", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html", note: "Modelo lineal de referencia." },
        { title: "Ecuación de la recta", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:linear-equations", note: "Pendiente e intercepto explicados." },
      ],
      videos: [
        { title: "Regresion lineal Excel pendiente intercepto", url: "https://www.youtube.com/results?search_query=regresion+lineal+excel+pendiente+intercepto", note: "Busca una demostración visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir plantillas de regresión lineal." },
      ],
      sites: [
        { title: "Khan Academy - Ecuaciones lineales", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:linear-equations", note: "Concepto de pendiente e intercepto." },
      ],
    };
  }

  /* ---------- 2.1.2 Cuantificación del error (MAE vs. MSE) ---------- */
  const c212 = window.LESSON_CONTENT_A["2.1.2"];
  if (c212) {
    c212.concept = [
      "Un modelo nunca acierta perfectamente, así que necesitas medir cuánto se equivoca. El error por fila es la diferencia entre la predicción y el valor real. Para resumir todo ese error en un solo número, usas funciones de pérdida (loss).",
      "El Error Absoluto Medio (MAE) promedia los errores absolutos: todos los errores pesan de forma proporcional. El Error Cuadrático Medio (MSE) eleva cada error al cuadrado antes de promediar, lo que hace que los fallos grandes pesen mucho más que los pequeños. MSE produce curvas suaves y es sensible a valores atípicos, mientras que MAE es más robusta.",
      "Graficar cómo cambia el error al mover un parámetro te da intuición sobre por qué el modelo se mueve en una dirección u otra durante el entrenamiento.",
      "Imagina que tu modelo predice el precio de una casa. Si se equivoca por 1000 dólares, no es grave. Si se equivoca por 100000, es un problema grave. MSE castiga ese error grande mucho más que MAE, lo que obliga al modelo a tomar en serio los errores grandes.",
    ];
    c212.mechanics = [
      "Error por fila: predicción menos valor real.",
      "MAE: promedio de errores absolutos (todos pesan igual).",
      "MSE: promedio de errores al cuadrado (fallos grandes pesan más).",
      "Curva de pérdida: cómo cambia el error al variar un parámetro.",
    ];
    c212.example = {
      title: "MAE vs. MSE con un fallo grande",
      steps: [
        "En A2:A5 pon 4 errores de ejemplo: 1, 2, 3, 10.",
        "En B2:B5 calcula valores absolutos: =ABS(A2) y arrástrala.",
        "En C2:C5 calcula errores al cuadrado: =A2^2 y arrástrala.",
        "En B7 calcula MAE: =PROMEDIO(B2:B5).",
        "En C7 calcula MSE: =PROMEDIO(C2:C5).",
        "Observa que el error 10 domina el MSE pero no tanto el MAE.",
      ],
      result: "Dos números que muestran cómo MSE castiga más los fallos grandes que MAE.",
    };
    c212.exercise = {
      title: "Comparar MAE y MSE",
      goal: "Ver cómo cada función de pérdida trata los fallos grandes.",
      steps: [
        "Crea una columna con 5 errores de ejemplo, incluyendo uno muy grande (p. ej. 1, 2, 1, 15, 1).",
        "Calcula el MAE con PROMEDIO de valores absolutos.",
        "Calcula el MSE con PROMEDIO de valores al cuadrado.",
        "Elimina el error grande y recalcula ambos. Observa cuál cambia más.",
        "Escribe una frase sobre qué función es más sensible a valores atípicos.",
      ],
      deliverable: "Una hoja con 5 errores, MAE, MSE y una observación escrita sobre la sensibilidad a atípicos.",
    };
    c212.lab = {
      title: "Cálculo de MAE/MSE y curva de error",
      excel: [
        "A2:A6: 5 errores (incluir uno grande).",
        "B2:B6: =ABS(A2) y arrástrate.",
        "C2:C6: =A2^2 y arrástrate.",
        "B8: =PROMEDIO(B2:B6) (MAE).",
        "C8: =PROMEDIO(C2:C6) (MSE).",
        "Borrar el error grande y observar cambios en B8 y C8.",
      ],
      colab: [
        "errores = [1, 2, 1, 15, 1]",
        "mae = sum(abs(e) for e in errores)/len(errores)",
        "mse = sum(e**2 for e in errores)/len(errores)",
        "print('MAE:', mae, 'MSE:', mse)",
      ],
    };
    c212.evaluation = {
      question: "¿Cuál es la diferencia práctica entre usar MAE y MSE para medir el error cuando un modelo comete un fallo muy grande en una fila?",
      options: [
        "MAE y MSE siempre dan el mismo resultado.",
        "MSE eleva el error al cuadrado, así que un fallo grande pesa mucho más que en MAE.",
        "MAE es más lenta de calcular que MSE.",
        "MSE ignora los fallos grandes y solo mira los pequeños.",
      ],
      answer: 1,
      explanation: "Al elevar al cuadrado, MSE amplifica desproporcionadamente los errores grandes, mientras que MAE los trata de forma proporcional.",
    };
    c212.resources = {
      readings: [
        { title: "MAE vs MSE", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Métricas de error para regresión." },
        { title: "Funciones de pérdida", url: "https://www.khanacademy.org/math/statistics-probability", note: "Concepto de error y dispersión." },
      ],
      videos: [
        { title: "MAE vs MSE error cuadratico", url: "https://www.youtube.com/results?search_query=MAE+vs+MSE+error+cuadratico+medio+excel", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para calcular MAE y MSE." },
      ],
      sites: [
        { title: "Scikit-learn metrics", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Referencia de métricas de error." },
      ],
    };
  }

  /* ---------- 2.1.3 Regresión múltiple y polinómica ---------- */
  const c213 = window.LESSON_CONTENT_A["2.1.3"];
  if (c213) {
    c213.concept = [
      "No todas las relaciones entre variables son una línea recta. A veces los datos forman una curva. La regresión polinómica permite modelar esas relaciones creando columnas auxiliares: si x es tu entrada, creas x², x³, etc., y usas esas columnas como entradas adicionales en una fórmula lineal.",
      "El truco es que el modelo sigue siendo lineal en sus parámetros (pesos), aunque la relación con x original sea curva. Cada columna nueva aporta un peso que Excel puede ajustar, así que puedes combinar x, x² y x³ para capturar patrones curvos sin salir de una hoja de cálculo.",
      "Esta lección te muestra cómo incorporar más variables de entrada o columnas auxiliares para ajustar curvas, ampliando tu primer modelo lineal sin programar.",
      "Por ejemplo, si estás prediciendo el crecimiento de una planta, la relación entre luz y altura no es una línea recta: al principio crece rápido, luego se estanca. Una columna x² puede capturar esa curvatura sin dejar de ser un modelo lineal en sus parámetros.",
    ];
    c213.mechanics = [
      "Regresión múltiple: más de una variable de entrada en columnas separadas.",
      "Columnas auxiliares: x², x³ para capturar patrones curvos.",
      "Modelo lineal en parámetros pero no lineal en x original.",
      "Combinar columnas para ajustar relaciones curvas.",
    ];
    c213.example = {
      title: "Ajustar una curva cuadrática",
      steps: [
        "En A2:A6 pon valores de x (1 a 5).",
        "En B2:B6 pon x² (1, 4, 9, 16, 25).",
        "En C2:C6 pon y real (2, 5, 10, 17, 26, que es x²+1).",
        "En E2:E4 pon tres parámetros: w1, w2, b (iniciales 0, 0, 0).",
        "En D2 escribe la predicción: =A2*$E$2+B2*$E$3+$E$4 y arrástrala.",
        "Ajusta w1, w2 y b hasta que D se acerque a C.",
      ],
      result: "Una hoja donde combinar x y x² predice una curva cuadrática.",
    };
    c213.exercise = {
      title: "Modelar una relación curva",
      goal: "Usar columnas x y x² para ajustar datos curvos.",
      steps: [
        "Crea una hoja con x en A y y real en B (datos que siguen una curva).",
        "Crea la columna x² en C.",
        "Crea tres celdas de parámetros (w1, w2, b).",
        "Escribe la predicción: =A*w1 + C*w2 + b y arrástrala.",
        "Ajusta los parámetros hasta que la predicción se acerque a y real.",
      ],
      deliverable: "Una hoja con x, x², parámetros, columna de predicción y los valores finales de los parámetros.",
    };
    c213.lab = {
      title: "Regresión lineal y polinómica con gráfico combinado",
      excel: [
        "A2:A6: valores de x.",
        "B2:B6: x² (potencia 2).",
        "C2:C6: y real (curva).",
        "E2:E4: parámetros w1, w2, b.",
        "D2: =A2*$E$2+B2*$E$3+$E$4, arrástrate hasta D6.",
        "Insertar gráfico combinado: dispersión de C y línea de D.",
      ],
      colab: [
        "import numpy as np",
        "x = np.array([1,2,3,4,5])",
        "x2 = x**2",
        "y = x**2 + 1",
        "w1, w2, b = 0, 1, 1",
        "pred = w1*x + w2*x2 + b",
        "print(pred)",
      ],
    };
    c213.evaluation = {
      question: "¿Cómo puede un modelo lineal ajustar una relación curva en los datos?",
      options: [
        "No puede; solo puede dibujar líneas rectas.",
        "Añadiendo columnas auxiliares como x² o x³, el modelo sigue siendo lineal en sus parámetros pero curva en x.",
        "Usando más filas de datos.",
        "Eliminando los valores atípicos.",
      ],
      answer: 1,
      explanation: "Las columnas x², x³ permiten que el modelo capture curvatura mientras los pesos siguen combinándose de forma lineal.",
    };
    c213.resources = {
      readings: [
        { title: "Regresión polinómica", url: "https://scikit-learn.org/stable/modules/linear_model.html#polynomial-regression", note: "Extender regresión lineal con polinomios." },
        { title: "Columnas auxiliares en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Crear columnas derivadas (x², x³)." },
      ],
      videos: [
        { title: "Regresion polinomica Excel x al cuadrado", url: "https://www.youtube.com/results?search_query=regresion+polinomica+excel+x+al+cuadrado", note: "Busca una demostración visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para crear columnas auxiliares y modelos polinómicos." },
      ],
      sites: [
        { title: "Scikit-learn polynomial regression", url: "https://scikit-learn.org/stable/modules/linear_model.html#polynomial-regression", note: "Referencia de regresión polinómica." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-8.js cargado: lecciones 2.1.1, 2.1.2, 2.1.3 expandidas"); }
})();
