/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 8.2 (Agentes y Multiagente)
   Lecciones 8.2.1, 8.2.2
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["8.2.1"]) window.LESSON_CONTENT_C["8.2.1"] = {};
  if (!window.LESSON_CONTENT_C["8.2.2"]) window.LESSON_CONTENT_C["8.2.2"] = {};

  /* ---------- 8.2.1 Agentes autónomos ---------- */
  const c821 = window.LESSON_CONTENT_C["8.2.1"];
  if (c821) {
    c821.concept = [
      "Un agente es un modelo de lenguaje que puede actuar: se le dan herramientas, memoria y un ciclo de decisión para avanzar hacia un objetivo. A diferencia de una consulta aislada (pregunta-respuesta), un agente consulta funciones, revisa resultados intermedios y decide el siguiente paso. Entender la diferencia entre responder y operar es clave para diseñar sistemas que hagan cosas, no solo que hablen.",
      "Las herramientas (function calling) permiten consultar bases de datos, hacer cálculos o enviar mensajes. La memoria conserva el contexto entre pasos. Diseñar pasos seguros y acotados evita bucles o acciones no deseadas.",
      "Esta lección explica el ciclo de un agente y cómo añadir herramientas y memoria sin perder el control.",
      "Un agente es como un asistente personal: no solo responde preguntas, sino que puede hacer cosas por ti: reservar una cita, enviar un correo, consultar el clima. La diferencia es que tiene herramientas y puede decidir cuándo usarlas.",
      "El ciclo de un agente es: observar → decidir → actuar → observar el resultado → decidir de nuevo. Es un bucle continuo hasta alcanzar el objetivo.",
    ];
    c821.mechanics = [
      "Uso de herramientas (function calling): consultar funciones externas.",
      "Memoria: conservar contexto entre pasos del ciclo.",
      "Ciclos iterativos de acción: decidir, ejecutar, observar, repetir.",
      "Pasos seguros y acotados para evitar bucles o acciones no deseadas.",
    ];
    c821.example = {
      title: "Ciclo de un agente con herramienta de consulta",
      steps: [
        "El agente recibe una pregunta: '¿Cuál es el precio del producto X?'.",
        "Decide usar la herramienta 'consultar_precio' con el nombre del producto.",
        "La herramienta devuelve el precio (resultado intermedio).",
        "El agente revisa el resultado y genera la respuesta final al usuario.",
        "Si la herramienta falla, el agente decide reintentar o informar el error, sin bucle infinito.",
      ],
      result: "Un flujo donde el modelo decide actuar, observa el resultado y responde, en vez de solo adivinar.",
    };
    c821.exercise = {
      title: "Diseñar el ciclo de un agente",
      goal: "Diferenciar una consulta aislada de un flujo con acciones.",
      steps: [
        "Plantea una tarea que requiera acción (p. ej. consultar el clima y sugerir ropa).",
        "Dibuja el ciclo: qué herramientas usaría el agente, qué memoria necesita y cuántos pasos da.",
        "Identifica dónde podría entrar en bucle y cómo acotarlo.",
        "Escribe la diferencia entre responder directamente y actuar como agente.",
      ],
      deliverable: "Un diagrama de ciclo de agente con herramientas, memoria y un punto de control de seguridad.",
    };
    c821.lab = {
      title: "Esquema del ciclo de un agente con herramientas y memoria",
      colab: [
        "print('Ciclo del agente:')",
        "print('1. Recibir objetivo')",
        "print('2. Decidir si usar una herramienta (function calling)')",
        "print('3. Ejecutar herramienta y observar resultado')",
        "print('4. Actualizar memoria con el resultado')",
        "print('5. Repetir hasta alcanzar el objetivo o detenerse')",
      ],
      excel: [],
    };
    c821.evaluation = {
      question: "¿Qué añaden las herramientas y la memoria a un modelo de lenguaje cuando pasa de responder un mensaje a operar como agente?",
      options: [
        "Que el modelo responda más rápido.",
        "Herramientas para ejecutar acciones y memoria para conservar estado entre pasos, permitiendo un ciclo de decisión hacia un objetivo.",
        "Que el modelo ya no necesite instrucciones del usuario.",
        "Que el modelo pueda funcionar sin conexión a internet.",
      ],
      answer: 1,
      explanation: "Las herramientas dan capacidad de acción y la memoria permite sostener el contexto entre pasos, convirtiendo una respuesta aislada en un ciclo de decisión.",
    };
    c821.resources = {
      readings: [
        { title: "Agentes de IA y function calling", url: "https://huggingface.co/learn/llm-course", note: "Agentes con herramientas y memoria." },
        { title: "Patrones de agentes", url: "https://www.langchain.com/", note: "Framework para construir agentes (referencia)." },
      ],
      videos: [
        { title: "Agente IA function calling memoria", url: "https://www.youtube.com/results?search_query=agente+IA+function+calling+memoria+ciclo+de+decision", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para prototipar la lógica de un agente." },
      ],
      sites: [
        { title: "LangChain", url: "https://www.langchain.com/", note: "Framework de agentes de IA." },
      ],
    };
  }

  /* ---------- 8.2.2 Sistemas Multiagente ---------- */
  const c822 = window.LESSON_CONTENT_C["8.2.2"];
  if (c822) {
    c822.concept = [
      "Los sistemas multiagente dividen tareas complejas entre varios agentes o roles especializados que colaboran y se revisan entre sí. Por ejemplo, un agente investiga, otro redacta y un tercero verifica. Separar responsabilidades mejora la calidad, pero añade complejidad de coordinación y riesgo de bucles o acciones no deseadas.",
      "Aprender cuándo separar responsabilidades y cuáles son los retos de control te ayuda a diseñar sistemas multiagente que sean útiles sin volverse incontrolables. El checklist de control es tu red de seguridad.",
      "Esta lección te da patrones de colaboración y una guía para decidir cuándo vale la pena usar varios agentes en vez de uno.",
      "Un sistema multiagente es como un equipo de trabajo: cada persona tiene un rol especializado (investigador, redactor, editor) y se comunican entre sí para lograr un objetivo común.",
      "La clave es la coordinación: si los agentes no se comunican bien, pueden trabajar en contra uno del otro o entrar en bucles infinitos.",
    ];
    c822.mechanics = [
      "Reparto de tareas entre roles especializados (investigar, redactar, verificar).",
      "Flujos de coordinación entre agentes.",
      "Beneficios: especialización y revisión mutua.",
      "Riesgos: complejidad de coordinación y bucles.",
    ];
    c822.example = {
      title: "Flujo multiagente: investigar, redactar, verificar",
      steps: [
        "Agente 1 (investigador): busca información sobre un tema.",
        "Agente 2 (redactor): escribe un borrador basado en esa información.",
        "Agente 3 (verificador): revisa el borrador en busca de errores o alucinaciones.",
        "Si el verificador encuentra un error, devuelve el borrador al redactor con notas.",
        "El ciclo termina cuando el verificador aprueba el contenido.",
      ],
      result: "Un flujo donde tres roles especializados colaboran y se revisan para producir un resultado de mayor calidad.",
    };
    c822.exercise = {
      title: "Diseñar un flujo multiagente",
      goal: "Decidir cuándo separar responsabilidades entre varios agentes.",
      steps: [
        "Plantea una tarea compleja (p. ej. crear un informe de mercado).",
        "Divídela en subtareas y asígnalas a roles: investigador, redactor, verificador.",
        "Dibuja cómo se comunican y en qué orden actúan.",
        "Identifica dónde podría haber un bucle y cómo acortarlo.",
        "Escribe una frase sobre si un solo agente sería suficiente o si vale la pena varios.",
      ],
      deliverable: "Un diagrama de flujo multiagente con roles, comunicación y un punto de control.",
    };
    c822.lab = {
      title: "Patrones de colaboración multiagente y checklist de control",
      colab: [
        "roles = ['investigador', 'redactor', 'verificador']",
        "for rol in roles:",
        "    print(rol, '- rol especializado asignado')",
        "checklist = ['¿Hay bucle infinito?', '¿Cada rol tiene una tarea clara?', '¿Hay revisión mutua?']",
        "print('Checklist de control:', checklist)",
      ],
      excel: [],
    };
    c822.evaluation = {
      question: "¿Cuándo conviene dividir una tarea entre varios agentes?",
      options: [
        "Siempre, porque más agentes son mejores.",
        "Cuando hay subtareas distintas (investigar, redactar, verificar) que benefician de especialización y revisión mutua, aceptando la complejidad de coordinación.",
        "Cuando el presupuesto es ilimitado.",
        "Cuando no se quiere usar memoria.",
      ],
      answer: 1,
      explanation: "Dividir tareas entre agentes especializados mejora la calidad mediante revisión mutua, pero añade complejidad que hay que controlar.",
    };
    c822.resources = {
      readings: [
        { title: "Sistemas multiagente", url: "https://huggingface.co/learn/llm-course", note: "Colaboración entre agentes especializados." },
        { title: "Patrones de agentes", url: "https://www.langchain.com/", note: "Patrones de colaboración y control." },
      ],
      videos: [
        { title: "Sistema multiagente roles especializados", url: "https://www.youtube.com/results?search_query=sistema+multiagente+roles+especializados+colaboracion", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para prototipar flujos multiagente." },
      ],
      sites: [
        { title: "LangChain", url: "https://www.langchain.com/", note: "Framework de agentes y flujos multiagente." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-22.js cargado: lecciones 8.2.1, 8.2.2 expandidas"); }
})();
