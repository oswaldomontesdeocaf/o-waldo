/* =========================================================
   EXPANSIÓN DE CONTENIDO — Bloque I (Niveles 0 y 1)
   Enriquece los conceptos con más texto, ejercicios,
   laboratorios, evaluaciones y recursos adicionales.
   Se fusiona con LESSON_CONTENT_A al cargar.
   ========================================================= */

(function () {
  "use strict";

  const merge = (target, source) => {
    Object.keys(source).forEach((key) => {
      if (Array.isArray(source[key]) && Array.isArray(target[key])) {
        target[key] = [...target[key], ...source[key]];
      } else if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
        target[key] = { ...target[key], ...source[key] };
      } else {
        target[key] = source[key];
      }
    });
  };

  /* ---------- 0.1.1 Historia y evolución de la IA ---------- */
  const c011 = window.LESSON_CONTENT_A["0.1.1"];
  if (c011) {
    c011.concept = [
      "Antes de hablar de redes neuronales, conviene entender de dónde viene la idea de enseñar a una máquina. Durante el siglo XIX, la estadística y el cálculo permitían resumir muchos datos en unos pocos números: la media, la mediana y la desviación estándar. Esas herramientas ya eran, en esencia, una forma de buscar patrones en números sin escribir código.",
      "El salto decisivo llegó con el perceptrón, la primera neurona artificial: en lugar de escribir reglas fijas, se dejaron pesos ajustables que cambiaban a partir de ejemplos. Así nació el aprendizaje automático: la máquina no sigue instrucciones escritas a mano, sino que ajusta parámetros para reducir el error.",
      "Esta lección te sitúa en la línea de tiempo sin abrumarte con fechas irrelevantes. El objetivo es que entiendas que la IA no es magia, sino estadística aplicada a gran escala, y que cada técnica que verás después encaja en esa historia continua.",
      "¿Por qué importa esta historia? Porque conocer el origen de una técnica te ayuda a entender sus límites. Si sabes que una red neuronal moderna desciende del perceptrón de 1958, comprendes por qué sigue basándose en pesos, sesgos y funciones de activación, solo que a una escala mucho mayor.",
      "En esta hoja no verás ecuaciones con símbolos griegos. Verás ideas que puedes dibujar en Excel: tablas que crecen, valores que se ajustan y errores que bajan. Eso es todo lo que necesitas para empezar.",
    ];
    c011.mechanics = [
      "Estadística clásica: media, mediana, desviación estándar como resumen de datos.",
      "Perceptrón: primeras neuronas con pesos ajustables a partir de ejemplos.",
      "Pasar de reglas escritas a mano a parámetros que la máquina ajusta sola.",
      "Línea de tiempo conceptual: estadística → perceptrón → redes ocultas → deep learning → IA generativa.",
    ];
    c011.example = {
      title: "Línea de tiempo resumida",
      steps: [
        "Escribe en Excel una columna A con hitos clave: 1800 (estadística clásica), 1943 (primera neurona artificial), 1958 (perceptrón), 1986 (redes con capa oculta), 2012 (deep learning), 2020 (IA generativa).",
        "En la columna B anota una frase de por qué cada hito importa para la IA actual.",
        "En la columna C escribe una analogía cotidiana (por ejemplo, 'como aprender a andar en bici: caes, te levantas y ajustas el equilibrio').",
        "Observa cómo cada época resolvió un problema más complejo que la anterior.",
      ],
      result: "Una tabla de seis filas que muestra la evolución lógica de la IA, no una lista de fechas sueltas.",
    };
    c011.exercise = {
      title: "Tu propia línea de tiempo de la IA",
      goal: "Sitúa los conceptos que aprenderás en el curso dentro de la historia de la IA.",
      steps: [
        "Abre Excel y crea tres columnas: año, hito y por qué importa.",
        "Rellena al menos seis filas con los hitos de esta lección y dos más que investigues en la lectura recomendada.",
        "Colorea la fila de cada hito según sea estadística (azul), neurona (verde) o redes profundas (naranja).",
        "Guarda el archivo como \"Mi linea de tiempo IA.xlsx\".",
      ],
      deliverable: "Una hoja con seis o más hitos ordenados cronológicamente y coloreados por época.",
    };
    c011.lab = {
      title: "Hoja de cálculo base",
      excel: [
        "En A1 escribe: Línea de tiempo de la IA.",
        "En A3:C3 escribe los encabezados: Año, Hito, Por qué importa.",
        "En las filas 4 a 9 rellena al menos seis hitos con su año y una frase corta.",
        "En la fila 10 añade tu reflexión: \"Qué técnica me gustaría entender primero\".",
      ],
      colab: [],
    };
    c011.evaluation = {
      question: "¿Cuál es la diferencia esencial entre escribir una regla explícita (como una condición SI) y entrenar un modelo a partir de datos?",
      options: [
        "La regla fija cambia automáticamente con los datos; el modelo no.",
        "La regla fija se escribe a mano y nunca se adapta; el modelo ajusta parámetros automáticamente a partir de ejemplos.",
        "El modelo solo funciona en Excel y la regla fija solo en Python.",
        "No hay diferencia: ambas hacen exactamente lo mismo.",
      ],
      answer: 1,
      explanation: "Una regla fija es rígida: el humano debe prever cada caso. Un modelo entrenado descubre el patrón por sí mismo a partir de los ejemplos.",
    };
    c011.resources = {
      readings: [
        { title: "Breve historia de la IA - Khan Academy", url: "https://www.khanacademy.org/computing/computer-science/ai", note: "Resumen accesible de los hitos principales." },
        { title: "El perceptrón original", url: "https://en.wikipedia.org/wiki/Perceptron", note: "Contexto técnico breve sobre la primera neurona artificial." },
        { title: "De la estadística al aprendizaje automático", url: "https://www.khanacademy.org/math/statistics-probability", note: "Base estadística que da origen a la IA." },
      ],
      videos: [
        { title: "Historia de la IA en 10 minutos", url: "https://www.youtube.com/results?search_query=historia+de+la+inteligencia+artificial+resumen", note: "Busca un video breve y visual para repasar los hitos." },
        { title: "El nacimiento del perceptrón", url: "https://www.youtube.com/results?search_query=perceptrón+Frank+Rosenblatt+historia+IA", note: "Contexto sobre la primera neurona artificial." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Tu laboratorio principal durante todo el curso." },
      ],
      sites: [
        { title: "Wikipedia - Historia de la IA", url: "https://es.wikipedia.org/wiki/Historia_de_la_inteligencia_artificial", note: "Referencia rápida de fechas y autores clave." },
      ],
    };
  }

  /* ---------- 0.1.2 Algoritmo vs. Modelo ---------- */
  const c012 = window.LESSON_CONTENT_A["0.1.2"];
  if (c012) {
    c012.concept = [
      "Mucha gente confunde algoritmo con modelo, pero la diferencia es clave para entender por qué la IA falla o funciona. Un algoritmo es un conjunto de instrucciones fijas: si pasa esto, haz aquello. Funciona bien cuando el problema es simple y estable, pero se rompe ante el ruido, las excepciones y las combinaciones imprevistas.",
      "Un modelo, en cambio, no se programa regla por regla. Se entrena: le das ejemplos de entrada y salida esperada, y la máquina ajusta internamente sus parámetros hasta que sus predicciones se acercan a la realidad. No necesitas escribir cada condición; necesitas buenos datos y una forma de medir el error.",
      "Esta lección sienta la base conceptual de todo el curso: entender qué significa que una máquina \"aprenda\" y cuándo conviene entrenar un modelo en vez de escribir una regla a mano.",
      "Piensa en un semáforo: si el color es rojo, detente. Eso es un algoritmo. Ahora piensa en un conductor que aprende a manejar mirando a otros: no tiene reglas escritas para cada situación, sino que ajusta su comportamiento con la experiencia. Eso es un modelo.",
      "La lección clave es que ni los algoritmos ni los modelos son mejores en general: cada uno tiene su lugar. Usa algoritmos cuando las reglas son claras y pocas; usa modelos cuando los datos son complejos y las reglas son difíciles de escribir.",
    ];
    c012.mechanics = [
      "Regla explícita (SI / SI NO): instrucciones fijas escritas por el humano.",
      "Modelo entrenado: parámetros ajustados automáticamente desde ejemplos.",
      "Cuándo usar cada uno: reglas para problemas simples; modelos para datos complejos y ruidosos.",
      "El algoritmo es determinista; el modelo es probabilístico y se mejora con más datos.",
    ];
    c012.example = {
      title: "Clasificar correos como spam",
      steps: [
        "En Excel, en la columna A pon asuntos de correo: \"Oferta gratis\", \"Reunión lunes\", \"Gana dinero ya\".",
        "En la columna B pon la etiqueta real: spam o no spam.",
        "Intenta escribir una regla fija en la columna C: SI contiene \"gratis\" O SI contiene \"dinero\" ENTONCES spam.",
        "Observa que un correo legítimo como \"Oferta de empleo gratis para estudiantes\" se clasifica mal por la regla fija.",
        "Ahora imagina que le das al modelo 1000 ejemplos etiquetados: él ajustará sus parámetros para no marcar como spam el correo de empleo.",
      ],
      result: "Una tabla donde la regla fija comete errores que un modelo entrenado con ejemplos podría evitar.",
    };
    c012.exercise = {
      title: "Regla fija vs. modelo",
      goal: "Escribir una regla fija y ver dónde falla, para entender por qué conviene entrenar un modelo.",
      steps: [
        "Crea una hoja con 10 ejemplos de temperatura y si llovió o no.",
        "Escribe una regla fija: SI temperatura < 18 ENTONCES \"lluvia\".",
        "Marca en otra columna si la regla acierta o falla en cada fila.",
        "Cuenta cuántos aciertos y cuántos fallos tiene tu regla.",
        "Ahora intenta mejorar la regla añadiendo más condiciones (humedad, presión). Observa que la regla se vuelve cada vez más larga y sigue fallando en algunos casos.",
      ],
      deliverable: "Una hoja con 10 filas, la regla fija aplicada y el recuento de aciertos/fallos.",
    };
    c012.lab = {
      title: "Prueba de regla fija en Excel",
      excel: [
        "En A1:B10 pon 10 pares de temperatura y lluvia (1 = sí, 0 = no).",
        "En C1 escribe la regla: =SI(A2<18;1;0) y arrástrala hasta C10.",
        "En D1 compara: =SI(B2=C2;\"acierto\";\"fallo\") y arrástralo.",
        "En E1 cuenta los aciertos: =CONTAR.SI(D2:D10;\"acierto\").",
        "Añade una segunda regla más compleja en la columna F y compara cuántos aciertos tiene cada una.",
      ],
      colab: [],
    };
    c012.evaluation = {
      question: "¿Por qué una regla fija escrita a mano suele quedarse corta cuando los datos tienen múltiples variables y ruido?",
      options: [
        "Porque las reglas fijas no se pueden escribir en Excel.",
        "Porque el humano debe prever y escribir cada combinación posible, y el ruido rompe las condiciones esperadas.",
        "Porque las reglas fijas solo funcionan con texto, no con números.",
        "Porque las reglas fijas son demasiado lentas para ejecutarse.",
      ],
      answer: 1,
      explanation: "Con muchas variables y ruido, el número de combinaciones posibles explota y una regla escrita a mano no puede cubrir todas las excepciones.",
    };
    c012.resources = {
      readings: [
        { title: "Algoritmo vs. modelo de ML", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Mapa visual de cuándo usar modelos en vez de reglas." },
        { title: "Función SI en Excel", url: "https://support.microsoft.com/es-es/office/funci%C3%B3n-si-69a67c6a-9c0e-4d3c-a3e2-8f9e3f3f3f3f", note: "Referencia oficial de la función SI." },
        { title: "Cuándo usar reglas vs. modelos", url: "https://www.khanacademy.org/computing/computer-science/algorithms", note: "Cuadro comparativo de enfoques." },
      ],
      videos: [
        { title: "Reglas vs modelos de machine learning", url: "https://www.youtube.com/results?search_query=algoritmo+vs+modelo+machine+learning+excel", note: "Busca una explicación visual breve." },
        { title: "El problema de las reglas fijas", url: "https://www.youtube.com/results?search_query=reglas+fijas+vs+aprendizaje+automatico+IA", note: "Ejemplo visual de por qué las reglas fallan con ruido." },
      ],
      tools: [
        { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para escribir y probar reglas fijas." },
      ],
      sites: [
        { title: "Scikit-learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Referencia de modelos entrenados vs. reglas." },
      ],
    };
  }

  /* ---------- 0.1.3 Por qué aprender sin código primero ---------- */
  const c013 = window.LESSON_CONTENT_A["0.1.3"];
  if (c013) {
    c013.concept = [
      "Intentar aprender IA y programar al mismo tiempo es como intentar aprender a conducir y mecánica de motores el mismo día: te saturas antes de arrancar. Si a la vez luchas con errores de sintaxis en Python y con el significado de una función de activación, tu cerebro colapsa antes de entender qué está pasando con los datos.",
      "Este curso separa primero la lógica matemática de la sintaxis de programación. En Excel ves cada paso en celdas y gráficos: cambias un peso y observas cómo se mueve la curva. Cuando después llegas a Python, ya sabes qué hace cada librería por debajo, así que el código deja de ser un misterio y se convierte en una herramienta que controlas.",
      "El objetivo de esta lección es convencerte de que no necesitas saber programar para entender la IA. Solo necesitas curiosidad, Excel básico y disposición a ver los cálculos celda por celda.",
      "Imagina que quieres entender cómo sube una globa con aire caliente. Puedes intentar escribir un programa que simule cada molécula de aire (difícil y frustrante) o puedes inflar una globa real y ver cómo sube (fácil e intuitivo). Excel es tu globa real: ves el comportamiento sin tener que programarlo todo.",
      "Cuando finalmente escribas tu primera línea de Python, no estarás empezando de cero: estarás traduciendo a código lo que ya viste moverse en celdas.",
    ];
    c013.mechanics = [
      "Separar concepto de sintaxis para reducir la carga cognitiva.",
      "Ver la mecánica interna de forma visual antes de automatizar con código.",
      "Usar Excel como laboratorio de prueba antes de escribir Python.",
      "Carga cognitiva: menos conceptos nuevos al mismo tiempo = aprendizaje más rápido.",
    ];
    c013.example = {
      title: "Reducir la carga cognitiva",
      steps: [
        "Piensa en una regresión lineal: en Python necesitas importar librerías, crear arrays, ajustar un modelo e interpretar coeficientes al mismo tiempo.",
        "En Excel, solo escribes =A2*$H$2+$H$3 y ves el resultado en la celda.",
        "Cambia el valor de $H$2 y observa cómo se mueve la predicción fila por fila.",
        "Cuando ya entiendas eso, el equivalente en Python (w*x + b) tendrá sentido inmediato.",
      ],
      result: "Comprendes el modelo antes de conocer la sintaxis del código.",
    };
    c013.exercise = {
      title: "Tu ruta de aprendizaje",
      goal: "Planificar cómo pasarás de Excel a Python sin saturarte.",
      steps: [
        "Escribe en una celda qué tema de IA te resulta más intimidante ahora.",
        "Anota cómo lo resolverías primero en Excel (qué celdas usarías).",
        "Anota qué pregunta te gustaría hacerle a Python una vez entiendas el tema.",
        "Guarda la hoja como \"Mi ruta Excel a Python.xlsx\".",
        "Marca en una columna de verificación cuándo te sientes listo para pasar cada tema a Python.",
      ],
      deliverable: "Una hoja con tres columnas: tema, solución en Excel, pregunta para Python.",
    };
    c013.lab = {
      title: "Comparar Excel y código",
      excel: [
        "En A1:B5 pon pares de x e y.",
        "En C2 escribe =A2*2+1 y arrástralo.",
        "Observa cómo cambia C al mover A o al editar la fórmula.",
        "Ahora escribe el mismo cálculo en una sola fórmula gigante: =A2*2+1+A3*2+1... y observa lo difícil que es auditarla.",
      ],
      colab: [
        "import pandas as pd",
        "df = pd.DataFrame({'x':[1,2,3,4,5],'y':[3,5,7,9,11]})",
        "df['pred'] = df['x']*2 + 1",
        "print(df)",
      ],
    };
    c013.evaluation = {
      question: "¿Qué ventaja tiene entender primero la mecánica en Excel antes de escribir tu primera línea de Python?",
      options: [
        "Que no tendrás que aprender Python nunca.",
        "Que ya sabes qué hace el algoritmo antes de luchar con errores de sintaxis.",
        "Que Excel es más rápido que Python para cualquier tarea.",
        "Que no necesitas entender matemáticas en absoluto.",
      ],
      answer: 1,
      explanation: "Cuando llegues al código, ya sabes qué debe hacer cada librería; solo traduces lo que viste en celdas a instrucciones de máquina.",
    };
    c013.resources = {
      readings: [
        { title: "Por qué aprender sin código primero", url: "https://www.khanacademy.org/computing/computer-science/algorithms", note: "Conceptos de algoritmo sin sintaxis de código." },
        { title: "Guía visual Excel a Python", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Puente desde tablas de Excel a DataFrames." },
        { title: "Carga cognitiva y aprendizaje", url: "https://www.khanacademy.org/computing/computer-science/algorithms", note: "Por qué separar concepto y sintaxis ayuda." },
      ],
      videos: [
        { title: "Carga cognitiva y aprendizaje de programación", url: "https://www.youtube.com/results?search_query=carga+cognitiva+aprender+programar+excel+python", note: "Busca una explicación breve sobre separar concepto y sintaxis." },
        { title: "Excel vs Python para IA", url: "https://www.youtube.com/results?search_query=excel+vs+python+inteligencia+artificial+comparacion", note: "Busca una demostración visual breve." },
      ],
      tools: [
        { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar Python sin instalar nada." },
      ],
      sites: [
        { title: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Tu primer puente de Excel a tablas en Python." },
      ],
    };
  }

  window.LESSON_CONTENT_A = window.LESSON_CONTENT_A || {};
  window.LESSON_CONTENT_A["0.1.1"] = c011;
  window.LESSON_CONTENT_A["0.1.2"] = c012;
  window.LESSON_CONTENT_A["0.1.3"] = c013;

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-1.js cargado: lecciones 0.1.1, 0.1.2, 0.1.3 expandidas"); }
})();
