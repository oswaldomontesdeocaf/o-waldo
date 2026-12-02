/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 1.2 (Estadísticas y calidad del dato)
   Lecciones 1.2.1, 1.2.2, 1.2.3
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1.2.1 Promedios y dispersión ---------- */
  const c121 = window.LESSON_CONTENT_A["1.2.1"];
  if (c121) {
    c121.concept = [
      "La media y la mediana resumen un conjunto de números en un solo valor, pero reaccionan de forma muy distinta ante valores extremos. La media suma todo y divide entre el número de datos, así que un valor atípico la desplaza. La mediana solo depende del orden de los datos, así que ignora la magnitud de los extremos.",
      "La desviación estándar mide la dispersión: qué tan separados están los datos de la media. Una desviación pequeña significa que los datos se agrupan cerca de la media; una grande indica que están muy dispersos. Juntos, estos conceptos te permiten entender la curva de campana sin fórmulas complejas de cálculo.",
      "En Excel puedes calcular todo esto con funciones simples y visualizar la campana en un gráfico, lo que te da intuición sobre la variabilidad de tus datos antes de modelar nada.",
      "Piensa en el ingreso promedio de un grupo: si entra una persona millonaria, la media sube mucho, pero la mediana casi no se mueve. Eso es porque la mediana solo se preocupa por quién está en el medio, no por cuánto gana el más rico.",
      "Entender estas medidas es fundamental antes de entrenar cualquier modelo, porque los datos con mucha dispersión afectan cómo se ajustan los pesos y cómo se mide el error.",
    ];
    c121.mechanics = [
      "Media: promedio aritmético, sensible a valores extremos.",
      "Mediana: valor del medio cuando se ordenan los datos, robusta ante extremos.",
      "Desviación estándar: medida de dispersión alrededor de la media.",
      "Curva de campana: distribución visual de datos agrupados alrededor de la media.",
    ];
    c121.example = {
      title: "Media vs. mediana con un valor extremo",
      steps: [
        "En A2:A6 pon 5 ingresos: 2000, 2200, 2400, 2600, 100000.",
        "En B1 calcula la media: =PROMEDIO(A2:A6).",
        "En B2 calcula la mediana: =MEDIANA(A2:A6).",
        "Observa que la media se dispara por el ingreso de 100000, pero la mediana se mantiene cerca del resto.",
        "En B3 calcula la desviación estándar: =DESVEST.ESTANDAR(A2:A6).",
      ],
      result: "Dos celdas que muestran cómo un valor extremo distorsiona la media pero no la mediana.",
    };
    c121.exercise = {
      title: "Media, mediana y desviación estándar",
      goal: "Calcular e interpretar medidas de tendencia central y dispersión.",
      steps: [
        "Crea una columna con 10 números cualquiera (p. ej. edades o precios).",
        "Calcula la media con PROMEDIO y la mediana con MEDIANA.",
        "Añade un valor extremo muy grande y observa qué cambia en cada una.",
        "Calcula la desviación estándar con DESVEST.ESTANDAR.",
        "Escribe una frase interpretando qué significa la desviación para esos datos.",
      ],
      deliverable: "Una hoja con media, mediana, desviación estándar y una interpretación escrita.",
    };
    c121.lab = {
      title: "Medidas de tendencia central y dispersión en Excel",
      excel: [
        "A2:A11: 10 datos numéricos (p. ej. precios).",
        "B1: =PROMEDIO(A2:A11) (media).",
        "B2: =MEDIANA(A2:A11) (mediana).",
        "B3: =DESVEST.ESTANDAR(A2:A11) (desviación estándar).",
        "Añade un valor extremo en A12 y observa cambios en B1 y B2.",
      ],
      colab: [
        "import numpy as np",
        "datos = np.array([2000, 2200, 2400, 2600, 100000])",
        "print('media:', datos.mean())",
        "print('mediana:', np.median(datos))",
        "print('desviacion:', datos.std())",
      ],
    };
    c121.evaluation = {
      question: "¿Por qué la mediana es más robusta que la media cuando hay valores extremos?",
      options: [
        "Porque la mediana suma todos los valores y divide entre la cantidad.",
        "Porque la mediana solo depende del orden de los datos, no de la magnitud de los extremos.",
        "Porque la mediana solo funciona con números pares.",
        "Porque la mediana siempre es mayor que la media.",
      ],
      answer: 1,
      explanation: "La mediana ignora cuán grande es un valor extremo; solo importa su posición en la lista ordenada.",
    };
    c121.resources = {
      readings: [
        { title: "Medidas de tendencia central", url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data", note: "Media, mediana y moda explicadas." },
        { title: "Desviación estándar en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Funciones DEVEST y PROMEDIO." },
        { title: "Cuándo usar media vs. mediana", url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/median-mean/v/comparing-mean-and-median", note: "Guía visual de cuál elegir." },
      ],
      videos: [
        { title: "Media vs mediana valores extremos", url: "https://www.youtube.com/results?search_query=media+vs+mediana+valor+extremo+estadistica", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para calcular media, mediana y desviación." },
      ],
      sites: [
        { title: "Khan Academy - Estadística descriptiva", url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data", note: "Conceptos de media, mediana y desviación." },
      ],
    };
  }

  /* ---------- 1.2.2 Correlación vs. Causalidad ---------- */
  const c122 = window.LESSON_CONTENT_A["1.2.2"];
  if (c122) {
    c122.concept = [
      "Dos variables pueden moverse juntas sin que una cause la otra. Eso se llama correlación espuria, y es uno de los errores más comunes al interpretar datos. Por ejemplo, el consumo de helados y los ahogamientos se correlacionan positivamente, pero no porque los helados causen ahogamientos: ambos suben en verano por el calor.",
      "El coeficiente de correlación mide la fuerza y dirección de una relación lineal entre dos variables, entre -1 y 1. Un valor cercano a 1 indica que suben juntas; cercano a -1, que cuando una sube la otra baja; cercano a 0, que no hay relación lineal clara.",
      "Esta lección te enseña a calcular correlación en Excel y, lo más importante, a desarrollar criterio crítico para no confundir una relación estadística con una causa real antes de sacar conclusiones de un dataset.",
      "La correlación dice 'estos dos viajan juntos'; la causalidad dice 'uno hace que el otro ocurra'. No confundirlos es la diferencia entre tomar una decisión basada en datos y tomar una decisión basada en una ilusión.",
    ];
    c122.mechanics = [
      "Coeficiente de correlación: valor entre -1 y 1 que mide relación lineal.",
      "Correlación positiva: las dos variables suben o bajan juntas.",
      "Correlación negativa: una sube mientras la otra baja.",
      "Correlación ≠ causalidad: no implica que una variable cause la otra.",
    ];
    c122.example = {
      title: "Correlación entre helados y ahogamientos",
      steps: [
        "En A2:A6 pon meses (1 a 6).",
        "En B2:B6 pon ventas de helados (suben en verano).",
        "En C2:C6 pon ahogamientos (también suben en verano).",
        "En D1 calcula correlación helados vs. ahogamientos: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B6;C2:C6)`).",
        "Observa que la correlación es alta, pero no hay causalidad directa: el calor es el tercer factor.",
      ],
      result: "Un coeficiente de correlación alto entre dos variables que no se causan entre sí.",
    };
    c122.exercise = {
      title: "Detectar correlación espuria",
      goal: "Calcular correlación y distinguirla de causalidad.",
      steps: [
        "Crea tres columnas: mes, helados, ahogamientos (6 filas con datos que suben en verano).",
        "Calcula la correlación entre helados y ahogamientos con COEFICIENTE.CORREL.",
        "Escribe una frase explicando si helados causan ahogamientos o no.",
        "Identifica el tercer factor (temperatura/estación) que explica ambas.",
        "Añade una cuarta columna con temperatura y calcula su correlación con cada una.",
      ],
      deliverable: "Una hoja con el coeficiente de correlación calculado y una explicación escrita de por qué no hay causalidad.",
    };
    c122.lab = {
      title: "Correlación vs. causalidad en datos reales",
      excel: [
        "A2:A7: meses 1 a 6.",
        "B2:B7: ventas de helados (valores crecientes).",
        "C2:C7: ahogamientos (valores crecientes).",
        "D1: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B7;C2:C7)`),",
        "E2:E7: temperatura promedio por mes.",
        "F1: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B7;E2:E7)`) (helados vs temperatura).",
      ],
      colab: [
        "import pandas as pd",
        "df = pd.DataFrame({'mes':[1,2,3,4,5,6], 'helados':[10,20,40,60,80,90], 'ahogamientos':[5,10,25,40,55,70]})",
        "print(df['helados'].corr(df['ahogamientos']))",
      ],
    };
    c122.evaluation = {
      question: "¿Por qué dos variables pueden estar correlacionadas sin que una cause la otra?",
      options: [
        "Porque la correlación siempre implica causalidad.",
        "Porque puede haber un tercer factor que influya en ambas, o puede ser coincidencia.",
        "Porque Excel calcula mal la correlación.",
        "Porque solo las variables numéricas se correlacionan.",
      ],
      answer: 1,
      explanation: "La correlación solo indica que se mueven juntas; puede ser por un tercer factor o por azar, no necesariamente porque una cause la otra.",
    };
    c122.resources = {
      readings: [
        { title: "Correlación y causalidad", url: "https://www.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data", note: "Diferencia entre correlación y causalidad." },
        { title: "COEFICIENTE.CORREL en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Función de correlación de Pearson." },
        { title: "Correlaciones espurias famosas", url: "https://tylervigen.com/spurious-correlations", note: "Ejemplos de correlaciones sin causalidad." },
      ],
      videos: [
        { title: "Correlacion no es causalidad", url: "https://www.youtube.com/results?search_query=correlacion+no+es+causalidad+estadistica", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para calcular COEFICIENTE.CORREL." },
      ],
      sites: [
        { title: "Spurious Correlations", url: "https://tylervigen.com/spurious-correlations", note: "Ejemplos famosos de correlaciones espurias." },
      ],
    };
  }

  /* ---------- 1.2.3 Limpieza de datos y prueba honesta ---------- */
  const c123 = window.LESSON_CONTENT_A["1.2.3"];
  if (c123) {
    c123.concept = [
      "Evaluar un modelo con los mismos datos que usaste para entrenarlo es como aprobar un examen habiendo visto las respuestas antes: el resultado parece bueno, pero no sabes si el modelo realmente aprendió o solo memorizó. Por eso separas los datos en Entrenamiento (Train) y Prueba (Test).",
      "El conjunto de Train sirve para ajustar los parámetros del modelo. El conjunto de Test, que el modelo nunca vio durante el entrenamiento, sirve para medir qué tan bien generaliza a datos nuevos. Si el error en Train es bajo pero el error en Test es alto, el modelo está sobreajustado (memorizó). Si ambos son altos, está subajustado (no capturó el patrón).",
      "Preparar datasets limpios y confiables, detectar valores atípicos y hacer una partición honesta son habilidades fundamentales antes de modelar anything.",
      "El Train/Test split es como practicar con exámenes de años anteriores y luego hacer uno nuevo: el examen nuevo te dice si realmente aprendiste o si solo memorizaste las respuestas viejas.",
    ];
    c123.mechanics = [
      "Conjunto Train: datos usados para ajustar el modelo.",
      "Conjunto Test: datos usados para evaluar rendimiento en datos no vistos.",
      "Partición honesta: separar antes de entrenar, no después.",
      "Detección de ruido: identificar valores rotos o atípicos antes de modelar.",
    ];
    c123.example = {
      title: "Partición Train/Test manual en Excel",
      steps: [
        "Toma un dataset de 20 filas con una variable de entrada y una de salida.",
        "Ordena los datos de forma aleatoria o por filas impares/pares.",
        "Asigna las primeras 14 filas al conjunto Train y las últimas 6 al conjunto Test.",
        "Ajusta tu modelo solo con las 14 filas de Train.",
        "Calcula el error en las 6 filas de Test y compáralo con el error en Train.",
      ],
      result: "Dos subconjuntos separados y una comparación de error que revela si el modelo generaliza o memoriza.",
    };
    c123.exercise = {
      title: "Partición Train/Test con datos ruidosos",
      goal: "Separar datos y comparar error en Train vs Test.",
      steps: [
        "Importa el dataset proporcionado o crea uno con al menos 20 filas y algo de ruido.",
        "Limpia valores rotos o atípicos evidentes.",
        "Divide los datos: 70% para Train, 30% para Test (filas separadas).",
        "Ajusta un modelo simple (regla o regresión) solo con Train.",
        "Calcula el error (MAE o MSE) en Train y en Test por separado.",
        "Escribe una conclusión: ¿generaliza, sobreajusta o subajusta?",
      ],
      deliverable: "Una hoja con los dos conjuntos separados, errores calculados y una conclusión escrita.",
    };
    c123.lab = {
      title: "Limpieza de datos y prueba honesta Train/Test",
      excel: [
        "A2:B21: dataset con al menos 20 filas (entrada, salida).",
        "Añade alguna celda vacía o valor extremo para practicar limpieza.",
        "Separa: filas 2-16 = Train, filas 17-21 = Test.",
        "En una zona aparte calcula error de Train y error de Test.",
        "Comenta abajo si hay sobreajuste o subajuste.",
      ],
      colab: [
        "import pandas as pd",
        "df = pd.read_csv('datos.csv')",
        "train = df.sample(frac=0.7, random_state=42)",
        "test = df.drop(train.index)",
        "print(len(train), len(test))",
      ],
    };
    c123.evaluation = {
      question: "¿Por qué separamos los datos en conjuntos de Entrenamiento (Train) y Prueba (Test) antes de evaluar qué tan bien funciona un modelo?",
      options: [
        "Para que el modelo tenga más datos con los que entrenar.",
        "Para medir qué tan bien generaliza a datos nuevos y no solo memoriza los de entrenamiento.",
        "Porque Excel no puede calcular errores con todos los datos a la vez.",
        "Para evitar tener que limpiar los datos.",
      ],
      answer: 1,
      explanation: "Test contiene datos que el modelo nunca vio durante el entrenamiento, así que su error estima el rendimiento real en datos nuevos.",
    };
    c123.resources = {
      readings: [
        { title: "Train/Test split", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Por qué separar datos de entrenamiento y prueba." },
        { title: "Limpieza de datos en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Detectar y manejar valores atípicos." },
        { title: "Overfitting y underfitting", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Diagnóstico de ajuste de modelos." },
      ],
      videos: [
        { title: "Train Test split explicado", url: "https://www.youtube.com/results?search_query=train+test+split+explicado+machine+learning", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para separar datasets y calcular errores." },
      ],
      sites: [
        { title: "Scikit-learn model evaluation", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Referencia de partición y evaluación de modelos." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-7.js cargado: lecciones 1.2.1, 1.2.2, 1.2.3 expandidas"); }
})();
