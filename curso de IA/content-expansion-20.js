/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 7.2 (Prompt Engineering y Multimodalidad)
   Lecciones 7.2.1, 7.2.2, 7.2.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["7.2.1"]) window.LESSON_CONTENT_C["7.2.1"] = {};
  if (!window.LESSON_CONTENT_C["7.2.2"]) window.LESSON_CONTENT_C["7.2.2"] = {};
  if (!window.LESSON_CONTENT_C["7.2.3"]) window.LESSON_CONTENT_C["7.2.3"] = {};

  /* ---------- 7.2.1 Patrones avanzados de prompting ---------- */
  const c721 = window.LESSON_CONTENT_C["7.2.1"];
  if (c721) {
    c721.concept = [
      "El prompt engineering enseña a diseñar instrucciones claras para obtener respuestas consistentes. Usar ejemplos (few-shot) muestra al modelo qué esperas, el razonamiento paso a paso le obliga a pensar antes de responder, y los formatos estructurados como JSON hacen que la salida sea fácil de procesar por otro programa. Pasar de pedir algo al azar a obtener respuestas fiables mejora la utilidad del modelo en aplicaciones reales.",
      "Reducir la ambigüedad es clave: cuanto más específico sea el prompt, menos margen tendrá el modelo para inventar o desviarse. Esta habilidad es la que diferencia un usuario ocasional de alguien que integra modelos de lenguaje en flujos de trabajo.",
      "Esta lección te da patrones prácticos que puedes aplicar inmediatamente en cualquier conversación con un modelo de lenguaje.",
      "Un buen prompt es como una buena instrucción para un empleado: si es clara y específica, el resultado será bueno. Si es vaga, el resultado será impredecible. La diferencia está en los detalles.",
      "El few-shot es como mostrar ejemplos de trabajo previamente hecho. El razonamiento paso a paso es como pedirle al empleado que piensa en voz alta. El JSON es como pedirle que rellene un formulario en lugar de escribir una carta libre.",
    ];
    c721.mechanics = [
      "Zero-shot: instrucción sin ejemplos.",
      "Few-shot: instrucción con ejemplos de lo que se espera.",
      "Razonamiento guiado: pedir al modelo que piense paso a paso.",
      "Esquemas de salida estructurada (JSON) para integración con software.",
    ];
    c721.example = {
      title: "Mejorar un prompt con few-shot y JSON",
      steps: [
        "Prompt básico (zero-shot): 'Extrae la fecha de este texto'. Resultado impredecible.",
        "Prompt few-shot: añade 2-3 ejemplos de texto y la fecha extraída esperada.",
        "Pide razonamiento paso a paso: 'Piensa paso a paso antes de responder'.",
        "Pide salida en JSON: '{fecha: \"...\"}'.",
        "Compara que el resultado JSON es fácil de leer por un programa, mientras que el texto libre no lo es.",
      ],
      result: "Un prompt que pasa de texto libre impredecible a una salida estructurada y fiable.",
    };
    c721.exercise = {
      title: "Diseñar un prompt fiable",
      goal: "Pasar de una instrucción vaga a una salida estructurada.",
      steps: [
        "Escribe una instrucción vaga (p. ej. 'Resume este texto').",
        "Añade ejemplos few-shot de resumen y texto original.",
        "Pide razonamiento paso a paso antes del resumen.",
        "Pide la salida en JSON con campos 'resumen' y 'puntos_clave'.",
        "Compara la fiabilidad del resultado antes y después.",
      ],
      deliverable: "Un par de prompts (antes y después) y la salida JSON resultante.",
    };
    c721.lab = {
      title: "Guía de patrones de prompting y plantillas de salida estructurada",
      colab: [
        "prompt = '''",
        "Resume el siguiente texto en formato JSON con claves 'resumen' y 'puntos_clave':",
        "Ejemplo 1:",
        "Texto: ...",
        "Salida: {'resumen': '...', 'puntos_clave': ['...']}",
        "Texto: {texto_usuario}",
        "Salida:",
        "'''",
        "print('Prompt estructurado listo para enviar al modelo')",
      ],
      excel: [],
    };
    c721.evaluation = {
      question: "¿Por qué pedir una salida en JSON mejora la integración con software?",
      options: [
        "Porque JSON es más bonito visualmente.",
        "Porque define una estructura predecible y fácil de parsear, reduciendo la ambigüedad para integrar con otras herramientas.",
        "Porque JSON es más rápido de generar.",
        "Porque JSON solo lo entienden los modelos grandes.",
      ],
      answer: 1,
      explanation: "Un esquema estructurado como JSON da al modelo un formato predecible, lo que hace que la respuesta sea fácil de leer y usar por otro programa.",
    };
    c721.resources = {
      readings: [
        { title: "Patrones de prompting", url: "https://huggingface.co/learn/llm-course", note: "Zero-shot, few-shot y razonamiento guiado." },
        { title: "Salidas estructuradas JSON", url: "https://www.python.org/", note: "Formato de intercambio de datos." },
      ],
      videos: [
        { title: "Prompt engineering few-shot JSON", url: "https://www.youtube.com/results?search_query=prompt+engineering+few-shot+JSON+modelo+lenguaje", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar prompts estructurados." },
      ],
      sites: [
        { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", note: "Curso gratuito sobre prompting." },
      ],
    };
  }

  /* ---------- 7.2.2 Multimodalidad ---------- */
  const c722 = window.LESSON_CONTENT_C["7.2.2"];
  if (c722) {
    c722.concept = [
      "La multimodalidad es la capacidad de un sistema para procesar y generar información a través de distintas modalidades: texto, imagen, audio y video. Para que esto funcione, el sistema debe alinear representaciones de distintos tipos de datos en un mismo espacio, de modo que una palabra y la imagen que la describe estén cerca entre sí.",
      "Esto permite flujos como generar una imagen a partir de un texto, describir una imagen con palabras, o buscar audio por contenido de texto. Conocer los usos prácticos y las consideraciones de cada modalidad te ayuda a elegir la herramienta adecuada para cada caso.",
      "Los sistemas modernos ya no son solo de texto: entienden y generan en varios formatos al mismo tiempo.",
      "La multimodalidad es como ser políglota: no solo hablas varios idiomas, sino que puedes traducir entre ellos. Un modelo multimodal puede 'traducir' de texto a imagen, de imagen a texto, de audio a texto, etc.",
      "La clave es la alineación: todos los tipos de datos comparten un mismo espacio vectorial, lo que permite compararlos y combinarlos.",
    ];
    c722.mechanics = [
      "Procesamiento conjunto de texto, imagen, audio y video.",
      "Alineación de representaciones de distintos tipos de datos en un mismo espacio.",
      "Casos de aplicación: texto a imagen, descripción de imágenes, búsqueda multimodal.",
      "Consideraciones al trabajar con varias modalidades.",
    ];
    c722.example = {
      title: "Un flujo multimodal: texto a imagen",
      steps: [
        "El usuario escribe un texto: 'un gato astronauta en Marte'.",
        "El sistema codifica el texto en un vector (embedding).",
        "Busca en el espacio alineado la representación visual que corresponda.",
        "Genera una imagen que coincida con esa representación.",
        "El resultado es una imagen creada a partir de texto, sin que un humano la dibujara.",
      ],
      result: "Un ejemplo de cómo texto y imagen se alinean en un mismo sistema para generar contenido nuevo.",
    };
    c722.exercise = {
      title: "Identificar usos multimodales",
      goal: "Reconocer aplicaciones prácticas de la multimodalidad.",
      steps: [
        "Lista 3 herramientas que uses o conozcas que combinen texto e imagen (p. ej. generadores de imágenes).",
        "Para cada una, anota qué entrada usa y qué salida produce.",
        "Identifica dónde está la alineación (texto → representación visual).",
        "Escribe una frase sobre qué consideraciones tendría en cuenta al usar una herramienta así (privacidad, derechos, calidad).",
      ],
      deliverable: "Una lista de 3 usos multimodales con entrada, salida y una consideración escrita para cada uno.",
    };
    c722.lab = {
      title: "Cuadro de capacidades y ejemplos multimodales",
      colab: [
        "print('Modalidades: texto, imagen, audio, video')",
        "print('Ejemplo texto->imagen: descripcion escrita genera imagen')",
        "print('Ejemplo imagen->texto: imagen genera descripcion escrita')",
        "print('Alineacion: mismo espacio vectorial para texto e imagen')",
      ],
      excel: [],
    };
    c722.evaluation = {
      question: "¿Qué implica que un sistema sea multimodal?",
      options: [
        "Que solo puede procesar texto.",
        "Que puede entender y generar más de un tipo de dato, alineando sus representaciones en un mismo espacio.",
        "Que es más lento que un sistema de texto puro.",
        "Que solo funciona con video.",
      ],
      answer: 1,
      explanation: "Un sistema multimodal integra varios tipos de datos y alinea sus representaciones para que puedan relacionarse entre sí.",
    };
    c722.resources = {
      readings: [
        { title: "Multimodalidad en IA", url: "https://huggingface.co/learn/llm-course", note: "Sistemas que combinan texto, imagen, audio y video." },
        { title: "CLIP y alineación texto-imagen", url: "https://openai.com/research/clip", note: "Modelo que alinea texto e imágenes (referencia avanzada)." },
      ],
      videos: [
        { title: "IA multimodal texto imagen audio", url: "https://www.youtube.com/results?search_query=IA+multimodal+texto+imagen+audio+video", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para experimentar con modelos multimodales." },
      ],
      sites: [
        { title: "OpenAI CLIP", url: "https://openai.com/research/clip", note: "Alineación entre texto e imágenes." },
      ],
    };
  }

  /* ---------- 7.2.3 Alucinaciones y evaluación ---------- */
  const c723 = window.LESSON_CONTENT_C["7.2.3"];
  if (c723) {
    c723.concept = [
      "Una respuesta bien escrita y coherente puede ser falsa: el modelo optimiza la probabilidad de texto, no la veracidad de los hechos. Esto se llama alucinación, y es uno de los riesgos más importantes al usar modelos generativos. También existen sesgos que pueden reflejarse en las respuestas, y errores que suenan plausibles pero son incorrectos.",
      "Para no confiar ciegamente, necesitas criterios y pruebas sistemáticas: contrastar fuentes, verificar datos críticos y auditar la calidad antes de usar un resultado. Desarrollar hábitos de evaluación rigurosa es lo que diferencia un uso responsable de uno peligroso.",
      "Esta lección te enseña a detectar alucinaciones, sesgos y fallos, y a evaluar respuestas generativas con criterio.",
      "Una alucinación es como un estudiante que responde un examen con confianza pero inventa los datos. Suena convincente, pero es falso. El modelo hace lo mismo: predice el siguiente token más probable, no verifica si es cierto.",
      "La evaluación rigurosa es como ser un editor de periódico: no publicas nada sin verificar primero las fuentes.",
    ];
    c723.mechanics = [
      "Identificación de alucinaciones: respuestas convincentes pero falsas.",
      "Detección de sesgos y errores plausibles pero incorrectos.",
      "Métodos prácticos para evaluar y auditar respuestas generativas.",
      "Hábitos de evaluación rigurosa antes de confiar en un resultado.",
    ];
    c723.example = {
      title: "Detectar una alucinación",
      steps: [
        "Pide al modelo una cita o un dato histórico específico (p. ej. un libro y su autor).",
        "Lee la respuesta: puede sonar perfecta y bien escrita.",
        "Busca el dato en una fuente fiable para verificarlo.",
        "Comprueba si el dato es real o si el modelo lo inventó (alucinación).",
        "Escribe una frase sobre por qué la fluidez no garantiza la veracidad.",
      ],
      result: "Una experiencia de verificación que demuestra que una respuesta bien escrita puede contener información falsa.",
    };
    c723.exercise = {
      title: "Auditar una respuesta generativa",
      goal: "Detectar alucinaciones y evaluar la calidad de una respuesta.",
      steps: [
        "Genera una respuesta a una pregunta factual con un modelo de lenguaje.",
        "Busca cada dato clave en una fuente externa fiable.",
        "Marca qué es correcto y qué es alucinado.",
        "Identifica si hay sesgos en el tono o en el contenido.",
        "Escribe una conclusión sobre si confiarías en ese resultado para una decisión real.",
      ],
      deliverable: "Una respuesta generada, su verificación contra fuentes externas y una conclusión escrita sobre su fiabilidad.",
    };
    c723.lab = {
      title: "Rúbrica de evaluación de respuestas generativas",
      colab: [
        "rubrica = {",
        "    'veracidad': '¿Los datos son correctos segun fuentes externas?',",
        "    'sesgos': '¿Hay prejuicios en el tono o contenido?',",
        "    'coherencia': '¿La respuesta es lógica y fluida?',",
        "    'fuentes': '¿Se pueden contrastar los datos citados?',",
        "}",
        "for k,v in rubrica.items():",
        "    print(k, ':', v)",
      ],
      excel: [],
    };
    c723.evaluation = {
      question: "¿Por qué una respuesta de un modelo generativo puede sonar coherente y bien escrita pero contener información falsa (alucinación)?",
      options: [
        "Porque el modelo siempre dice la verdad.",
        "Porque el modelo optimiza probabilidad de texto, no veracidad de hechos; la fluidez no garantiza que sea correcto.",
        "Porque el modelo no sabe escribir bien.",
        "Porque solo alucina en inglés.",
      ],
      answer: 1,
      explanation: "El modelo genera texto probable, no verificado. Una frase puede sonar convincente sin estar fundamentada, por eso hay que contrastar fuentes y auditar sistemáticamente.",
    };
    c723.resources = {
      readings: [
        { title: "Alucinaciones en modelos de lenguaje", url: "https://huggingface.co/learn/llm-course", note: "Por qué los modelos inventan información y cómo detectarlo." },
        { title: "OWASP Top 10 para LLM", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", note: "Riesgos y buenas prácticas en IA generativa." },
      ],
      videos: [
        { title: "Alucinaciones IA generativa detectar", url: "https://www.youtube.com/results?search_query=alucinaciones+IA+generativa+detectar+verificar", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar y auditar respuestas." },
      ],
      sites: [
        { title: "OWASP Top 10 for LLM", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", note: "Guía de riesgos de IA generativa." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-20.js cargado: lecciones 7.2.1, 7.2.2, 7.2.3 expandidas"); }
})();
