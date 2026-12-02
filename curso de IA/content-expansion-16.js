/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 5.2 (Librerías de ML y Deep Learning)
   Lecciones 5.2.1, 5.2.2, 5.2.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["5.2.1"]) window.LESSON_CONTENT_C["5.2.1"] = {};
  if (!window.LESSON_CONTENT_C["5.2.2"]) window.LESSON_CONTENT_C["5.2.2"] = {};
  if (!window.LESSON_CONTENT_C["5.2.3"]) window.LESSON_CONTENT_C["5.2.3"] = {};

  /* ---------- 5.2.1 Modelos clásicos en Scikit-Learn ---------- */
  const c521 = window.LESSON_CONTENT_C["5.2.1"];
  if (c521) {
    c521.concept = [
      "Scikit-Learn implementa modelos clásicos de regresión, clasificación y partición Train/Test en pocas líneas de código. Modelos que armaste paso a paso en Excel se entrenan y evalúan con llamadas a funciones ya listas. La librería automatiza el ajuste de parámetros y la división de datos, pero gracias a tu base previa sabes qué ocurre dentro de cada llamada.",
      "Esta conexión entre el proceso manual en Excel y las funciones de Scikit-Learn es lo que hace que el código tenga sentido: no estás usando una caja negra, sino una herramienta cuyo funcionamiento interno ya entiendes.",
      "La lección te muestra cómo replicar en Scikit-Learn un modelo del Bloque I, comparando el proceso manual con la llamada a funciones listas.",
      "Scikit-Learn es como tener un asistente experimentado que sabe cómo entrenar modelos. Tú le dices qué datos usar y qué tipo de modelo quieres, y él se encarga de los detalles técnicos. Tú, gracias a tu base en Excel, sabes lo que está haciendo bajo el capó.",
    ];
    c521.mechanics = [
      "División Train/Test automática con Scikit-Learn.",
      "Entrenamiento de modelos clásicos (regresión, clasificación) con pocas líneas.",
      "Comparación entre el proceso manual en Excel y las funciones de la librería.",
      "Evaluación de modelos con métricas listas para usar.",
    ];
    c521.example = {
      title: "Regresión con Scikit-Learn vs. Excel",
      steps: [
        "En Excel ajustaste una regresión lineal con w y b manuales.",
        "En Python: from sklearn.linear_model import LinearRegression.",
        "Crea el modelo: modelo = LinearRegression().",
        "Entrena: modelo.fit(X_train, y_train).",
        "Predice: predicciones = modelo.predict(X_test).",
        "Compara el coeficiente y el intercepto del modelo con los valores de w y b que usaste en Excel.",
      ],
      result: "Un modelo de Scikit-Learn entrenado cuyos parámetros coinciden con los que ajustaste a mano en Excel.",
    };
    c521.exercise = {
      title: "Replicar un modelo de Excel en Scikit-Learn",
      goal: "Entrenar un modelo con Scikit-Learn y compararlo con el manual de Excel.",
      steps: [
        "Toma un dataset sencillo de dos columnas (entrada y salida).",
        "Divide en Train y Test con train_test_split.",
        "Entrena un LinearRegression con .fit().",
        "Predice sobre Test y calcula el error (MAE o MSE).",
        "Escribe una frase comparando el trabajo manual de Excel con las pocas líneas de código.",
      ],
      deliverable: "Un cuaderno de Colab que divida datos, entrene un modelo y calcule su error, con comentarios explicando la equivalencia con Excel.",
    };
    c521.lab = {
      title: "Cuaderno guiado replicando un modelo del Bloque I en Scikit-Learn",
      colab: [
        "from sklearn.linear_model import LinearRegression",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.metrics import mean_absolute_error",
        "import pandas as pd",
        "df = pd.DataFrame({'horas':[1,2,3,4,5], 'nota':[50,60,65,75,85]})",
        "X = df[['horas']]",
        "y = df['nota']",
        "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
        "modelo = LinearRegression()",
        "modelo.fit(X_train, y_train)",
        "pred = modelo.predict(X_test)",
        "print('error MAE:', mean_absolute_error(y_test, pred))",
        "print('coeficiente:', modelo.coef_[0], 'intercepto:', modelo.intercept_)",
      ],
      excel: [
        "Hoja con regresión lineal ajustada manualmente (w y b).",
      ],
    };
    c521.evaluation = {
      question: "¿Qué automatiza Scikit-Learn que antes hacías a mano en Excel?",
      options: [
        "Nada; Scikit-Learn no hace nada automático.",
        "La partición Train/Test, el ajuste de parámetros y la evaluación, que antes hacías paso a paso en celdas.",
        "Solo la creación de gráficos.",
        "Solo la lectura de datos de CSV.",
      ],
      answer: 1,
      explanation: "Scikit-Learn automatiza la partición de datos, el ajuste de parámetros internos y el cálculo de métricas, tareas que en Excel hacías manualmente celda por celda.",
    };
    c521.resources = {
      readings: [
        { title: "Scikit-Learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Modelos clásicos de machine learning." },
        { title: "Regresión lineal en Scikit-Learn", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html", note: "Referencia del modelo lineal." },
      ],
      videos: [
        { title: "Scikit-Learn regresion lineal Python", url: "https://www.youtube.com/results?search_query=scikit-learn+regresion+lineal+Python", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar Scikit-Learn." },
      ],
      sites: [
        { title: "Scikit-Learn documentation", url: "https://scikit-learn.org/stable/", note: "Referencia oficial de la librería." },
      ],
    };
  }

  /* ---------- 5.2.2 Tensores y cálculo automático ---------- */
  const c522 = window.LESSON_CONTENT_C["5.2.2"];
  if (c522) {
    c522.concept = [
      "Un tensor es la generalización de un array: un contenedor de datos numéricos con varias dimensiones. En frameworks de deep learning como PyTorch y TensorFlow, los datos fluyen como tensores entre capas. El cálculo automático de gradientes (autograd) reemplaza el cálculo manual hacia atrás que hacías en Excel: la librería construye el grafo de operaciones y deriva los gradientes por ti.",
      "El ciclo predicción → pérdida → actualización se expresa de forma estructurada en el framework, pero hace exactamente lo mismo que auditaste en Excel. Conectar tu comprensión del Nivel 4 con el código moderno es el objetivo: ya no ves autograd como una caja negra, sino como el backward automatizado que ya conoces.",
      "Esta lección une el backward manual de Excel con el cálculo automático de gradientes de los frameworks modernos.",
      "Autograd es como tener un asistente que hace el backward por ti. Tú solo defines el modelo y la pérdida, y PyTorch calcula automáticamente cómo ajustar cada peso. Ya no necesitas hacer el cálculo celda por celda, pero gracias a tu base en Excel, sabes exactamente qué está haciendo el asistente.",
    ];
    c522.mechanics = [
      "Tensor: contenedor de datos numéricos multidimensionales.",
      "Cálculo automático de gradientes (autograd): derivación automática del backward.",
      "Reemplazo del backward manual de Excel por flujos automatizados en PyTorch o TensorFlow.",
      "Ciclo predicción → pérdida → actualización en el framework.",
    ];
    c522.example = {
      title: "Backward manual en Excel vs. autograd en PyTorch",
      steps: [
        "En Excel calculaste el error, repartiste hacia atrás y ajustaste pesos celda por celda (backward manual).",
        "En PyTorch: define w como tensor con requires_grad=True.",
        "Calcula la predicción y el pérdida con operaciones normales.",
        "Llama a loss.backward() y PyTorch calcula los gradientes automáticamente en w.grad.",
        "Compara que w.grad coincide con la señal de backward que calculaste a mano en Excel.",
      ],
      result: "Un ejemplo donde el gradiente automático de PyTorch coincide con el backward manual de Excel.",
    };
    c522.exercise = {
      title: "Comparar backward manual y autograd",
      goal: "Ver que el cálculo automático de gradientes coincide con el de Excel.",
      steps: [
        "Toma un problema sencillo (p. ej. y = w·x + b con un dato).",
        "En Excel calcula el error y el backward manual para obtener la señal de w.",
        "En Python/PyTorch define w con requires_grad=True, calcula pérdida y llama a loss.backward().",
        "Compara w.grad con la señal manual de Excel.",
        "Escribe una frase sobre qué te da confianza al ver que ambos coinciden.",
      ],
      deliverable: "Un cuaderno de Colab con el cálculo de gradiente automático y una nota comparando con el backward de Excel.",
    };
    c522.lab = {
      title: "Cuaderno comparativo del ciclo de entrenamiento en código",
      colab: [
        "import torch",
        "x = torch.tensor([0.8, 0.3])",
        "y_real = torch.tensor([1.0])",
        "w = torch.tensor([0.5, -0.4], requires_grad=True)",
        "b = torch.tensor([0.1], requires_grad=True)",
        "z = torch.dot(x, w) + b",
        "pred = 1/(1+torch.exp(-z))",
        "loss = (pred - y_real)**2",
        "loss.backward()",
        "print('gradiente w:', w.grad)",
        "print('gradiente b:', b.grad)",
      ],
      excel: [
        "Hoja con backward manual del mismo problema (señal de cada peso).",
      ],
    };
    c522.evaluation = {
      question: "¿Qué tarea del Nivel 4 automatiza el cálculo automático de gradientes en librerías de deep learning y por qué es clave haberla entendido antes en Excel?",
      options: [
        "Nada; autograd hace algo totalmente diferente al backward de Excel.",
        "Automatiza la retropropagación (backward) que hiciste celda por celda en Excel; entenderla antes te permite saber qué hace la librería y diagnosticar fallos.",
        "Solo automatiza el forward pass, no el backward.",
        "Solo sirve para redes muy grandes, no para problemas sencillos.",
      ],
      answer: 1,
      explanation: "Autograd hace exactamente el backward que calculaste a mano en Excel, pero de forma automática. Entenderlo antes te da confianza para interpretar y depurar el código.",
    };
    c522.resources = {
      readings: [
        { title: "PyTorch autograd", url: "https://pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html", note: "Cálculo automático de gradientes." },
        { title: "Retropropagación en Excel", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Backward manual auditado en celdas." },
      ],
      videos: [
        { title: "PyTorch autograd backward explicado", url: "https://www.youtube.com/results?search_query=PyTorch+autograd+backward+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar PyTorch." },
      ],
      sites: [
        { title: "PyTorch tutorials", url: "https://pytorch.org/tutorials/", note: "Referencia oficial de PyTorch." },
      ],
    };
  }

  /* ---------- 5.2.3 Conexión con APIs ---------- */
  const c523 = window.LESSON_CONTENT_C["5.2.3"];
  if (c523) {
    c523.concept = [
      "Conectar tus cuadernos con servicios externos mediante APIs te permite enviar datos y recibir respuestas estructuradas, automatizando pasos repetitivos de obtención o procesamiento. Un modelo deja de ser un experimento aislado cuando puede consultar datos actualizados o integrarse con otras aplicaciones.",
      "En esta lección haces un consumo básico de API desde Python: envías datos, recibes una respuesta y la usas. Este es el primer paso para conectar modelos con el mundo real, más allá del cuaderno aislado.",
      "La automatización sencilla de flujos de datos desde un cuaderno es la base para construir soluciones aplicadas.",
      "Una API es como un camarero en un restaurante: tú le das tu pedido (request), él se lo lleva a la cocina (servidor), y te trae la comida (response). Tú no necesitas saber cómo funciona la cocina, solo necesitas saber cómo hacer el pedido y cómo interpretar la respuesta.",
    ];
    c523.mechanics = [
      "Consumo básico de APIs: enviar datos y recibir respuestas estructuradas.",
      "Manejo de respuestas en Python (JSON).",
      "Automatización sencilla de flujos de datos desde un cuaderno.",
      "Conexión de modelos con aplicaciones reales.",
    ];
    c523.example = {
      title: "Consumir una API pública desde Python",
      steps: [
        "Importa la librería requests.",
        "Haz una petición GET a una API pública (p. ej. https://api.github.com).",
        "Lee la respuesta con .json().",
        "Extrae un campo concreto de la respuesta y úsalo en tu cuaderno.",
        "Escribe una frase sobre qué tipo de datos podrías obtener para tu modelo.",
      ],
      result: "Un cuaderno que consulta una API y muestra un campo de su respuesta estructurada.",
    };
    c523.exercise = {
      title: "Conectar un cuaderno con una API",
      goal: "Hacer una petición básica y usar la respuesta.",
      steps: [
        "Elige una API pública sencilla (p. ej. una API de tipos de cambio o de GitHub).",
        "Escribe código en Colab que haga la petición y lea la respuesta JSON.",
        "Extrae un dato concreto y muéstralo por pantalla.",
        "Escribe una frase sobre cómo podrías usar esos datos en un modelo de IA.",
        "Guarda el cuaderno como prueba de conexión con fuente externa.",
      ],
      deliverable: "Un cuaderno de Colab que consume una API y extrae un dato de su respuesta.",
    };
    c523.lab = {
      title: "Cuaderno de ejemplo de consumo de API",
      colab: [
        "import requests",
        "respuesta = requests.get('https://api.github.com')",
        "datos = respuesta.json()",
        "print('mensaje:', datos.get('message', 'sin mensaje'))",
        "print('claves disponibles:', list(datos.keys())[:5])",
      ],
      excel: [],
    };
    c523.evaluation = {
      question: "¿Qué ganas al conectar un modelo o cuaderno con una API?",
      options: [
        "Que el cuaderno se vuelva más lento.",
        "Puedes obtener datos actualizados de forma automática e integrar la respuesta con otras herramientas.",
        "Que ya no necesitas Excel.",
        "Que el modelo se entrena solo sin datos.",
      ],
      answer: 1,
      explanation: "Una API permite obtener datos externos y estructurados de forma automática, conectando el modelo con el mundo real.",
    };
    c523.resources = {
      readings: [
        { title: "Python requests", url: "https://docs.python-requests.org/", note: "Librería para consumir APIs en Python." },
        { title: "APIs públicas", url: "https://www.python.org/", note: "Concepto de comunicación entre programas." },
      ],
      videos: [
        { title: "Consumir API con Python requests", url: "https://www.youtube.com/results?search_query=consumir+API+con+Python+requests+principiantes", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar código que consume APIs." },
      ],
      sites: [
        { title: "Python requests documentation", url: "https://docs.python-requests.org/", note: "Referencia oficial de la librería requests." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-16.js cargado: lecciones 5.2.1, 5.2.2, 5.2.3 expandidas"); }
})();
