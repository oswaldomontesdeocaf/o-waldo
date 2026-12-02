/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 8.3 (MLOps, Gobernanza y Proyecto Final)
   Lecciones 8.3.1, 8.3.2, 8.3.3
   ========================================================= */

(function () {
  "use strict";

  window.LESSON_CONTENT_C = window.LESSON_CONTENT_C || {};
  if (!window.LESSON_CONTENT_C["8.3.1"]) window.LESSON_CONTENT_C["8.3.1"] = {};
  if (!window.LESSON_CONTENT_C["8.3.2"]) window.LESSON_CONTENT_C["8.3.2"] = {};
  if (!window.LESSON_CONTENT_C["8.3.3"]) window.LESSON_CONTENT_C["8.3.3"] = {};

  /* ---------- 8.3.1 Operar un sistema en producción ---------- */
  const c831 = window.LESSON_CONTENT_C["8.3.1"];
  if (c831) {
    c831.concept = [
      "Desplegar un modelo es solo el comienzo del ciclo de vida, no el final. En producción necesitas vigilar latencia, costos de inferencia y cambios en los datos reales (drift): si los datos de producción se diferencian de los de entrenamiento, el modelo pierde precisión en silencio. El versionado y el seguimiento básico mantienen el sistema estable con el tiempo.",
      "Monitorear después de producción no es opcional: es lo que diferencia un sistema que funciona de uno que se degrada en silencio. Esta mentalidad operativa es lo que separa un experimento de un producto.",
      "Esta lección te enseña qué operar y cómo mantener un sistema estable tras el despliegue.",
      "Imagina que compras un coche: no solo lo compras y lo olvidas. Tienes que hacerle mantenimiento, cambiar el aceite, revisar los frenos. Lo mismo pasa con un modelo de IA: necesita monitoreo continuo para seguir funcionando bien.",
      "El drift es como el desgaste de los neumáticos: ocurre lentamente y no lo notas hasta que es un problema. Por eso necesitas revisarlo periódicamente.",
    ];
    c831.mechanics = [
      "Monitoreo de latencia, costos de inferencia y drift (cambio de datos).",
      "Versionado y seguimiento básico para mantener sistemas estables.",
      "Desplegar es solo el comienzo del ciclo de vida del sistema.",
      "Detectar degradación silenciosa antes de que afecte a los usuarios.",
    ];
    c831.example = {
      title: "Monitorear un modelo en producción",
      steps: [
        "Un modelo de predicción de ventas se despliega con buen rendimiento inicial.",
        "Pasados dos meses, los datos de clientes cambian (nuevos canales de venta).",
        "El modelo empieza a cometer más errores, pero nadie lo nota porque sigue respondiendo.",
        "Con monitoreo de drift detectas que los datos de entrada se han desviado de los de entrenamiento.",
        "Retrainas o ajustas el modelo antes de que el impacto sea grande.",
      ],
      result: "Un caso donde el monitoreo detecta deriva de datos antes de que el negocio sufra.",
    };
    c831.exercise = {
      title: "Plan de monitoreo para un modelo en producción",
      goal: "Definir qué vigilar tras el despliegue.",
      steps: [
        "Elige un modelo del curso (p. ej. regresión de ventas).",
        "Anota qué métricas vigilarías (error, latencia, costo, drift de datos de entrada).",
        "Define cada cuánto revisarías esas métricas.",
        "Escribe qué harías si detectas drift (reentrenar, ajustar, revisar datos).",
      ],
      deliverable: "Una hoja con métricas de monitoreo, frecuencia de revisión y plan de acción ante drift.",
    };
    c831.lab = {
      title: "Checklist operativo de mantenimiento y monitoreo",
      colab: [
        "checklist = [",
        "    'Monitorear error de prediccion en produccion',",
        "    'Vigilar latencia de respuesta',",
        "    'Controlar costos de inferencia',",
        "    'Detectar drift de datos de entrada',",
        "    'Versionar el modelo y los datos',",
        "    'Plan de reentrenamiento ante degradacion',",
        "]",
        "for item in checklist:",
        "    print('- [ ]', item)",
      ],
      excel: [],
    };
    c831.evaluation = {
      question: "¿Por qué es necesario monitorear un modelo después de ponerlo en producción incluso si funcionó bien durante las pruebas iniciales?",
      options: [
        "Porque los modelos nunca fallan después de desplegar.",
        "Porque los datos reales cambian (drift) y la latencia o los costos pueden degradar la experiencia; desplegar es solo el comienzo del ciclo de vida.",
        "Porque es un requisito legal en todos los países.",
        "Porque los modelos se borran solos tras un mes.",
      ],
      answer: 1,
      explanation: "El entorno y los datos cambian tras el despliegue, provocando drift y caída de rendimiento que solo el monitoreo puede detectar a tiempo.",
    };
    c831.resources = {
      readings: [
        { title: "MLOps y operaciones de ML", url: "https://cloud.google.com/learn/mlops", note: "Operar sistemas de ML en producción." },
        { title: "Drift de datos", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Cambio de datos con el tiempo." },
      ],
      videos: [
        { title: "Monitorear modelo en produccion drift", url: "https://www.youtube.com/results?search_query=monitorear+modelo+en+produccion+drift+MLOps", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para simular métricas de monitoreo." },
      ],
      sites: [
        { title: "Google Cloud MLOps", url: "https://cloud.google.com/learn/mlops", note: "Referencia de operaciones de ML." },
      ],
    };
  }

  /* ---------- 8.3.2 Ética, seguridad y gobernanza ---------- */
  const c832 = window.LESSON_CONTENT_C["8.3.2"];
  if (c832) {
    c832.concept = [
      "Trabajar con datos sensibles conlleva responsabilidades: proteger información confidencial, limitar accesos y documentar decisiones del sistema. Los riesgos de seguridad y los posibles impactos en las personas deben evaluarse antes de desplegar, no después. La transparencia, trazabilidad y criterios responsables hacen que tus soluciones sean más seguras y dignas de confianza.",
      "La ética y la gobernanza no son accesorios: son parte del trabajo de cualquier persona que construya con IA. Esta lección te da una guía práctica para revisar privacidad, riesgos y gobernanza antes de publicar una solución.",
      "Construir soluciones responsables es una ventaja competitiva y una obligación ética.",
      "Imagina que construyes una casa: no solo construyes las paredes, también instalas cerraduras, alarmas y detectores de humo. Lo mismo pasa con la IA: no solo construyes el modelo, también proteges los datos, limitas accesos y documentas decisiones.",
      "Un modelo con sesgos puede discriminar a ciertas personas. Un modelo con datos sensibles puede filtrar información privada. Por eso la gobernanza es tan importante como el código.",
    ];
    c832.mechanics = [
      "Privacidad de datos y control de accesos.",
      "Prevención de usos indebidos y sesgos.",
      "Transparencia, trazabilidad y documentación de decisiones.",
      "Guía de gobernanza y revisión de riesgos antes del despliegue.",
    ];
    c832.example = {
      title: "Revisar riesgos antes de desplegar una solución",
      steps: [
        "Tienes un modelo que usa datos de clientes (nombres, correos, historial de compras).",
        "Identifica qué datos son sensibles y quién debería acceder a ellos.",
        "Documenta cómo se toman las decisiones del modelo (qué variables usa y cómo).",
        "Revisa si el modelo podría tener sesgos contra cierto grupo de clientes.",
        "Define un proceso para corregir problemas si se detectan tras el despliegue.",
      ],
      result: "Una revisión de riesgos que protege datos y documenta decisiones antes de publicar.",
    };
    c832.exercise = {
      title: "Revisión de ética y gobernanza",
      goal: "Aplicar una guía de gobernanza a un proyecto del curso.",
      steps: [
        "Toma un proyecto que hayas construido en el curso (p. ej. un modelo de clasificación).",
        "Anota qué datos usa y si alguno es sensible.",
        "Documenta cómo toma decisiones el modelo (variables y reglas).",
        "Identifica posibles sesgos o usos indebidos.",
        "Escribe una guía breve de gobernanza para ese proyecto.",
      ],
      deliverable: "Una guía de gobernanza con privacidad, trazabilidad y revisión de riesgos para un proyecto del curso.",
    };
    c832.lab = {
      title: "Guía de gobernanza, privacidad y revisión de riesgos",
      colab: [
        "guia = {",
        "    'privacidad': '¿Qué datos sensibles se usan y quien accede?',",
        "    'trazabilidad': '¿Se documenta como se toman decisiones?',",
        "    'sesgos': '¿Se revisaron posibles prejuicios?',",
        "    'riesgos': '¿Hay un plan si algo sale mal despues del despliegue?',",
        "}",
        "for k,v in guia.items():",
        "    print(k, ':', v)",
      ],
      excel: [],
    };
    c832.evaluation = {
      question: "¿Qué prácticas reducen el riesgo al desplegar una solución de IA?",
      options: [
        "Ignorar los datos sensibles para no tener que protegerlos.",
        "Minimizar y proteger datos sensibles, limitar accesos, documentar decisiones y revisar sesgos antes de desplegar.",
        "Desplegar lo más rápido posible sin revisar nada.",
        "Usar todos los datos disponibles sin importar su origen.",
      ],
      answer: 1,
      explanation: "Proteger datos, limitar accesos, documentar decisiones y revisar sesgos son prácticas esenciales para reducir riesgos antes del despliegue.",
    };
    c832.resources = {
      readings: [
        { title: "Ética e IA responsable", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", note: "Riesgos y buenas prácticas de IA." },
        { title: "Privacidad y gobernanza de datos", url: "https://www.privacyinternational.org/", note: "Protección de datos personales." },
      ],
      videos: [
        { title: "Etica e IA responsable sesgos privacidad", url: "https://www.youtube.com/results?search_query=etica+IA+responsable+sesgos+privacidad+despliegue", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para documentar decisiones del modelo." },
      ],
      sites: [
        { title: "OWASP Top 10 for LLM", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", note: "Guía de riesgos de IA generativa." },
      ],
    };
  }

  /* ---------- 8.3.3 Proyecto Final Integrador ---------- */
  const c833 = window.LESSON_CONTENT_C["8.3.3"];
  if (c833) {
    c833.concept = [
      "El proyecto final integrador cierra el curso con un flujo completo de principio a fin: exploras y validas la lógica en Excel, implementas el modelo en código y lo conectas con una solución aplicada o flujo funcional. No es solo teoría: es un entregable real que demuestra que puedes recorrer todo el camino, desde datos sucios hasta un modelo útil.",
      "Documentar claramente decisiones, resultados y aprendizajes es parte del proyecto. Un proyecto bien documentado es más valioso que el código mismo, porque permite que otros (y tú en el futuro) entiendan por qué tomaste cada decisión.",
      "Este proyecto consolida todo lo aprendido y te da un portafolio tangible de lo que sabes hacer.",
      "Es como construir una casa: no solo pones ladrillos, también diseñas los planos, eliges los materiales y documentas qué hiciste y por qué. El proyecto final es tu casa terminada, lista para mostrar.",
      "No importa si el proyecto es pequeño o grande. Lo importante es que hayas recorrido todo el flujo y puedas explicar cada decisión que tomaste.",
    ];
    c833.mechanics = [
      "Construcción de un proyecto end-to-end: análisis inicial, modelado y aplicación práctica.",
      "Documentación clara de decisiones, resultados y aprendizajes.",
      "Entregable real que demuestra dominio del flujo completo.",
      "Cierre del curso con un proyecto aplicado, no solo teórico.",
    ];
    c833.example = {
      title: "Proyecto final: predicción de abandono de clientes",
      steps: [
        "Fase 1 (Excel): explora datos de clientes, limpia valores rotos, separa Train/Test, ajusta una regresión logística en celdas y verifica la matriz de confusión.",
        "Fase 2 (código): replica el modelo en Python con Pandas y Scikit-Learn, compara resultados con Excel.",
        "Fase 3 (aplicación): conecta el modelo con un flujo simple (p. ej. un cuaderno de Colab que lea un CSV nuevo y prediga abandono).",
        "Documenta decisiones: ¿por qué elegiste esas variables? ¿cómo manejaste el desbalance? ¿qué métrica usaste?",
      ],
      result: "Un proyecto completo con tres fases y documentación de decisiones.",
    };
    c833.exercise = {
      title: "Planificar tu proyecto final",
      goal: "Diseñar un proyecto end-to-end que cierre el curso.",
      steps: [
        "Elige un problema con datos que puedas conseguir (p. ej. ventas, clientes, sensores).",
        "Plantea las tres fases: Excel (explorar y validar), código (implementar), aplicación (conectar con un flujo).",
        "Anota qué entregable producirás (cuaderno, hoja, reporte).",
        "Escribe qué decisiones tendrás que documentar.",
      ],
      deliverable: "Un plan de proyecto final con problema, tres fases, entregable y decisiones a documentar.",
    };
    c833.lab = {
      title: "Rúbrica y guía del Proyecto Final Integrador",
      colab: [
        "rubrica = {",
        "    'fase_excel': 'Exploracion, limpieza y modelo en hojas de calculo',",
        "    'fase_codigo': 'Implementacion en Python/Colab',",
        "    'fase_aplicacion': 'Conexion con un flujo o solucion aplicada',",
        "    'documentacion': 'Decisiones, resultados y aprendizajes',",
        "}",
        "for k,v in rubrica.items():",
        "    print(k, ':', v)",
      ],
      excel: [],
    };
    c833.evaluation = {
      question: "¿Qué demuestra el proyecto final integrador?",
      options: [
        "Que sabes memorizar definiciones.",
        "Que puedes recorrer todo el flujo: datos sucios → modelo → aplicación, justificar decisiones y evaluar resultados.",
        "Que solo sabes usar Excel.",
        "Que solo sabes usar Python.",
      ],
      answer: 1,
      explanation: "El proyecto demuestra que sabes aplicar todo el flujo de forma práctica y documentar tus decisiones, no solo que conoces conceptos.",
    };
    c833.resources = {
      readings: [
        { title: "Proyectos de ciencia de datos end-to-end", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Flujo completo de modelado." },
        { title: "Documentar proyectos de IA", url: "https://huggingface.co/learn/llm-course", note: "Buenas prácticas de documentación." },
      ],
      videos: [
        { title: "Proyecto final IA end to end Excel Python", url: "https://www.youtube.com/results?search_query=proyecto+final+IA+end+to+end+Excel+Python", note: "Busca una explicación visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para la fase de código y aplicación." },
      ],
      sites: [
        { title: "Scikit-learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Referencia de flujo completo de modelado." },
      ],
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-23.js cargado: lecciones 8.3.1, 8.3.2, 8.3.3 expandidas"); }
})();
