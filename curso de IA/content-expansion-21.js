/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 8.1 (Conocimiento Externo y Adaptación)
   Lecciones 8.1.1, 8.1.2, 8.1.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["8.1.1"]) window.LESSON_CONTENT_C["8.1.1"] = {};
  if (!window.LESSON_CONTENT_C["8.1.2"]) window.LESSON_CONTENT_C["8.1.2"] = {};
  if (!window.LESSON_CONTENT_C["8.1.3"]) window.LESSON_CONTENT_C["8.1.3"] = {};

  /* ---------- 8.1.1 RAG ---------- */
  const c811 = window.LESSON_CONTENT_C["8.1.1"];
  if (c811) {
    c811.concept = [
      "RAG (Recuperación Aumentada con Información Externa) conecta un modelo de lenguaje con documentos o datos propios antes de generar la respuesta. En lugar de confiar solo en lo que el modelo recuerda de su entrenamiento, el sistema busca contexto relevante en tus documentos y lo proporciona al modelo para que genere con base en él. Esto reduce errores sobre información privada o reciente.",
      "La ventaja es que no necesitas reentrenar el modelo cuando cambian los datos: solo actualizas los documentos que el sistema consulta. Es más barato y más fácil de mantener que el fine-tuning para casos de conocimiento externo.",
      "Esta te ayuda a decidir cuándo basta con mejorar el prompt, cuándo usar RAG y cuándo hacer fine-tuning.",
      "RAG es como tener un libro de referencia abierto mientras respondes: no necesitas memorizar todo, solo necesitas saber dónde buscar y cómo usar lo que encuentras.",
      "Fine-tuning es como reescribir los libros de texto del modelo: es más caro y lento, pero puede cambiar la personalidad o el estilo del modelo de forma persistente.",
    ];
    c811.mechanics = [
      "Arquitectura básica: recuperar información externa antes de generar la respuesta.",
      "Consultar fuentes actualizadas o específicas para reducir errores.",
      "Fundamentar respuestas en documentos propios o actualizados.",
      "RAG no reentrena el modelo: recupera contexto y genera con base en él.",
    ];
    c811.example = {
      title: "Sistema RAG sobre documentos propios",
      steps: [
        "Tienes un conjunto de documentos internos (p. ej. políticas de empresa).",
        "El usuario hace una pregunta sobre esos documentos.",
        "El sistema busca los fragmentos más relevantes (búsqueda semántica).",
        "Envía esos fragmentos como contexto al modelo junto con la pregunta.",
        "El modelo genera la respuesta usando solo ese contexto, reduciendo alucinaciones.",
      ],
      result: "Una respuesta fundamentada en documentos propios en vez de en el conocimiento general del modelo.",
    };
    c811.exercise = {
      title: "Diseñar un flujo RAG sencillo",
      goal: "Entender cuándo conviene RAG sobre fine-tuning.",
      steps: [
        "Piensa en un caso donde necesites información privada o que cambie seguido (p. ej. precios de productos).",
        "Dibuja el flujo: pregunta → buscar en documentos → entregar contexto al modelo → responder.",
        "Compara con el flujo de fine-tuning (reentrenar con los nuevos precios cada vez).",
        "Anota cuál es más barato y rápido de mantener.",
        "Escribe una frase sobre por qué RAG es mejor para información que cambia.",
      ],
      deliverable: "Un diagrama de flujo RAG y una comparación escrita con fine-tuning.",
    };
    c811.lab = {
      title: "Diagrama de flujo de un sistema RAG",
      colab: [
        "print('Flujo RAG:')",
        "print('1. Usuario hace una pregunta')",
        "print('2. Buscar fragmentos relevantes en documentos propios')",
        "print('3. Enviar pregunta + fragmentos como contexto al modelo')",
        "print('4. Modelo genera respuesta fundamentada en el contexto')",
      ],
      excel: [],
    };
    c811.evaluation = {
      question: "¿En qué situación conviene más usar RAG sobre tus propios documentos en lugar de hacer fine-tuning de entrada?",
      options: [
        "Cuando la información es pública y nunca cambia.",
        "Cuando necesitas información privada o que cambia seguido, sin reentrenar el modelo (más barato y rápido de mantener).",
        "Cuando quieres cambiar el estilo de escritura del modelo permanentemente.",
        "Cuando no tienes documentos propios.",
      ],
      answer: 1,
      explanation: "RAG es ideal para información privada o cambiante porque consulta documentos en tiempo real sin ajustar pesos, mientras que fine-tuning requiere reentrenar.",
    };
    c811.resources = {
      readings: [
        { title: "RAG vs fine-tuning", url: "https://huggingface.co/learn/llm-course", note: "Cuándo usar cada estrategia." },
        { title: "Arquitectura RAG", url: "https://www.pinecone.io/learn/series/rag/", note: "Guía de sistemas de recuperación aumentada." },
      ],
      videos: [
        { title: "RAG recuperacion aumentada informacion externa", url: "https://www.youtube.com/results?search_query=RAG+recuperacion+aumentada+informacion+externa+explicado", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para prototipar un flujo RAG sencillo." },
      ],
      sites: [
        { title: "Pinecone RAG series", url: "https://www.pinecone.io/learn/series/rag/", note: "Referencia de arquitectura RAG." },
      ],
    };
  }

  /* ---------- 8.1.2 Bases Vectoriales ---------- */
  const c812 = window.LESSON_CONTENT_C["8.1.2"];
  if (c812) {
    c812.concept = [
      "Las bases vectoriales almacenan grandes cantidades de vectores (embeddings) para encontrar textos parecidos en significado. En lugar de buscar coincidencias exactas de palabras, buscas por similitud semántica: textos que significan lo mismo aunque usen palabras distintas. La similitud del coseno mide qué tan cerca están dos vectores, y a escala esto permite buscar en millones de documentos en fracciones de segundo.",
      "Esta es la base de los motores de búsqueda semántica y de los sistemas RAG modernos. Entender la diferencia entre buscar por palabras exactas y buscar por significado es clave para diseñar sistemas que realmente entiendan lo que el usuario necesita.",
      "Indexar vectores y consultarlos por similitud es una habilidad práctica para trabajar con IA en producción.",
      "Imagina una biblioteca donde los libros están organizados por tema, no por autor. Buscar 'perro' te lleva a libros sobre mascotas, aunque la palabra 'perro' no aparezca en el título. Eso es búsqueda semántica.",
    ];
    c812.mechanics = [
      "Indexación de vectores (embeddings) para búsqueda rápida.",
      "Búsqueda por similitud semántica (similitud del coseno) a escala.",
      "Diferencia entre coincidencia exacta de palabras y búsqueda por significado.",
      "Bases de datos vectoriales como motor de búsqueda semántica.",
    ];
    c812.example = {
      title: "Buscar por significado vs. por palabras exactas",
      steps: [
        "Tienes tres documentos: 'comprar manzanas', 'adquirir frutas', 'reparar coche'.",
        "Búsqueda por palabra exacta 'frutas' solo encuentra el segundo.",
        "Búsqueda semántica encuentra también 'comprar manzanas' porque 'manzanas' y 'frutas' son vectores cercanos.",
        "En Excel, representa cada documento como un vector simple y calcula la similitud del coseno con la consulta.",
        "Observa que la búsqueda semántica encuentra resultados relevantes aunque no coincidan palabra por palabra.",
      ],
      result: "Una comparación que muestra que la búsqueda semántica encuentra más resultados relevantes que la exacta.",
    };
    c812.exercise = {
      title: "Comparar búsqueda exacta y semántica",
      goal: "Ver la diferencia entre coincidencia de palabras y significado.",
      steps: [
        "Crea una tabla con 5 documentos y sus vectores simples (2-3 dimensiones).",
        "Escribe una consulta y conviértela a vector.",
        "Busca coincidencias exactas de palabras entre consulta y documentos.",
        "Calcula similitud del coseno entre el vector de consulta y cada documento.",
        "Compara qué documentos encuentra cada método y escribe cuál es más útil.",
      ],
      deliverable: "Una hoja con documentos, vectores, búsqueda exacta, búsqueda semántica y una comparación escrita.",
    };
    c812.lab = {
      title: "Ejemplo práctico de similitud vectorial y bases de datos vectoriales",
      colab: [
        "import numpy as np",
        "def coseno(a,b): return np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b))",
        "consulta = np.array([1,1,0])",
        "doc1 = np.array([1,0.9,0.1])  # similar",
        "doc2 = np.array([0,0,1])      # diferente",
        "print('sim consulta-doc1:', coseno(consulta, doc1))",
        "print('sim consulta-doc2:', coseno(consulta, doc2))",
      ],
      excel: [],
    };
    c812.evaluation = {
      question: "¿Qué diferencia hay entre buscar por palabras exactas y buscar por significado?",
      options: [
        "No hay diferencia; ambos devuelven lo mismo.",
        "Buscar por palabras exactas compara cadenas de texto; buscar por significado compara vectores y encuentra sinónimos y conceptos afines aunque no coincidan palabra por palabra.",
        "Buscar por significado es siempre más lento.",
        "Buscar por palabras exactas encuentra más resultados.",
      ],
      answer: 1,
      explanation: "La búsqueda semántica encuentra documentos relacionados aunque usen palabras distintas, porque compara vectores de significado, no cadenas de texto exactas.",
    };
    c812.resources = {
      readings: [
        { title: "Bases de datos vectoriales", url: "https://www.pinecone.io/learn/series/rag/", note: "Almacenamiento y búsqueda de vectores." },
        { title: "Similitud del coseno", url: "https://scikit-learn.org/stable/modules/metrics.html", note: "Medida de cercanía entre vectores." },
      ],
      videos: [
        { title: "Base de datos vectorial busqueda semantica", url: "https://www.youtube.com/results?search_query=base+de+datos+vectorial+busqueda+semantica+similitud+coseno", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar similitud vectorial." },
      ],
      sites: [
        { title: "Pinecone vector database", url: "https://www.pinecone.io/", note: "Referencia de bases de datos vectoriales." },
      ],
    };
  }

  /* ---------- 8.1.3 Fine-Tuning vs RAG ---------- */
  const c813 = window.LESSON_CONTENT_C["8.1.3"];
  if (c813) {
    c813.concept = [
      "Decidir entre prompting, RAG y fine-tuning depende del problema, los datos y el mantenimiento. El prompting basta cuando una instrucción clara y ejemplos resuelven la tarea. El RAG conviene cuando necesitas información privada o que cambia seguido. El fine-tuning tiene sentido cuando necesitas cambiar el comportamiento o estilo del modelo de forma persistente, pero exige datos, costo y mantenimiento.",
      "Evitar la sobreingeniería es clave: no uses fine-tuning para algo que RAG resuelve más barato, ni RAG para algo que un buen prompt basta. Esta matriz de decisión te ayuda a elegir con criterio.",
      "La lección te da un marco práctico para elegir la estrategia adecuada en cada caso.",
      "Imagina que necesitas que un modelo hable con el tono de tu empresa. Podrías hacer fine-tuning (caro y lento), o podrías simplemente poner en el prompt 'responde con un tono profesional y amable' (gratis e inmediato). El fine-tuning es para cuando el prompting no es suficiente.",
    ];
    c813.mechanics = [
      "Criterios para elegir entre prompting, RAG y fine-tuning.",
      "Comparación de esfuerzo de mantenimiento, datos necesarios y control de comportamiento.",
      "Matriz de decisión según tipo de problema.",
      "Evitar sobreingeniería eligiendo la estrategia más adecuada.",
    ];
    c813.example = {
      title: "Matriz de decisión prompting vs RAG vs fine-tuning",
      steps: [
        "Caso A: necesitas que el modelo resuma textos con un formato específico → prompting con few-shot basta.",
        "Caso B: necesitas responder sobre precios que cambian cada semana → RAG sobre una hoja de precios actualizada.",
        "Caso C: necesitas que el modelo hable con el tono de tu marca siempre → fine-tuning con ejemplos de ese tono.",
        "Compara costo, complejidad y mantenimiento de cada uno.",
        "Elige la más barata que resuelva el problema sin sobreingeniería.",
      ],
      result: "Una matriz que asigna la estrategia adecuada a cada tipo de problema.",
    };
    c813.exercise = {
      title: "Elegir estrategia prompting / RAG / fine-tuning",
      goal: "Aplicar la matriz de decisión a casos reales.",
      steps: [
        "Plantea 3 escenarios distintos (uno para cada estrategia).",
        "Para cada uno, anota por qué eliges esa estrategia y no las otras.",
        "Compara costo, datos necesarios y mantenimiento.",
        "Escribe cuál evita sobreingeniería en cada caso.",
      ],
      deliverable: "Una matriz con 3 escenarios, la estrategia elegida y la justificación de cada una.",
    };
    c813.lab = {
      title: "Matriz de decisión (Prompting vs. RAG vs. Fine-Tuning)",
      colab: [
        "matriz = {",
        "    'prompting': 'Instruccion clara + few-shot; bajo costo, sin reentrenar',",
        "    'RAG': 'Informacion privada o cambiante; consulta documentos en tiempo real',",
        "    'fine-tuning': 'Cambiar tono/comportamiento persistente; datos y costo mayores',",
        "}",
        "for k,v in matriz.items():",
        "    print(k, ':', v)",
      ],
      excel: [],
    };
    c813.evaluation = {
      question: "¿Cuándo tiene sentido hacer fine-tuning en lugar de mejorar el prompt o usar RAG?",
      options: [
        "Siempre, porque es lo más avanzado.",
        "Cuando necesitas cambiar el comportamiento o estilo del modelo de forma persistente y justifica el costo y mantenimiento.",
        "Cuando tienes documentos privados que cambian seguido.",
        "Cuando quieres una respuesta más rápida sin importar el costo.",
      ],
      answer: 1,
      explanation: "Fine-tuning es para cambiar el comportamiento de forma persistente; prompting y RAG bastan para instrucciones claras o conocimiento externo sin reentrenar.",
    };
    c813.resources = {
      readings: [
        { title: "Prompting vs RAG vs fine-tuning", url: "https://huggingface.co/learn/llm-course", note: "Cuándo usar cada estrategia." },
        { title: "Fine-tuning de LLM", url: "https://huggingface.co/docs/transformers/training", note: "Ajustar pesos de un modelo (avanzado)." },
      ],
      videos: [
        { title: "Prompting vs RAG vs fine tuning cuando usar cada uno", url: "https://www.youtube.com/results?search_query=prompting+vs+RAG+vs+fine+tuning+cuando+usar+cada+uno", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar prompting y RAG." },
      ],
      sites: [
        { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito sobre estrategias de adaptación." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-21.js cargado: lecciones 8.1.1, 8.1.2, 8.1.3 expandidas"); }
})();
