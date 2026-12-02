/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 7 (IA Generativa e Ingeniería de Prompts)
   Lecciones 7.1.1, 7.1.2, 7.1.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["7.1.1"]) window.LESSON_CONTENT_C["7.1.1"] = {};
  if (!window.LESSON_CONTENT_C["7.1.2"]) window.LESSON_CONTENT_C["7.1.2"] = {};
  if (!window.LESSON_CONTENT_C["7.1.3"]) window.LESSON_CONTENT_C["7.1.3"] = {};

  /* ---------- 7.1.1 Tokenización ---------- */
  const c711 = window.LESSON_CONTENT_C["7.1.1"];
  if (c711) {
    c711.concept = [
      "Un modelo de lenguaje no consulta una base de respuestas fijas: divide el texto en piezas llamadas tokens y predice cuál viene a continuación, basándose en el contexto acumulado. Generar una respuesta es un proceso probabilístico paso a paso: elige el siguiente token, lo añade al contexto, y repite.",
      "Esto significa que cada vez que pides algo, el modelo puede construir una respuesta diferente, aunque sea similar. Entender esto te ayuda a no confiar ciegamente en el modelo y a usar mejor los parámetros de generación (temperatura, muestreo).",
      "La tokenización y la predicción del siguiente token son el corazón de cómo funcionan los LLM.",
      "Un token no es necesariamente una palabra completa. Puede ser una parte de palabra, un carácter o incluso un signo de puntuación. Por ejemplo, 'IA' puede ser un token, pero 'inteligencia' puede dividirse en varios tokens ('intel', 'igencia').",
      "El modelo no 'entiende' el texto como un humano. Solo ve números (IDs de tokens) y calcula probabilidades. Esa es la clave para entender por qué a veces comete errores que a un humano le parecerían obvios.",
    ];
    c711.mechanics = [
      "División de texto en tokens (piezas de palabras).",
      "Asignación de probabilidades al siguiente token dado el contexto.",
      "Generación iterativa: elige, añade al contexto, repite.",
      "No hay base de respuestas fijas; se construye token a token.",
    ];
    c711.example = {
      title: "Cómo se genera una respuesta token a token",
      steps: [
        "Escribe el inicio de una frase: 'El gato se'.",
        "El modelo asigna probabilidades a los siguientes tokens: 'sienta', 'corre', 'duerme'.",
        "Elige el más probable (o muestrea según temperatura) y lo añade: 'El gato se sienta'.",
        "Repite con el nuevo contexto: 'en', 'la', 'alfombra'.",
        "Observa cómo la frase se construye pieza a pieza, no se recupera de una lista.",
      ],
      result: "Una frase generada paso a paso donde cada token depende del contexto previo.",
    };
    c711.exercise = {
      title: "Predecir el siguiente token",
      goal: "Entender que generar texto es un proceso probabilístico paso a paso.",
      steps: [
        "Escribe el inicio de una frase (3-4 palabras).",
        "Anota 3 candidatos posibles para la siguiente palabra y asignales una probabilidad informal (alta/media/baja).",
        "Elige uno y añádelo a la frase.",
        "Repite el proceso 3 veces más para completar la frase.",
        "Escribe una frase sobre por qué la frase resultante podría ser diferente en otro intento.",
      ],
      deliverable: "Una frase construida token a token con probabilidades anotadas y una reflexión sobre la variabilidad.",
    };
    c711.lab = {
      title: "Explorador visual de tokenización y predicción probabilística",
      colab: [
        "texto = 'El gato se sienta en la alfombra'",
        "tokens = texto.split()",
        "print('Tokens:', tokens)",
        "print('Numero de tokens:', len(tokens))",
        "siguiente = 'alfombra'",
        "print('Contexto para predecir siguiente:', tokens[:-1])",
      ],
      excel: [],
    };
    c711.evaluation = {
      question: "¿Por qué generar texto no es 'consultar una base de respuestas'?",
      options: [
        "Porque el modelo tiene todas las respuestas escritas.",
        "Porque el modelo predice el siguiente token dado el contexto y lo añade al contexto para el siguiente, construyendo la respuesta pieza a pieza.",
        "Porque solo genera texto en inglés.",
        "Porque no usa probabilidades en absoluto.",
      ],
      answer: 1,
      explanation: "El modelo construye la respuesta token por token basándose en probabilidades y contexto, no recupera una respuesta preescrita.",
    };
    c711.resources = {
      readings: [
        { title: "Tokenización y LLM", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito de modelos de lenguaje." },
      ],
      videos: [
        { title: "Tokenizacion y prediccion siguiente token", url: "https://www.youtube.com/results?search_query=tokenizacion+prediccion+siguiente+token+modelo+lenguaje", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Hugging Face", url: "https://huggingface.co/", note: "Plataforma de modelos y tokenizadores." },
      ],
      sites: [
        { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito sobre modelos de lenguaje." },
      ],
    };
  }

  /* ---------- 7.1.2 Embeddings ---------- */
  const c712 = window.LESSON_CONTENT_C["7.1.2"];
  if (c712) {
    c712.concept = [
      "Los embeddings representan tokens o textos como vectores numéricos en múltiples dimensiones. Conceptos o frases con significados cercanos tienden a ubicarse cerca unos de otros en ese espacio vectorial, lo que permite a las máquinas representar relaciones semánticas con números. Esto conecta directamente con los vectores que viste en el Nivel 1, pero ahora aplicados al significado.",
      "La cercanía semántica se mide con operaciones vectoriales como la similitud del coseno. Dos palabras sin relación estarán lejos; dos palabras relacionadas estarán cerca. Esta es la base de la búsqueda semántica, los sistemas de recomendación y el entendimiento de lenguaje de los modelos modernos.",
      "Esta lección te muestra cómo se representa el significado como distancia entre vectores.",
      "Los embeddings son como un mapa geográfico del significado. Las palabras con significados similares están cerca unas de otras, como 'perro' y 'cachorro'. Las palabras sin relación están lejos, como 'perro' y 'refrigerador'.",
      "Esta representación permite que la máquina haga operaciones como 'rey - hombre + mujer = reina', que es una de las propiedades más sorprendentes de los embeddings.",
    ];
    c712.mechanics = [
      "Representación de textos como vectores numéricos multidimensionales.",
      "Cercanía semántica: textos con significados relacionados quedan cerca en el espacio.",
      "Similitud del coseno como medida de cercanía entre vectores.",
      "Conexión con los vectores del Nivel 1 aplicados al significado.",
    ];
    c712.example = {
      title: "Embeddings y cercanía semántica",
      steps: [
        "Imagina tres palabras: 'perro', 'cachorro', 'coche'.",
        "En un espacio vectorial, 'perro' y 'cachorro' estarían cerca (significado similar).",
        " 'Coche' estaría lejos de ambos (significado distinto).",
        "En Excel, representa cada palabra como un vector de 2 o 3 dimensiones y mide la distancia entre ellas.",
        "Observa que la distancia entre 'perro' y 'cachorro' es menor que entre 'perro' y 'coche'.",
      ],
      result: "Una representación visual de cómo el significado se traduce en cercanía entre vectores.",
    };
    c712.exercise = {
      title: "Representar significados como vectores",
      goal: "Crear vectores simples y medir cercanía semántica.",
      steps: [
        "Elige 4-5 palabras con significados relacionados y no relacionados.",
        "Asigna a cada palabra un vector de 2 dimensiones (p. ej. perro=[1,1], cachorro=[1,2], coche=[8,1]).",
        "Calcula la distancia entre cada par de palabras.",
        "Identifica qué palabras están más cerca (mismo significado) y cuáles lejos.",
        "Escribe una frase sobre cómo esto permite a las máquinas entender relaciones de significado.",
      ],
      deliverable: "Una hoja con vectores de palabras, distancias entre pares y una observación sobre cercanía semántica.",
    };
    c712.lab = {
      title: "Visualización conceptual de embeddings y similitud",
      colab: [
        "import numpy as np",
        "perro = np.array([1,1])",
        "cachorro = np.array([1,2])",
        "coche = np.array([8,1])",
        "def coseno(a,b): return np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b))",
        "print('sim perro-cachorro:', coseno(perro,cachorro))",
        "print('sim perro-coche:', coseno(perro,coche))",
      ],
      excel: [
        "Vectores de palabras en dos columnas y cálculo de distancia euclidiana entre pares.",
      ],
    };
    c712.evaluation = {
      question: "¿Cómo representan las máquinas las relaciones semánticas con números?",
      options: [
        "Guardando un diccionario de sinónimos.",
        "Como vectores en un espacio multidimensional donde significados cercanos quedan cerca y la cercanía se mide con operaciones vectoriales (similitud del coseno).",
        "Asignando un número único a cada palabra sin relación entre ellas.",
        "Solo usando texto, no números.",
      ],
      answer: 1,
      explanation: "Los embeddings convierten textos en vectores donde la proximidad en el espacio refleja la proximidad de significado, medida con similitud del coseno.",
    };
    c712.resources = {
      readings: [
        { title: "Embeddings y espacios vectoriales", url: "https://huggingface.co/learn/llm-course", note: "Representación de significados como vectores." },
        { title: "Similitud del coseno", url: "https://scikit-learn.org/stable/modules/metrics.html", note: "Medida de cercanía entre vectores." },
      ],
      videos: [
        { title: "Embeddings significados vectores", url: "https://www.youtube.com/results?search_query=embeddings+significados+vectores+similitud+coseno", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para experimentar con embeddings." },
      ],
      sites: [
        { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito sobre embeddings y lenguaje." },
      ],
    };
  }

  /* ---------- 7.1.3 Temperatura y muestreo ---------- */
  const c713 = window.LESSON_CONTENT_C["7.1.3"];
  if (c713) {
    c713.concept = [
      "La temperatura controla cuán arriesgado es el modelo al elegir el siguiente token. Temperatura baja hace que el modelo elija casi siempre el token más probable (respuestas precisas y deterministas). Temperatura alta aplana la distribución de probabilidades, permitiendo opciones menos probables (respuestas más variadas y creativas, pero con más riesgo de error).",
      "La ventana de contexto es cuánto texto puede 'tener presente' el modelo a la vez. Si superas ese límite, el modelo olvida el principio de la conversación. Estos dos parámetros te permiten ajustar la generación según la tarea: precisión para datos, creatividad para escritura.",
      "Entender temperatura y contexto te da control sobre el comportamiento del modelo en lugar de aceptar lo que da por defecto.",
      "Imagina que la temperatura es como el nivel de aventurero de un chef. Temperatura baja es un chef que sigue la receta al pie de la letra. Temperatura alta es un chef que improvisa y añade ingredientes inesperados. Ambos tienen su lugar, pero para tareas diferentes.",
      "La ventana de contexto es como la memoria a corto plazo del modelo. Si lees un libro muy largo, al final puedes haber olvidado el principio. Lo mismo le pasa al modelo si la conversación es muy larga.",
    ];
    c713.mechanics = [
      "Efecto de la temperatura en la elección del siguiente token (preciso vs. variado).",
      "Límites de la ventana de contexto y su impacto en lo que el modelo recuerda.",
      "Ajuste de la generación según la tarea (precisión o creatividad).",
      "Reglas de muestreo para elegir entre candidatos probables.",
    ];
    c713.example = {
      title: "Ajustar temperatura para distintas tareas",
      steps: [
        "Imagina que el modelo debe completar: 'La capital de Francia es'.",
        "Con temperatura baja (0.2), el modelo elige casi siempre 'París' (respuesta precisa).",
        "Con temperatura alta (1.2), podría elegir 'París', 'Lyon' o incluso algo improbable (más variado, más riesgo).",
        "Si la conversación supera la ventana de contexto, el modelo olvida los primeros mensajes.",
        "Anota cuándo usarías baja temperatura (datos, hechos) y cuándo alta (escritura creativa).",
      ],
      result: "Una comparación de cómo cambia el resultado según la temperatura y el límite de contexto.",
    };
    c713.exercise = {
      title: "Probar distintas temperaturas",
      goal: "Ver cómo cambia el resultado según la temperatura.",
      steps: [
        "Usa un modelo de lenguaje (en una prueba o en una simulación escrita) con la misma instrucción.",
        "Genera la respuesta con temperatura baja (0.2) y anota qué tan predecible es.",
        "Genera con temperatura alta (1.2) y anota qué tan variada es.",
        "Comenta cuál sirve para responder datos fácticos y cuál para escribir creativamente.",
        "Escribe qué ocurre si el contexto supera la ventana disponible (el modelo olvida el inicio).",
      ],
      deliverable: "Una comparación escrita de respuestas con baja y alta temperatura, y una nota sobre el límite de contexto.",
    };
    c713.lab = {
      title: "Tabla de ajuste de parámetros de generación según caso de uso",
      colab: [
        "print('Temperatura baja (0.2): respuestas precisas y deterministas')",
        "print('Temperatura media (0.7): equilibrio')",
        "print('Temperatura alta (1.2): respuestas variadas y creativas')",
        "print('Ventana de contexto: cuanto texto recuerda el modelo a la vez')",
      ],
      excel: [],
    };
    c713.evaluation = {
      question: "¿Qué ocurre en la selección del siguiente token cuando aumentas o reduces el parámetro de temperatura en un modelo generativo?",
      options: [
        "No ocurre nada; la temperatura no afecta la selección.",
        "Al subirla la distribución se aplana (más variación y riesgo); al bajarla se favorecen los tokens más probables (más preciso y determinista).",
        "Solo afecta a la velocidad de generación.",
        "Solo afecta a la ventana de contexto.",
      ],
      answer: 1,
      explanation: "Subir la temperatura aplana las probabilidades (más variedad, más riesgo de error); bajarla favorece los tokens más probables (más preciso).",
    };
    c713.resources = {
      readings: [
        { title: "Temperatura y muestreo en LLM", url: "https://huggingface.co/learn/llm-course", note: "Control de generación de modelos de lenguaje." },
        { title: "Ventana de contexto", url: "https://huggingface.co/learn/llm-course", note: "Límite de texto que el modelo recuerda." },
      ],
      videos: [
        { title: "Temperatura modelo lenguaje explicado", url: "https://www.youtube.com/results?search_query=temperatura+modelo+lenguaje+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar generación con temperatura." },
      ],
      sites: [
        { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito sobre generación de texto." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-19.js cargado: lecciones 7.1.1, 7.1.2, 7.1.3 expandidas"); }
})();
