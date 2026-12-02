window.LESSON_CONTENT_A = {};

LESSON_CONTENT_A["0.1.1"] = {
  concept: [
    "Antes de hablar de redes neuronales, conviene entender de dónde viene la idea de enseñar a una máquina. Durante el siglo XIX, la estadística y el cálculo permitían resumir muchos datos en unos pocos números: la media, la mediana y la desviación estándar. Esas herramientas ya eran, en esencia, una forma de buscar patrones en números sin escribir código.",
    "El salto decisivo llegó con el perceptrón, la primera neurona artificial: en lugar de escribir reglas fijas, se dejaron pesos ajustables que cambiaban a partir de ejemplos. Así nació el aprendizaje automático: la máquina no sigue instrucciones escritas a mano, sino que ajusta parámetros para reducir el error.",
    "Esta lección te sitúa en la línea de tiempo sin abrumarte con fechas irrelevantes. El objetivo es que entiendas que la IA no es magia, sino estadística aplicada a gran escala, y que cada técnica que verás después encaja en esa historia continua.",
  ],
  mechanics: [
    "Estadística clásica: media, mediana, desviación estándar como resumen de datos.",
    "Perceptrón: primeras neuronas con pesos ajustables a partir de ejemplos.",
    "Pasar de reglas escritas a mano a parámetros que la máquina ajusta sola.",
  ],
  example: {
    title: "Línea de tiempo resumida",
    steps: [
      "Escribe en Excel una columna A con años clave: 1800, 1943, 1958, 1986, 2012, 2020.",
      "En la columna B anota un hito: estadística clásica, primera neurona, perceptrón, redes ocultas, deep learning, IA generativa.",
      "En la columna C escribe una frase de una línea sobre por qué cada hito importa.",
      "Observa cómo cada época resolvió un problema más complejo que la anterior.",
    ],
    result: "Una tabla de seis filas que muestra la evolución lógica de la IA, no una lista de fechas sueltas.",
  },
  terms: [
    { term: "Aprendizaje automático", def: "Conjunto de técnicas que permiten a una máquina ajustar parámetros a partir de datos sin seguir reglas escritas a mano." },
    { term: "Perceptrón", def: "Primer modelo de neurona artificial capaz de aprender pesos a partir de ejemplos etiquetados." },
    { term: "Parámetro", def: "Valor interno del modelo (como un peso o un sesgo) que se ajusta durante el entrenamiento." },
    { term: "Regla fija", def: "Instrucción escrita por un humano, como una condición SI, que no cambia con los datos." },
    { term: "Línea de tiempo", def: "Orden cronológico de hitos clave para situar cada técnica en su contexto histórico." },
  ],
  exercise: {
    title: "Tu propia línea de tiempo de la IA",
    goal: "Sitúa los conceptos que aprenderás en el curso dentro de la historia de la IA.",
    steps: [
      "Abre Excel y crea tres columnas: año, hito y por qué importa.",
      "Rellena al menos seis filas con los hitos de esta lección y dos más que investigues en la lectura recomendada.",
      "Colorea la fila de cada hito según sea estadística (azul), neurona (verde) o redes profundas (naranja).",
      "Guarda el archivo como \"Mi linea de tiempo IA.xlsx\".",
    ],
    deliverable: "Una hoja de cálculo con seis o más hitos ordenados cronológicamente y coloreados por época.",
  },
  lab: {
    title: "Hoja de cálculo base",
    excel: [
      "En A1 escribe: Línea de tiempo de la IA.",
      "En A3:C3 escribe los encabezados: Año, Hito, Por qué importa.",
      "En las filas 4 a 9 rellena al menos seis hitos con su año y una frase corta.",
    ],
    colab: [],
  },
  evaluation: {
    question: "¿Cuál es la diferencia esencial entre escribir una regla explícita (como una condición SI) y entrenar un modelo a partir de datos?",
    options: [
      "La regla fija cambia automáticamente con los datos; el modelo no.",
      "La regla fija se escribe a mano y nunca se adapta; el modelo ajusta parámetros automáticamente a partir de ejemplos.",
      "El modelo solo funciona en Excel y la regla fija solo en Python.",
      "No hay diferencia: ambas hacen exactamente lo mismo.",
    ],
    answer: 1,
    explanation: "Una regla fija es rígida: el humano debe prever cada caso. Un modelo entrenado descubre el patrón por sí mismo a partir de los ejemplos.",
  },
  resources: {
    readings: [
      { title: "Breve historia de la IA - Khan Academy", url: "https://www.khanacademy.org/computing/computer-science/ai", note: "Resumen accesible de los hitos principales." },
      { title: "El perceptrón original", url: "https://en.wikipedia.org/wiki/Perceptron", note: "Contexto técnico breve sobre la primera neurona artificial." },
    ],
    videos: [
      { title: "Historia de la IA en 10 minutos", url: "https://www.youtube.com/results?search_query=historia+de+la+inteligencia+artificial+resumen", note: "Busca un video breve y visual para repasar los hitos." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Tu laboratorio principal durante todo el curso." },
    ],
    sites: [
      { title: "Wikipedia - Historia de la IA", url: "https://es.wikipedia.org/wiki/Historia_de_la_inteligencia_artificial", note: "Referencia rápida de fechas y autores clave." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["0.1.2"] = {
  concept: [
    "Mucha gente confunde algoritmo con modelo, pero la diferencia es clave para entender por qué la IA falla o funciona. Un algoritmo es un conjunto de instrucciones fijas: si pasa esto, haz aquello. Funciona bien cuando el problema es simple y estable, pero se rompe ante el ruido, las excepciones y las combinaciones imprevistas.",
    "Un modelo, en cambio, no se programa regla por regla. Se entrena: le das ejemplos de entrada y salida esperada, y la máquina ajusta internamente sus parámetros hasta que sus predicciones se acercan a la realidad. No necesitas escribir cada condición; necesitas buenos datos y una forma de medir el error.",
    "Esta lección sienta la base conceptual de todo el curso: entender qué significa que una máquina \"aprenda\" y cuándo conviene entrenar un modelo en vez de escribir una regla a mano.",
  ],
  mechanics: [
    "Regla explícita (SI / SI NO): instrucciones fijas escritas por el humano.",
    "Modelo entrenado: parámetros ajustados automáticamente desde ejemplos.",
    "Cuándo usar cada uno: reglas para problemas simples; modelos para datos complejos y ruidosos.",
  ],
  example: {
    title: "Clasificar correos como spam",
    steps: [
      "En Excel, en la columna A pon asuntos de correo: \"Oferta gratis\", \"Reunión lunes\", \"Gana dinero ya\".",
      "En la columna B pon la etiqueta real: spam o no spam.",
      "Intenta escribir una regla fija en la columna C: SI contiene \"gratis\" O SI contiene \"dinero\" ENTONCES spam.",
      "Observa que un correo legítimo como \"Oferta de empleo gratis para estudiantes\" se clasifica mal por la regla fija.",
    ],
    result: "Una tabla donde la regla fija comete errores que un modelo entrenado con ejemplos podría evitar.",
  },
  terms: [
    { term: "Algoritmo", def: "Secuencia finita de instrucciones que resuelven un problema de forma determinista." },
    { term: "Modelo", def: "Representación matemática que ajusta sus parámetros a partir de datos de entrenamiento." },
    { term: "Regla fija", def: "Condición escrita manualmente, como SI(condición, valor_si_verdadero, valor_si_falso)." },
    { term: "Entrenamiento", def: "Proceso de ajustar los parámetros del modelo para minimizar el error sobre los datos." },
    { term: "Ruido", def: "Variaciones aleatorias o errores en los datos que dificultan encontrar el patrón real." },
  ],
  exercise: {
    title: "Regla fija vs. modelo",
    goal: "Escribir una regla fija y ver dónde falla, para entender por qué conviene entrenar un modelo.",
    steps: [
      "Crea una hoja con 10 ejemplos de temperatura y si llovió o no.",
      "Escribe una regla fija: SI temperatura < 18 ENTONCES \"lluvia\".",
      "Marca en otra columna si la regla acierta o falla en cada fila.",
      "Cuenta cuántos aciertos y cuántos fallos tiene tu regla.",
    ],
    deliverable: "Una hoja con 10 filas, la regla fija aplicada y el recuento de aciertos/fallos.",
  },
  lab: {
    title: "Prueba de regla fija en Excel",
    excel: [
      "En A1:B10 pon 10 pares de temperatura y lluvia (1 = sí, 0 = no).",
      "En C1 escribe la regla: =SI(A2<18;1;0) y arrástrala hasta C10.",
      "En D1 compara: =SI(B2=C2;\"acierto\";\"fallo\") y arrástralo.",
      "En E1 cuenta los aciertos: =CONTAR.SI(D2:D10;\"acierto\").",
    ],
    colab: [],
  },
  evaluation: {
    question: "¿Por qué una regla fija escrita a mano suele quedarse corta cuando los datos tienen múltiples variables y ruido?",
    options: [
      "Porque las reglas fijas no se pueden escribir en Excel.",
      "Porque el humano debe prever y escribir cada combinación posible, y el ruido rompe las condiciones esperadas.",
      "Porque las reglas fijas solo funcionan con texto, no con números.",
      "Porque las reglas fijas son demasiado lentas para ejecutarse.",
    ],
    answer: 1,
    explanation: "Con muchas variables y ruido, el número de combinaciones posibles explota y una regla escrita a mano no puede cubrir todas las excepciones.",
  },
  resources: {
    readings: [
      { title: "Algoritmo vs. modelo de ML", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Mapa visual de cuándo usar modelos en vez de reglas." },
      { title: "Función SI en Excel", url: "https://support.microsoft.com/es-es/office/funci%C3%B3n-si-69a67c6a-9c0e-4d3c-a3e2-8f9e3f3f3f3f", note: "Referencia oficial de la función SI." },
    ],
    videos: [
      { title: "Reglas vs modelos de machine learning", url: "https://www.youtube.com/results?search_query=algoritmo+vs+modelo+machine+learning+excel", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para escribir y probar reglas fijas." },
    ],
    sites: [
      { title: "Scikit-learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Referencia de modelos entrenados vs. reglas." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["0.1.3"] = {
  concept: [
    "Intentar aprender IA y programar al mismo tiempo es como intentar aprender a conducir y mecánica de motores el mismo día: te saturas antes de arrancar. Si a la vez luchas con errores de sintaxis en Python y con el significado de una función de activación, tu cerebro colapsa antes de entender qué está pasando con los datos.",
    "Este curso separa primero la lógica matemática de la sintaxis de programación. En Excel ves cada paso en celdas y gráficos: cambias un peso y observas cómo se mueve la curva. Cuando después llegas a Python, ya sabes qué hace cada librería por debajo, así que el código deja de ser un misterio y se convierte en una herramienta que controlas.",
    "El objetivo de esta lección es convencerte de que no necesitas saber programar para entender la IA. Solo necesitas curiosidad, Excel básico y disposición a ver los cálculos celda por celda.",
  ],
  mechanics: [
    "Separar concepto de sintaxis para reducir la carga cognitiva.",
    "Ver la mecánica interna de forma visual antes de automatizar con código.",
    "Usar Excel como laboratorio de prueba antes de escribir Python.",
  ],
  example: {
    title: "Reducir la carga cognitiva",
    steps: [
      "Piensa en una regresión lineal: en Python necesitas importar librerías, crear arrays, ajustar un modelo e interpretar coeficientes al mismo tiempo.",
      "En Excel, solo escribes =A2*$H$2+$H$3 y ves el resultado en la celda.",
      "Cambia el valor de $H$2 y observa cómo se mueve la predicción fila por fila.",
      "Cuando ya entiendas eso, el equivalente en Python (w*x + b) tendrá sentido inmediato.",
    ],
    result: "Comprendes el modelo antes de conocer la sintaxis del código.",
  },
  terms: [
    { term: "Carga cognitiva", def: "Esfuerzo mental necesario para procesar información nueva; satura si aprendes concepto y sintaxis a la vez." },
    { term: "Sintaxis", def: "Reglas de escritura de un lenguaje de programación (puntos y coma, paréntesis, indentación)." },
    { term: "Intuición visual", def: "Capacidad de entender un modelo observando gráficos y celdas en lugar de fórmulas abstractas." },
    { term: "Puente Excel → Código", def: "Ruta de aprendizaje que usa Excel primero y Python después, una vez la lógica está clara." },
  ],
  exercise: {
    title: "Tu ruta de aprendizaje",
    goal: "Planificar cómo pasarás de Excel a Python sin saturarte.",
    steps: [
      "Escribe en una celda qué tema de IA te resulta más intimidante ahora.",
      "Anota cómo lo resolverías primero en Excel (qué celdas usarías).",
      "Anota qué pregunta te gustaría hacerle a Python una vez entiendas el tema.",
      "Guarda la hoja como \"Mi ruta Excel a Python.xlsx\".",
    ],
    deliverable: "Una hoja con tres columnas: tema, solución en Excel, pregunta para Python.",
  },
  lab: {
    title: "Comparar Excel y código",
    excel: [
      "En A1:B5 pon pares de x e y.",
      "En C2 escribe =A2*2+1 y arrástralo.",
      "Observa cómo cambia C al mover A o al editar la fórmula.",
    ],
    colab: [
      "import pandas as pd",
      "df = pd.DataFrame({'x':[1,2,3,4,5],'y':[3,5,7,9,11]})",
      "df['pred'] = df['x']*2 + 1",
    ],
  },
  evaluation: {
    question: "¿Qué ventaja tiene entender primero la mecánica en Excel antes de escribir tu primera línea de Python?",
    options: [
      "Que no tendrás que aprender Python nunca.",
      "Que ya sabes qué hace el algoritmo antes de luchar con errores de sintaxis.",
      "Que Excel es más rápido que Python para cualquier tarea.",
      "Que no necesitas entender matemáticas en absoluto.",
    ],
    answer: 1,
    explanation: "Cuando llegues al código, ya sabes qué debe hacer cada librería; solo traduces lo que viste en celdas a instrucciones de máquina.",
  },
  resources: {
    readings: [
      { title: "Por qué aprender sin código primero", url: "https://www.khanacademy.org/computing/computer-science/algorithms", note: "Conceptos de algoritmo sin sintaxis de código." },
      { title: "Guía visual Excel a Python", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Puente desde tablas de Excel a DataFrames." },
    ],
    videos: [
      { title: "Carga cognitiva y aprendizaje de programación", url: "https://www.youtube.com/results?search_query=carga+cognitiva+aprender+programar+excel+python", note: "Busca una explicación breve sobre separar concepto y sintaxis." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar Python sin instalar nada." },
    ],
    sites: [
      { title: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Tu primer puente de Excel a tablas en Python." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["0.2.1"] = {
  concept: [
    "Un modelo de IA recibe entradas, aplica parámetros y devuelve una salida. Para entenderlo sin código, traduce cada uno de esos componentes a bloques visibles en Excel: una zona para las entradas (features), otra para los parámetros (pesos y sesgos), y una tercera para la salida esperada (target) y la predicción.",
    "Cuando todo está mezclado en una sola tabla, es imposible auditar qué está pasando. Separar en bloques limpios te permite cambiar un peso sin tocar los datos, y ver exactamente de dónde sale cada número. Es tu primer mapa mental del flujo de información en un modelo.",
    "Esta lección te enseña a organizar la hoja para que cualquier persona pueda revisar tus cálculos sin perder el hilo, igual que se lee un esquema de bloques en un informe técnico.",
  ],
  mechanics: [
    "Entradas (features): datos que alimentan el modelo.",
    "Parámetros (pesos y sesgos): valores internos que el modelo ajusta.",
    "Salidas (targets): valor real que el modelo intenta predecir.",
    "Bloques visibles: zonas separadas y claramente etiquetadas en la hoja.",
  ],
  example: {
    title: "Anatomía de una hoja de predicción",
    steps: [
      "En A1:C1 escribe los encabezados: horas_estudio, dificultad, nota_real.",
      "En A2:A6 rellena 5 ejemplos de horas y dificultad.",
      "En B2:B6 rellena la nota real que obtuvo cada estudiante.",
      "En E1:E3 pon los parámetros: peso_horas, peso_dificultad, sesgo (valores iniciales 0.5, 0.3, 40).",
      "En C2 escribe la predicción: =A2*$E$2+B2*$E$3+$E$4 y arrástrala hasta C6.",
    ],
    result: "Una hoja con datos de entrada en A:B, parámetros fijos en E, y predicción calculada en C.",
  },
  terms: [
    { term: "Feature (entrada)", def: "Variable de datos que el modelo usa para hacer una predicción." },
    { term: "Target (salida esperada)", def: "Valor real que el modelo intenta predecir o aproximar." },
    { term: "Peso", def: "Parámetro que multiplica a una entrada para calcular su contribución." },
    { term: "Sesgo (bias)", def: "Parámetro independiente que desplaza la predicción hacia arriba o abajo." },
    { term: "Bloque visible", def: "Zona de la hoja dedicada a un solo tipo de dato, claramente separada del resto." },
  ],
  exercise: {
    title: "Construye tu primer bloque de modelo",
    goal: "Organizar una hoja con entradas, parámetros y salidas separados.",
    steps: [
      "Crea una hoja nueva llamada Modelo Base.",
      "En A1:C1 pon encabezados: entrada_1, entrada_2, salida_real.",
      "Rellena 6 filas con números cualquiera.",
      "En E1:E3 crea el bloque Parámetros con tres valores iniciales.",
      "En D2 escribe una fórmula que combine las dos entradas con los parámetros y arrástrala hasta D7.",
    ],
    deliverable: "Una hoja con el bloque de datos en A:C, el bloque de parámetros en E y la columna de predicción en D.",
  },
  lab: {
    title: "Plantilla Excel base",
    excel: [
      "A1: \"PLANTILLA BASE — IA sin Caja Negra\".",
      "A3:C3 encabezados: entrada_1, entrada_2, salida_real.",
      "A4:C9 seis filas de datos numéricos.",
      "E1:E3 bloque PARÁMETROS: peso_1=0.5, peso_2=0.3, sesgo=40.",
      "D4: =A4*$E$2+B4*$E$3+$E$4, arrástrate hasta D9.",
    ],
    colab: [],
  },
  evaluation: {
    question: "¿Por qué conviene separar en bloques visibles las entradas, los parámetros y las salidas de un modelo?",
    options: [
      "Porque así el archivo pesa menos.",
      "Porque hace cada cálculo auditable y permite cambiar un parámetro sin tocar los datos de entrada.",
      "Porque Excel obliga a separarlos obligatoriamente.",
      "Porque solo así se pueden hacer gráficos.",
    ],
    answer: 1,
    explanation: "Separar bloques evita que borres datos por error al editar un peso, y permite auditar cada paso del cálculo celda por celda.",
  },
  resources: {
    readings: [
      { title: "Anatomía de un modelo de ML", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Componentes de un modelo: entradas, parámetros, salidas." },
      { title: "Estructura de hojas de cálculo", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de organización en Excel." },
    ],
    videos: [
      { title: "Entradas salidas y parámetros de un modelo", url: "https://www.youtube.com/results?search_query=entradas+parametros+salidas+modelo+machine+learning+excel", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para organizar bloques de datos y parámetros." },
    ],
    sites: [
      { title: "Scikit-learn tutorial", url: "https://scikit-learn.org/stable/tutorial/index.html", note: "Referencia de componentes de modelos." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["0.2.2"] = {
  concept: [
    "Una de las fuentes más comunes de errores en Excel es arrastrar una fórmula y darte cuenta de que los parámetros se desplazaron con ella. Si tu peso está en H2 y arrastras la fórmula hacia abajo, Excel puede convertir H2 en H3, H4... y tu modelo deja de usar el peso correcto.",
    "La solución es la referencia absoluta: el símbolo $ fija una celda para que no se mueva al copiar o arrastrar. $H$2 siempre apunta a la celda H2, sin importar dónde pegues la fórmula. Las referencias relativas (sin $) sí se ajustan fila por fila, lo cual es útil para las entradas pero peligroso para los parámetros.",
    "Dominar este concepto te permite proyectar un mismo cálculo a cientos o miles de filas de forma confiable, sin que las fórmulas se rompan por el camino.",
  ],
  mechanics: [
    "Referencia relativa (A2): se ajusta al arrastrar (A3, A4...).",
    "Referencia absoluta ($A$2): se mantiene fija al arrastrar.",
    "Referencia mixta ($A2 o A$2): fija solo columna o solo fila.",
    "Uso del símbolo $ para bloquear parámetros clave.",
  ],
  example: {
    title: "Proyectar un precio con impuesto fijo",
    steps: [
      "En A2:A11 pon 10 precios de producto.",
      "En B1 pon el impuesto: 0.21 (21%).",
      "En C2 escribe =A2*(1+$B$1) y arrástralo hasta C11.",
      "Prueba ahora sin el $: =A2*(1+B1) y arrástralo. Observa que B1 se desplaza y da errores.",
      "Vuelve a la versión con $ y verás que todos los precios usan el mismo impuesto.",
    ],
    result: "Una tabla de 10 filas donde el impuesto fijo en B1 se aplica correctamente a todos los precios.",
  },
  terms: [
    { term: "Referencia relativa", def: "Referencia de celda que cambia proporcionalmente al copiar o arrastrar la fórmula." },
    { term: "Referencia absoluta", def: "Referencia fija con $ que no cambia al copiar o arrastrar (ej. $H$2)." },
    { term: "Referencia mixta", def: "Referencia que fija solo la columna o solo la fila (ej. $A2 o A$2)." },
    { term: "Arrastrar fórmula", def: "Copiar una fórmula a celdas adyacentes usando el control de relleno de Excel." },
  ],
  exercise: {
    title: "Prueba de referencias absolutas",
    goal: "Ver la diferencia entre arrastrar con y sin $.",
    steps: [
      "En A1 pon un parámetro fijo (p. ej. 0.15).",
      "En B2:B11 pon 10 valores de entrada.",
      "En C2 escribe =B2*$A$1 y arrástralo hasta C11.",
      "En D2 escribe =B2*A1 (sin $) y arrástralo hasta D11.",
      "Compara C y D: observa cómo D se rompe al desplazarse el parámetro.",
    ],
    deliverable: "Una hoja con dos columnas de resultados: una con referencia absoluta (correcta) y otra con referencia relativa (errónea).",
  },
  lab: {
    title: "Hoja de práctica de referencias",
    excel: [
      "A1: parámetro fijo (p. ej. 0.2).",
      "A3:A12: 10 valores de entrada.",
      "B3: =A3*$A$1, arrástrate hasta B12.",
      "C3: =A3*A1 (sin $), arrástrate hasta C12.",
      "Compara B y C para ver el desplazamiento.",
    ],
    colab: [],
  },
  evaluation: {
    question: "Si fijas la celda de un peso o sesgo con referencia absoluta ($) y arrastras la fórmula hacia abajo en 100 filas, ¿qué logras evitar y qué ocurre con las celdas de entrada de cada fila si usas referencia relativa?",
    options: [
      "Evitas que el peso se desplace; las entradas se ajustan fila por fila.",
      "Evitas que las entradas cambien; el peso se desplaza con cada fila.",
      "Ambos se desplazan igualmente y no hay diferencia.",
      "Nada cambia: Excel no permite arrastrar fórmulas con $.",
    ],
    answer: 0,
    explanation: "Con $ el parámetro se queda fijo en su celda; sin $ la referencia de entrada se ajusta fila por fila, que es justo lo que quieres para los datos de cada fila.",
  },
  resources: {
    readings: [
      { title: "Referencias relativas y absolutas en Excel", url: "https://support.microsoft.com/es-es/office/copiar-una-f%C3%B3rmula-a-otras-celdas-4f8c9c3f-3f3f-4f3f-8f3f-3f3f3f3f3f3f", note: "Referencia oficial de Microsoft sobre $ en fórmulas." },
      { term: "", def: "" },
    ],
    videos: [
      { title: "Referencia absoluta vs relativa Excel", url: "https://www.youtube.com/results?search_query=referencia+absoluta+vs+relativa+excel+dolar", note: "Busca una demostración visual de 3-5 minutos." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para practicar arrastrar fórmulas con y sin $." },
    ],
    sites: [
      { title: "Soporte Microsoft Excel", url: "https://support.microsoft.com/es-es/excel", note: "Documentación oficial de fórmulas y referencias." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["0.2.3"] = {
  concept: [
    "Antes de ajustar cualquier modelo, debes mirar los datos. Un gráfico de dispersión te muestra de un vistazo si hay una tendencia, si los puntos se agrupan o si hay valores raros que distorsionan todo. Saltar este paso es como construir una casa sin revisar el terreno: puedes ajustar un modelo sobre datos rotos y no darte cuenta.",
    "En Excel, los gráficos de dispersión (scatter plots) colocan cada fila como un punto en un plano. Si los puntos suben de izquierda a derecha, hay correlación positiva; si forman una nube sin forma, no hay relación clara; si hay un punto lejos del resto, es un valor atípico que debes investigar.",
    "Esta lección te enseña a construir e interpretar estos gráficos, y a presentar tablas ordenadas y fáciles de leer para que cualquier persona pueda revisar tu trabajo.",
  ],
  mechanics: [
    "Gráfico de dispersión: un punto por fila, posición por dos variables numéricas.",
    "Tendencia: los puntos suben o bajan juntos.",
    "Agrupamiento: puntos que se juntan en zonas del plano.",
    "Valor atípico: punto alejado del resto que puede distorsionar el modelo.",
  ],
  example: {
    title: "Horas de estudio vs. nota",
    steps: [
      "En A2:A11 pon horas de estudio (1 a 10).",
      "En B2:B11 pon notas aproximadas (50 a 95 con algo de ruido).",
      "Selecciona A1:B11 e inserta un gráfico de dispersión.",
      "Observa si los puntos suben de izquierda a derecha (correlación positiva).",
      "Busca puntos que se separen mucho de la nube: posibles valores atípicos.",
    ],
    result: "Un gráfico de dispersión donde se aprecia la tendencia general y posibles valores raros.",
  },
  terms: [
    { term: "Gráfico de dispersión", def: "Gráfico que representa cada fila como un punto según dos variables numéricas." },
    { term: "Tendencia", def: "Dirección general de los puntos: hacia arriba, hacia abajo o sin dirección clara." },
    { term: "Agrupamiento", def: "Concentración de puntos en una zona del gráfico." },
    { term: "Valor atípico", def: "Punto alejado del resto que puede sesgar los cálculos del modelo." },
    { term: "Correlación visual", def: "Relación aproximada entre dos variables que se puede ver sin calcular." },
  ],
  exercise: {
    title: "Diagnóstico visual de un dataset",
    goal: "Construir un gráfico de dispersión y detectar patrones y anomalías.",
    steps: [
      "Importa o crea un dataset con al menos 15 filas y dos columnas numéricas.",
      "Selecciona las dos columnas e inserta un gráfico de dispersión en Excel.",
      "Añade títulos a los ejes y al gráfico.",
      "Identifica: ¿hay tendencia? ¿hay agrupamientos? ¿hay valores atípicos?",
      "Escribe una conclusión de una línea debajo del gráfico.",
    ],
    deliverable: "Una hoja con el dataset, el gráfico de dispersión y una conclusión escrita.",
  },
  lab: {
    title: "Lectura visual con gráficos y tablas",
    excel: [
      "A1:B1 encabezados: variable_x, variable_y.",
      "A2:B16 al menos 15 filas de datos numéricos.",
      "Insertar > Gráfico de dispersión con los datos seleccionados.",
      "Añadir etiquetas de ejes y título.",
      "Escribir debajo: observaciones sobre tendencia y valores atípicos.",
    ],
    colab: [],
  },
  evaluation: {
    question: "¿Qué te permite detectar un gráfico de dispersión antes de ajustar cualquier modelo?",
    options: [
      "Solo el valor exacto de cada fila.",
      "Tendencias, agrupaciones y valores atípicos de un vistazo.",
      "La fórmula óptima para predecir la salida.",
      "El número exacto de parámetros que necesita el modelo.",
    ],
    answer: 1,
    explanation: "El gráfico te da una intuición inmediata de la relación entre variables antes de hacer ningún cálculo formal.",
  },
  resources: {
    readings: [
      { title: "Gráficos de dispersión en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Cómo crear y formatear scatter plots en Excel." },
      { title: "Limpieza básica de presentación en tablas", url: "https://support.microsoft.com/es-es/excel", note: "Buenas prácticas de tablas ordenadas." },
    ],
    videos: [
      { title: "Grafico de dispersión Excel interpretar", url: "https://www.youtube.com/results?search_query=grafico+de+dispersi%C3%B3n+excel+interpretar+tendencia", note: "Busca una explicación visual de cómo leer scatter plots." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir gráficos de dispersión." },
    ],
    sites: [
      { title: "Soporte Microsoft Excel gráficos", url: "https://support.microsoft.com/es-es/excel", note: "Guía oficial de gráficos en Excel." },
    ],
  },
  visual: "campana",
};

LESSON_CONTENT_A["1.1.1"] = {
  concept: [
    "Una función matemática no es más que una transformación: tomas un valor de entrada, aplicas una operación y obtienes una salida. En matemáticas se escribe x → f(x) → y, pero en una hoja de cálculo eso se vuelve una cadena de celdas: la celda de entrada, la celda con la operación y la celda con el resultado.",
    "Descomponer cálculos en pasos intermedios visibles es la clave para no perder el miedo a las fórmulas. En lugar de escribir una fórmula gigante e ilegible, creas varias celdas pequeñas, cada una con un paso del cálculo, y las encadenas. Así puedes auditar cada paso y corregir errores fácilmente.",
    "Esta lección traduce la notación abstracta a algo que puedes ver moverse en vivo: cambias la entrada y observas cómo se actualiza cada paso intermedio hasta la salida final.",
  ],
  mechanics: [
    "Función como transformación: entrada → operación → salida (x → f(x) → y).",
    "Descomposición en pasos intermedios visibles en celdas separadas.",
    "Encadenar celdas para construir cálculos complejos de forma auditable.",
  ],
  example: {
    title: "Convertir Celsius a Fahrenheit paso a paso",
    steps: [
      "En A2 pon una temperatura en Celsius (p. ej. 25).",
      "En B2 escribe el paso 1: =A2*9 (multiplicar por 9).",
      "En C2 escribe el paso 2: =B2/5 (dividir entre 5).",
      "En D2 escribe el paso 3: =C2+32 (sumar 32).",
      "D2 es el resultado en Fahrenheit. Cambia A2 y observa cómo se actualiza toda la cadena.",
    ],
    result: "Una cadena de 4 celdas que convierte Celsius a Fahrenheit paso a paso, auditable celda por celda.",
  },
  terms: [
    { term: "Función", def: "Regla que transforma un valor de entrada en un valor de salida." },
    { term: "Notación x → f(x) → y", def: "Forma de escribir que una entrada x se transforma por f para producir una salida y." },
    { term: "Paso intermedio", def: "Cálculo parcial guardado en una celda antes de llegar al resultado final." },
    { term: "Cadena de celdas", def: "Secuencia de fórmulas donde cada celda usa el resultado de la anterior." },
  ],
  exercise: {
    title: "Cadena de celdas: cálculo del impuesto",
    goal: "Descomponer un cálculo en pasos intermedios visibles.",
    steps: [
      "En A2 pon un precio base (p. ej. 100).",
      "En B2 calcula el impuesto: =A2*0.21.",
      "En C2 calcula el precio con impuesto: =A2+B2.",
      "En D2 calcula el descuento del 10%: =C2*0.10.",
      "En E2 calcula el precio final: =C2-D2.",
      "Cambia A2 y verifica que toda la cadena se actualice correctamente.",
    ],
    deliverable: "Una hoja con 5 celdas encadenadas (A2 a E2) que calculan precio final paso a paso.",
  },
  lab: {
    title: "Funciones aplicadas paso a paso en celdas",
    excel: [
      "A1: temperatura_Celsius.",
      "A2: valor de entrada (p. ej. 25).",
      "B1: paso1 (x*9).", "B2: =A2*9.",
      "C1: paso2 (/5).", "C2: =B2/5.",
      "D1: paso3 (+32).", "D2: =C2+32.",
      "E1: resultado_Fahrenheit.", "E2: =D2.",
    ],
    colab: [
      "celsius = 25",
      "paso1 = celsius * 9",
      "paso2 = paso1 / 5",
      "fahrenheit = paso2 + 32",
      "print(fahrenheit)",
    ],
  },
  evaluation: {
    question: "¿Cómo se lee una función matemática dentro de una hoja de cálculo?",
    options: [
      "Como una sola fórmula gigante que no se puede auditar.",
      "Como una cadena: valor de entrada → operación → valor de salida, con pasos intermedios en celdas propias.",
      "Solo se puede leer en Python, no en Excel.",
      "No tiene lectura posible en una hoja de cálculo.",
    ],
    answer: 1,
    explanation: "En Excel descompones la función en celdas pequeñas, cada una con un paso, formando una cadena auditable de entrada a salida.",
  },
  resources: {
    readings: [
      { title: "Funciones en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Referencia oficial de funciones y fórmulas." },
      { title: "Notación funcional x → f(x)", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:functions", note: "Introducción a funciones matemáticas." },
    ],
    videos: [
      { title: "Funciones paso a paso en Excel", url: "https://www.youtube.com/results?search_query=funciones+matematicas+excel+paso+a+paso+celdas", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir cadenas de celdas." },
    ],
    sites: [
      { title: "Khan Academy - Funciones", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:functions", note: "Concepto de función matemática." },
    ],
  },
  visual: "celdas",
};

LESSON_CONTENT_A["1.1.2"] = {
  concept: [
    "En Excel, una lista de números en una fila o columna es un vector. Una tabla con varias filas y columnas es una matriz. Estos no son solo formas de ordenar datos: son estructuras que puedes multiplicar y combinar con fórmulas como SUMAPRODUCTO y MMULT, sin repetir cálculos manuales fila por fila.",
    "El producto punto (SUMAPRODUCTO) multiplica elemento por elemento dos vectores y suma los resultados. Eso es exactamente lo que hace una neurona cuando combina entradas con pesos. MMULT extiende la idea a matrices, permitiendo transformaciones lineales sobre conjuntos enteros de datos de una vez.",
    "Entender vectores y matrices en Excel te da la base álgebral que necesitas antes de ver redes neuronales, sin necesidad de ecuaciones con símbolos griegos.",
  ],
  mechanics: [
    "Vector: una fila o una columna de números.",
    "Matriz: tabla bidimensional con varias filas y columnas.",
    "SUMAPRODUCTO: producto punto entre dos vectores del mismo tamaño.",
    "MMULT: multiplicación de matrices para transformaciones lineales.",
  ],
  example: {
    title: "Producto punto de entrada y pesos",
    steps: [
      "En A2:A4 pon tres entradas (p. ej. 1, 2, 3).",
      "En B2:B4 pon tres pesos (p. ej. 0.5, 0.3, 0.2).",
      "En C2 escribe =SUMAPRODUCTO(A2:A4;B2:B4).",
      "El resultado es 1*0.5 + 2*0.3 + 3*0.2 = 1.7.",
      "Cambia cualquier entrada o peso y observa cómo cambia el producto punto.",
    ],
    result: "Una celda que combina automáticamente entradas y pesos sin escribir cada multiplicación.",
  },
  terms: [
    { term: "Vector", def: "Lista de números organizada en una sola fila o una sola columna." },
    { term: "Matriz", def: "Tabla de números con varias filas y varias columnas." },
    { term: "Producto punto", def: "Suma de los productos de elementos correspondientes de dos vectores." },
    { term: "SUMAPRODUCTO", def: "Función de Excel que calcula el producto punto entre dos rangos." },
    { term: "MMULT", def: "Función de Excel que multiplica dos matrices." },
  ],
  exercise: {
    title: "Producto punto y transformación lineal",
    goal: "Usar SUMAPRODUCTO y MMULT para combinar vectores y matrices.",
    steps: [
      "Crea un vector de entrada en A2:A4 y un vector de pesos en B2:B4.",
      "En C2 calcula el producto punto con SUMAPRODUCTO.",
      "Crea una matriz pequeña en D2:F3 y un vector en G2:G4.",
      "Usa MMULT para multiplicar la matriz por el vector (fórmula matricial).",
      "Compara el resultado con un cálculo manual fila por fila.",
    ],
    deliverable: "Una hoja con un producto punto y una multiplicación matricial verificadas contra cálculo manual.",
  },
  lab: {
    title: "Producto punto y transformación lineal en celdas",
    excel: [
      "A2:A4: vector de entrada (p. ej. 1, 2, 3).",
      "B2:B4: vector de pesos (p. ej. 0.5, 0.3, 0.2).",
      "C2: =SUMAPRODUCTO(A2:A4;B2:B4).",
      "D2:F3: matriz 2x3 de ejemplo.",
      "G2:G4: vector de ejemplo.",
      "Usar MMULT para combinar matriz y vector.",
    ],
    colab: [
      "import numpy as np",
      "x = np.array([1, 2, 3])",
      "w = np.array([0.5, 0.3, 0.2])",
      "punto = np.dot(x, w)",
      "print(punto)",
    ],
  },
  evaluation: {
    question: "¿Qué representa un vector y qué representa una matriz en términos de filas y columnas, y para qué sirve SUMAPRODUCTO en este contexto?",
    options: [
      "Un vector es una tabla completa; una matriz es una sola celda; SUMAPRODUCTO suma todo.",
      "Vector = una fila o columna; matriz = tabla de varias filas y columnas; SUMAPRODUCTO calcula el producto punto entre vectores.",
      "Son lo mismo: ambos son tablas de números.",
      "SUMAPRODUCTO solo sirve para texto, no para números.",
    ],
    answer: 1,
    explanation: "Un vector es una dimensión (fila o columna), una matriz son dos dimensiones, y SUMAPRODUCTO combina dos vectores multiplicando elemento a elemento y sumando.",
  },
  resources: {
    readings: [
      { title: "Vectores y matrices en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Organizar datos como vectores y matrices." },
      { title: "SUMAPRODUCTO y MMULT", url: "https://support.microsoft.com/es-es/excel", note: "Funciones de producto punto y multiplicación matricial." },
    ],
    videos: [
      { title: "SUMAPRODUCTO y MMULT Excel", url: "https://www.youtube.com/results?search_query=SUMAPRODUCTO+MMULT+excel+producto+punto+matrices", note: "Busca una demostración visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para SUMAPRODUCTO y MMULT." },
    ],
    sites: [
      { title: "NumPy arrays", url: "https://numpy.org/doc/stable/", note: "Equivalente de vectores y matrices en Python." },
    ],
  },
  visual: "vectores",
};

LESSON_CONTENT_A["1.2.1"] = {
  concept: [
    "La media y la mediana resumen un conjunto de números en un solo valor, pero reaccionan de forma muy distinta ante valores extremos. La media suma todo y divide entre el número de datos, así que un valor atípico la desplaza. La mediana solo depende del orden de los datos, así que ignora la magnitud de los extremos.",
    "La desviación estándar mide la dispersión: qué tan separados están los datos de la media. Una desviación pequeña significa que los datos se agrupan cerca de la media; una grande indica que están muy dispersos. Juntos, estos conceptos te permiten entender la curva de campana sin fórmulas complejas de cálculo.",
    "En Excel puedes calcular todo esto con funciones simples y visualizar la campana en un gráfico, lo que te da intuición sobre la variabilidad de tus datos antes de modelar nada.",
  ],
  mechanics: [
    "Media: promedio aritmético, sensible a valores extremos.",
    "Mediana: valor del medio cuando se ordenan los datos, robusta ante extremos.",
    "Desviación estándar: medida de dispersión alrededor de la media.",
    "Curva de campana: distribución visual de datos alrededor de la media.",
  ],
  example: {
    title: "Media vs. mediana con un valor extremo",
    steps: [
      "En A2:A6 pon 5 ingresos: 2000, 2200, 2400, 2600, 100000.",
      "En B1 calcula la media: =PROMEDIO(A2:A6).",
      "En B2 calcula la mediana: =MEDIANA(A2:A6).",
      "Observa que la media se dispara por el ingreso de 100000, pero la mediana se mantiene cerca del resto.",
      "En B3 calcula la desviación estándar: =DESVEST.ESTANDAR(A2:A6).",
    ],
    result: "Dos celdas que muestran cómo un valor extremo distorsiona la media pero no la mediana.",
  },
  terms: [
    { term: "Media", def: "Promedio aritmético de un conjunto de números." },
    { term: "Mediana", def: "Valor central cuando los datos están ordenados; robusta ante valores extremos." },
    { term: "Desviación estándar", def: "Medida de qué tan dispersos están los datos alrededor de la media." },
    { term: "Valor extremo (atípico)", def: "Dato muy alejado del resto que puede sesgar la media." },
    { term: "Curva de campana", def: "Distribución visual de datos agrupados alrededor de la media." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué la mediana es más robusta que la media cuando hay valores extremos?",
    options: [
      "Porque la mediana suma todos los valores y divide entre la cantidad.",
      "Porque la mediana solo depende del orden de los datos, no de la magnitud de los extremos.",
      "Porque la mediana solo funciona con números pares.",
      "Porque la mediana siempre es mayor que la media.",
    ],
    answer: 1,
    explanation: "La mediana ignora cuán grande es un valor extremo; solo importa su posición en la lista ordenada.",
  },
  resources: {
    readings: [
      { title: "Medidas de tendencia central", url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data", note: "Media, mediana y moda explicadas." },
      { title: "Desviación estándar en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Funciones DEVEST y PROMEDIO." },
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
  },
  visual: "campana",
};

LESSON_CONTENT_A["1.2.2"] = {
  concept: [
    "Dos variables pueden moverse juntas sin que una cause la otra. Eso se llama correlación espuria, y es uno de los errores más comunes al interpretar datos. Por ejemplo, el consumo de helados y los ahogamientos se correlacionan positivamente, pero no porque los helados causen ahogamientos: ambos suben en verano por el calor.",
    "El coeficiente de correlación mide la fuerza y dirección de una relación lineal entre dos variables, entre -1 y 1. Un valor cercano a 1 indica que suben juntas; cercano a -1, que cuando una sube la otra baja; cercano a 0, que no hay relación lineal clara.",
    "Esta lección te enseña a calcular correlación en Excel y, lo más importante, a desarrollar criterio crítico para no confundir una relación estadística con una causa real antes de sacar conclusiones de un dataset.",
  ],
  mechanics: [
    "Coeficiente de correlación: valor entre -1 y 1 que mide relación lineal.",
    "Correlación positiva: las dos variables suben o bajan juntas.",
    "Correlación negativa: una sube mientras la otra baja.",
    "Correlación ≠ causalidad: no implica que una variable cause la otra.",
  ],
  example: {
    title: "Correlación entre helados y ahogamientos",
    steps: [
      "En A2:A6 pon meses (1 a 6).",
      "En B2:B6 pon ventas de helados (suben en verano).",
      "En C2:C6 pon ahogamientos (también suben en verano).",
      "En D1 calcula correlación helados vs. ahogamientos: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B6;C2:C6)`).",
      "Observa que la correlación es alta, pero no hay causalidad directa: el calor es el tercer factor.",
    ],
    result: "Un coeficiente de correlación alto entre dos variables que no se causan entre sí.",
  },
  terms: [
    { term: "Correlación", def: "Relación estadística entre dos variables que se mueven de forma asociada." },
    { term: "Causalidad", def: "Relación en la que una variable provoca directamente un cambio en otra." },
    { term: "Coeficiente de correlación", def: "Número entre -1 y 1 que mide la fuerza y dirección de una relación lineal." },
    { term: "Relación espuria", def: "Correlación aparente causada por un tercer factor o por coincidencia." },
    { term: "Tercer factor", def: "Variable no observada que influye en ambas variables correlacionadas." },
  ],
  exercise: {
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
  },
  lab: {
    title: "Correlación vs. causalidad en datos reales",
    excel: [
      "A2:A7: meses 1 a 6.",
      "B2:B7: ventas de helados (valores crecientes).",
      "C2:C7: ahogamientos (valores crecientes).",
      "D1: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B7;C2:C7)`).",
      "E2:E7: temperatura promedio por mes.",
      "F1: \\(r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (y_i - \\bar{y})^2}}\\) (Excel: `=COEFICIENTE.CORREL(B2:B7;E2:E7)`) (helados vs temperatura).",
    ],
    colab: [
      "import pandas as pd",
      "df = pd.DataFrame({'mes':[1,2,3,4,5,6], 'helados':[10,20,40,60,80,90], 'ahogamientos':[5,10,25,40,55,70]})",
      "print(df['helados'].corr(df['ahogamientos']))",
    ],
  },
  evaluation: {
    question: "¿Por qué dos variables pueden estar correlacionadas sin que una cause la otra?",
    options: [
      "Porque la correlación siempre implica causalidad.",
      "Porque puede haber un tercer factor que influya en ambas, o puede ser coincidencia.",
      "Porque Excel calcula mal la correlación.",
      "Porque solo las variables numéricas se correlacionan.",
    ],
    answer: 1,
    explanation: "La correlación solo indica que se mueven juntas; puede ser por un tercer factor o por azar, no necesariamente porque una cause la otra.",
  },
  resources: {
    readings: [
      { title: "Correlación y causalidad", url: "https://www.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data", note: "Diferencia entre correlación y causalidad." },
      { title: "COEFICIENTE.CORREL en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Función de correlación de Pearson." },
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
  },
  visual: "campana",
};

LESSON_CONTENT_A["1.2.3"] = {
  concept: [
    "Evaluar un modelo con los mismos datos que usaste para entrenarlo es como aprobar un examen habiendo visto las respuestas antes: el resultado parece bueno, pero no sabes si el modelo realmente aprendió o solo memorizó. Por eso separas los datos en Entrenamiento (Train) y Prueba (Test).",
    "El conjunto de Train sirve para ajustar los parámetros del modelo. El conjunto de Test, que el modelo nunca vio durante el entrenamiento, sirve para medir qué tan bien generaliza a datos nuevos. Si el error en Train es bajo pero el error en Test es alto, el modelo está sobreajustado (memorizó). Si ambos son altos, está subajustado (no capturó el patrón).",
    "Preparar datasets limpios y confiables, detectar valores atípicos y hacer una partición honesta son habilidades fundamentales antes de modelar anything.",
  ],
  mechanics: [
    "Conjunto Train: datos usados para ajustar el modelo.",
    "Conjunto Test: datos usados para evaluar rendimiento en datos no vistos.",
    "Partición honesta: separar antes de entrenar, no después.",
    "Detección de ruido: identificar valores rotos o atípicos antes de modelar.",
  ],
  example: {
    title: "Partición Train/Test manual en Excel",
    steps: [
      "Toma un dataset de 20 filas con una variable de entrada y una de salida.",
      "Ordena los datos de forma aleatoria o por filas impares/pares.",
      "Asigna las primeras 14 filas al conjunto Train y las últimas 6 al conjunto Test.",
      "Ajusta tu modelo solo con las 14 filas de Train.",
      "Calcula el error en las 6 filas de Test y compáralo con el error en Train.",
    ],
    result: "Dos subconjuntos separados y una comparación de error que revela si el modelo generaliza o memoriza.",
  },
  terms: [
    { term: "Conjunto de Entrenamiento (Train)", def: "Datos usados para ajustar los parámetros del modelo." },
    { term: "Conjunto de Prueba (Test)", def: "Datos no vistos durante el entrenamiento, usados para evaluar generalización." },
    { term: "Overfitting (sobreajuste)", def: "El modelo memoriza los datos de Train y falla con datos nuevos." },
    { term: "Underfitting (subajuste)", def: "El modelo es demasiado simple y no captura el patrón en ningún conjunto." },
    { term: "Partición honesta", def: "Separar Train y Test antes de entrenar para evaluar de forma imparcial." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué separamos los datos en conjuntos de Entrenamiento (Train) y Prueba (Test) antes de evaluar qué tan bien funciona un modelo?",
    options: [
      "Para que el modelo tenga más datos con los que entrenar.",
      "Para medir qué tan bien generaliza a datos nuevos y no solo memoriza los de entrenamiento.",
      "Porque Excel no puede calcular errores con todos los datos a la vez.",
      "Para evitar tener que limpiar los datos.",
    ],
    answer: 1,
    explanation: "Test contiene datos que el modelo nunca vio durante el entrenamiento, así que su error estima el rendimiento real en datos nuevos.",
  },
  resources: {
    readings: [
      { title: "Train/Test split", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Por qué separar datos de entrenamiento y prueba." },
      { title: "Limpieza de datos en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Detectar y manejar valores atípicos." },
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
  },
  visual: "campana",
};

LESSON_CONTENT_A["2.1.1"] = {
  concept: [
    "La regresión lineal es el modelo más simple de predicción: asume que la salida crece (o decrece) de forma proporcional a la entrada. Su ecuación es y = w·x + b, donde w es la pendiente (cuánto cambia y por cada unidad de x) y b es el intercepto (el valor de y cuando x es cero).",
    "Geométricamente, w controla la inclinación de la recta y b controla su altura. Al modificar estos dos parámetros en Excel, ves en tiempo real cómo la recta se acerca o se aleja de los puntos de datos. Entender esto visualmente es la base de todo modelo predictivo.",
    "Esta lección te enseña a calcular predicciones fila por fila con parámetros ajustables, sin escribir código, para que entiendas qué hace realmente un modelo lineal antes de ver librerías complejas.",
  ],
  mechanics: [
    "Ecuación de la recta: y = w·x + b.",
    "Pendiente (w): cuánto cambia la predicción por cada unidad de entrada.",
    "Intercepto (b): valor de predicción cuando la entrada es cero.",
    "Predicción fila por fila con parámetros ajustables.",
  ],
  example: {
    title: "Recta que predice notas por horas de estudio",
    steps: [
      "En A2:A6 pon horas de estudio (1 a 5).",
      "En B2:B6 pon notas reales (50, 60, 65, 75, 85).",
      "En E2 pon w (pendiente) inicial 6, en E3 pon b (intercepto) inicial 45.",
      "En C2 escribe la predicción: =A2*$E$2+$E$3 y arrástrala hasta C6.",
      "Cambia E2 y E3 y observa cómo la recta (predicción en C) se acerca o aleja de las notas reales en B.",
    ],
    result: "Una hoja donde modificar dos celdas (w y b) mueve toda la recta de predicción.",
  },
  terms: [
    { term: "Regresión lineal", def: "Modelo que predice una salida continua como combinación lineal de entradas." },
    { term: "Pendiente (w)", def: "Parámetro que indica cuánto cambia la salida por cada unidad de entrada." },
    { term: "Intercepto (b)", def: "Parámetro que indica el valor de salida cuando la entrada es cero." },
    { term: "Predicción", def: "Valor estimado por el modelo para una entrada dada." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué efecto tiene modificar la pendiente y el intercepto sobre la recta predicha?",
    options: [
      "Solo cambia el color de la recta.",
      "La pendiente controla la inclinación y el intercepto controla la altura donde cruza el eje vertical.",
      "No tienen efecto; la recta siempre es la misma.",
      "Solo afectan a la primera fila de datos.",
    ],
    answer: 1,
    explanation: "w (pendiente) determina cuán inclinada está la recta; b (intercepto) determina dónde cruza el eje vertical cuando x es cero.",
  },
  resources: {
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
  },
  visual: "recta",
};

LESSON_CONTENT_A["2.1.2"] = {
  concept: [
    "Un modelo nunca acierta perfectamente, así que necesitas medir cuánto se equivoca. El error por fila es la diferencia entre la predicción y el valor real. Para resumir todo ese error en un solo número, usas funciones de pérdida (loss).",
    "El Error Absoluto Medio (MAE) promedia los errores absolutos: todos los errores pesan de forma proporcional. El Error Cuadrático Medio (MSE) eleva cada error al cuadrado antes de promediar, lo que hace que los fallos grandes pesen mucho más que los pequeños. MSE produce curvas suaves y es sensible a valores atípicos, mientras que MAE es más robusta.",
    "Graficar cómo cambia el error al mover un parámetro te da intuición sobre por qué el modelo se mueve en una dirección u otra durante el entrenamiento.",
  ],
  mechanics: [
    "Error por fila: predicción menos valor real.",
    "MAE: promedio de errores absolutos (todos pesan igual).",
    "MSE: promedio de errores al cuadrado (fallos grandes pesan más).",
    "Curva de pérdida: cómo cambia el error al variar un parámetro.",
  ],
  example: {
    title: "MAE vs. MSE con un fallo grande",
    steps: [
      "En A2:A5 pon 4 errores de ejemplo: 1, 2, 3, 10.",
      "En B2:B5 calcula valores absolutos: =ABS(A2) y arrástrate.",
      "En C2:B5 calcula errores al cuadrado: =A2^2 y arrástrate.",
      "En B7 calcula MAE: =PROMEDIO(B2:B5).",
      "En C7 calcula MSE: =PROMEDIO(C2:C5).",
      "Observa que el error 10 domina el MSE pero no tanto el MAE.",
    ],
    result: "Dos números que muestran cómo MSE castiga más los fallos grandes que MAE.",
  },
  terms: [
    { term: "Función de pérdida", def: "Función que resume el error del modelo en un solo número." },
    { term: "MAE", def: "Error Absoluto Medio: promedio de los valores absolutos de los errores." },
    { term: "MSE", def: "Error Cuadrático Medio: promedio de los errores elevados al cuadrado." },
    { term: "Curva de pérdida", def: "Gráfico que muestra cómo cambia el error al modificar un parámetro." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Cuál es la diferencia práctica entre usar MAE y MSE para medir el error cuando un modelo comete un fallo muy grande en una fila?",
    options: [
      "MAE y MSE siempre dan el mismo resultado.",
      "MSE eleva el error al cuadrado, así que un fallo grande pesa mucho más que en MAE.",
      "MAE es más lenta de calcular que MSE.",
      "MSE ignora los fallos grandes y solo mira los pequeños.",
    ],
    answer: 1,
    explanation: "Al elevar al cuadrado, MSE amplifica desproporcionadamente los errores grandes, mientras que MAE los trata de forma proporcional.",
  },
  resources: {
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
  },
  visual: "recta",
};

LESSON_CONTENT_A["2.1.3"] = {
  concept: [
    "No todas las relaciones entre variables son una línea recta. A veces los datos forman una curva. La regresión polinómica permite modelar esas relaciones creando columnas auxiliares: si x es tu entrada, creas x², x³, etc., y usas esas columnas como entradas adicionales en una fórmula lineal.",
    "El truco es que el modelo sigue siendo lineal en sus parámetros (pesos), aunque la relación con x original sea curva. Cada columna nueva aporta un peso que Excel puede ajustar, así que puedes combinar x, x² y x³ para capturar patrones curvos sin salir de una hoja de cálculo.",
    "Esta lección te muestra cómo incorporar más variables de entrada o columnas auxiliares para ajustar curvas, ampliando tu primer modelo lineal sin programar.",
  ],
  mechanics: [
    "Regresión múltiple: más de una variable de entrada en columnas separadas.",
    "Columnas auxiliares: x², x³ para capturar patrones curvos.",
    "Modelo lineal en parámetros pero no lineal en x original.",
    "Combinar columnas para ajustar relaciones curvas.",
  ],
  example: {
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
  },
  terms: [
    { term: "Regresión múltiple", def: "Modelo con más de una variable de entrada." },
    { term: "Columna auxiliar", def: "Columna creada a partir de otra (p. ej. x²) para capturar relaciones no lineales." },
    { term: "Regresión polinómica", def: "Modelo que usa potencias de la entrada para ajustar curvas." },
    { term: "Lineal en parámetros", def: "Modelo donde los pesos se combinan linealmente, aunque la entrada original sea curva." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Cómo puede un modelo lineal ajustar una relación curva en los datos?",
    options: [
      "No puede; solo puede dibujar líneas rectas.",
      "Añadiendo columnas auxiliares como x² o x³, el modelo sigue siendo lineal en sus parámetros pero curva en x.",
      "Usando más filas de datos.",
      "Eliminando los valores atípicos.",
    ],
    answer: 1,
    explanation: "Las columnas x², x³ permiten que el modelo capture curvatura mientras los pesos siguen combinándose de forma lineal.",
  },
  resources: {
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
  },
  visual: "recta",
};

LESSON_CONTENT_A["2.2.1"] = {
  concept: [
    "El descenso del gradiente es el motor del aprendizaje: una forma de encontrar el parámetro que minimiza el error sin necesidad de cálculo diferencial formal. La idea es simple: mueves un parámetro un poquito y observas si el error sube o baja. Si baja, sigues en esa dirección; si sube, te das la vuelta.",
    "Eso es leer la pendiente de la curva de pérdida de forma intuitiva. No necesitas fórmulas con símbolos griegos: solo comparar el error antes y después de un pequeño cambio. El modelo \"siente\" hacia dónde mejorar observando cómo cambia el error al ajustar un peso.",
    "Esta lección te enseña a saber en qué dirección ajustar un parámetro observando la curva de pérdida, paso a paso, en una hoja de cálculo.",
  ],
  mechanics: [
    "Perturbar un parámetro ligeramente y observar si el error sube o baja.",
    "Dirección de cambio: si el error baja, seguir en esa dirección; si sube, invertir.",
    "Lectura intuitiva de la pendiente de la curva de pérdida.",
  ],
  example: {
    title: "Saber si subir o bajar un peso",
    steps: [
      "En A1 pon un peso inicial (p. ej. 1).",
      "En B1 calcula el error con ese peso (p. ej. =(A1-4)^2).",
      "En A2 pon el peso +0.1 (1.1).",
      "En B2 calcula el error con el nuevo peso.",
      "Compara B1 y B2: si B2 < B1, subir el peso reduce el error, así que sigues subiendo.",
    ],
    result: "Una regla clara: mover el parámetro y comparar errores indica la dirección correcta.",
  },
  terms: [
    { term: "Descenso del gradiente", def: "Método para encontrar el parámetro que minimiza el error moviéndose en dirección opuesta al aumento del error." },
    { term: "Curva de pérdida", def: "Gráfico que muestra el error como función de un parámetro." },
    { term: "Pendiente", def: "Indica si el error sube o baja al mover un parámetro en una dirección." },
    { term: "Perturbación", def: "Cambio pequeño y controlado en un parámetro para observar su efecto." },
  ],
  exercise: {
    title: "Explorar la dirección del cambio",
    goal: "Determinar la dirección de ajuste comparando errores antes y después.",
    steps: [
      "Elige un parámetro inicial cualquiera (p. ej. w = 2).",
      "Calcula el error con ese peso (p. ej. (w-4)^2).",
      "Prueba w + 0.1 y calcula el error nuevo.",
      "Prueba w - 0.1 y calcula el error nuevo.",
      "Anota en qué dirección el error bajó: esa es la dirección de ajuste.",
    ],
    deliverable: "Una hoja con 3 errores (actual, +0.1, -0.1) y la dirección de ajuste determinada.",
  },
  lab: {
    title: "Hoja de exploración de sensibilidad y cambio del error",
    excel: [
      "A1: peso actual (p. ej. 2).",
      "B1: error actual =(A1-4)^2.",
      "A2: =A1+0.1.", "B2: =(A2-4)^2.",
      "A3: =A1-0.1.", "B3: =(A3-4)^2.",
      "C1: texto con la direccion: si B2<B1 entonces subir, si B3<B1 entonces bajar.",
    ],
    colab: [
      "w = 2",
      "error = (w-4)**2",
      "error_mas = (w+0.1-4)**2",
      "error_menos = (w-0.1-4)**2",
      "direccion = 'subir' if error_mas < error else 'bajar'",
    ],
  },
  evaluation: {
    question: "Si al subir un parámetro la pérdida baja, ¿qué indica eso sobre la dirección de ajuste?",
    options: [
      "Que debes bajar el parámetro.",
      "Que debes seguir subiendo el parámetro.",
      "Que el parámetro ya es óptimo.",
      "Que no hay suficiente información para decidir.",
    ],
    answer: 1,
    explanation: "Si subir el parámetro reduce la pérdida, la pendiente indica que conviene seguir aumentando ese parámetro.",
  },
  resources: {
    readings: [
      { title: "Descenso del gradiente intuitivo", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual del descenso del gradiente." },
      { title: "Curva de pérdida", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Medición de error en modelos." },
    ],
    videos: [
      { title: "Descenso del gradiente intuitivo Excel", url: "https://www.youtube.com/results?search_query=descenso+del+gradiente+intuitivo+excel+error+parametro", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para explorar sensibilidad de parámetros." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual de gradiente y descenso." },
    ],
  },
  visual: "gradiente",
};

LESSON_CONTENT_A["2.2.2"] = {
  concept: [
    "La tasa de aprendizaje (α) define el tamaño de cada paso al actualizar un parámetro. Si es demasiado pequeña, el modelo avanza muy lentamente y puede tardar eternidad en converger. Si es demasiado grande, los pasos son tan largos que el modelo se pasa del mínimo y el error empieza a oscilar o incluso a divergir.",
    "En esta lección simulas 30 épocas visibles una debajo de otra en Excel, sin referencias circulares. Cada fila es una época: calculas el error, ajustas el parámetro multiplicando el gradiente por α, y repites. Verás cómo cae el error paso a paso, auditable celda por celda.",
    "Esta es la simulación más importante del Bloque I: es el algoritmo de optimización más usado en la IA, desglosado por completo.",
  ],
  mechanics: [
    "Tasa de aprendizaje (α): tamaño de cada paso de actualización.",
    "Época: una iteración completa de ajuste de parámetros.",
    "Actualización: w_nuevo = w_viejo - α * gradiente.",
    "30 épocas desplegadas fila por fila sin referencias circulares.",
  ],
  example: {
    title: "30 épocas de descenso del gradiente",
    steps: [
      "En A1 pon la tasa de aprendizaje α (p. ej. 0.1).",
      "En A2 pon el peso inicial w (p. ej. 0).",
      "En B2 calcula el objetivo (w óptimo = 4).",
      "En C2 calcula el gradiente: =2*(A2-4).",
      "En A3 calcula el nuevo peso: =A2-$A$1*C2.",
      "Arrastra A3:C3 hacia abajo 30 filas para tener 30 épocas visibles.",
      "Inserta un gráfico de la columna de pesos o de error para ver la convergencia.",
    ],
    result: "Una tabla de 30 filas donde el peso se acerca al valor óptimo y el error cae.",
  },
  terms: [
    { term: "Tasa de aprendizaje (α)", def: "Hiperparámetro que controla el tamaño de cada paso de actualización del parámetro." },
    { term: "Época", def: "Una pasada completa de ajuste sobre los datos (o un paso de actualización en esta simulación)." },
    { term: "Actualización de parámetros", def: "Fórmula w_nuevo = w_viejo - α * gradiente que mejora el modelo poco a poco." },
    { term: "Convergencia", def: "Momento en que el error se estabiliza cerca del mínimo y deja de cambiar significativamente." },
  ],
  exercise: {
    title: "Simular 30 épocas en Excel",
    goal: "Desplegar el descenso del gradiente fila por fila y observar la convergencia.",
    steps: [
      "Crea una hoja con α en una celda fija y w inicial en otra.",
      "Crea columnas: época, w, gradiente, error.",
      "Escribe la fórmula de actualización en la fila 2 y arrástrala 29 veces más (30 épocas totales).",
      "Inserta un gráfico de error vs. época.",
      "Prueba con α = 0.01, 0.1 y 0.5 para ver la diferencia en la velocidad y estabilidad.",
    ],
    deliverable: "Una hoja con 30 épocas de actualización, un gráfico de convergencia y observaciones sobre el efecto de α.",
  },
  lab: {
    title: "Simulador de iteraciones en Excel (30 épocas visibles)",
    excel: [
      "A1: tasa de aprendizaje alfa (p. ej. 0.1).",
      "A2: peso inicial w (p. ej. 0).",
      "B2: objetivo w_optimo = 4.",
      "C2: gradiente =2*(A2-4).",
      "A3: nuevo peso =A2-$A$1*C2, arrástrate hasta A31.",
      "Arrastra B2:C2 también para tener 30 filas.",
      "Graficar error o w vs. nro de fila.",
    ],
    colab: [
      "alpha = 0.1",
      "w = 0.0",
      "for i in range(30):",
      "    grad = 2*(w-4)",
      "    w = w - alpha*grad",
      "    print(i, w, (w-4)**2+2)",
    ],
  },
  evaluation: {
    question: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje es demasiado grande?",
    options: [
      "El error baja muy suavemente y nunca sube.",
      "Los pasos son tan grandes que el modelo se pasa del mínimo; el error oscila o diverge.",
      "No ocurre nada; el modelo converge igual de bien.",
      "El modelo deja de actualizarse completamente.",
    ],
    answer: 1,
    explanation: "Con α excesiva, cada salto es tan grande que el modelo sobrepasa el mínimo, provocando oscilaciones o divergencia en la curva de error.",
  },
  resources: {
    readings: [
      { title: "Tasa de aprendizaje en deep learning", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Cómo α afecta la optimización." },
      { title: "Descenso del gradiente", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Intuición visual del algoritmo." },
    ],
    videos: [
      { title: "tasa de aprendizaje gradiente descendente alpha", url: "https://www.youtube.com/results?search_query=tasa+de+aprendizaje+alpha+gradiente+descendente", note: "Busca una explicación visual breve sobre el efecto de alpha." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular 30 épocas visibles." },
    ],
    sites: [
      { title: "PyTorch optimization tutorial", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Referencia de tasa de aprendizaje y optimización." },
    ],
  },
  visual: "gradiente",
};

LESSON_CONTENT_A["2.2.3"] = {
  concept: [
    "Cuando entrenas un modelo, el error no siempre baja suavemente. Puede estabilizarse (convergencia estable), quedarse estancado (el error deja de cambiar), oscilar (sube y baja sin detenerse) o divergir (el error crece sin control porque la tasa de aprendizaje es excesiva).",
    "Diagnosticar visualmente qué le pasa a tu curva de error te dice exactamente qué ajustar: si oscila, baja la tasa de aprendizaje; si está estancada, súbela un poco o revisa los datos; si diverge, reduce drásticamente α. Saber leer la curva es más importante que correr más épocas a ciegas.",
    "Esta lección te enseña a reconocer cada comportamiento y a ajustar la tasa de aprendizaje en consecuencia, usando una tabla de diagnóstico de síntoma, causa y ajuste.",
  ],
  mechanics: [
    "Convergencia estable: error baja y se estabiliza cerca del mínimo.",
    "Estancamiento: error deja de cambiar aunque siga habiendo épocas.",
    "Oscilación: error sube y baja repetidamente (α demasiado alta).",
    "Divergencia: error crece sin control (α excesiva).",
  ],
  example: {
    title: "Tabla de diagnóstico de convergencia",
    steps: [
      "Ejecuta la simulación de 30 épocas con α = 0.1 y observa la curva: debería bajar suavemente (convergencia).",
      "Repite con α = 0.5: observa cómo el error salta arriba y abajo (oscilación).",
      "Repite con α = 1.0: observa cómo el error se dispara (divergencia).",
      "Repite con α = 0.001: observa cómo el error casi no cambia (estancamiento).",
      "Anota en cada caso el síntoma, la causa probable y el ajuste recomendado.",
    ],
    result: "Cuatro curvas diferentes que ilustran los cuatro comportamientos posibles del entrenamiento.",
  },
  terms: [
    { term: "Convergencia estable", def: "El error disminuye y se estabiliza cerca del valor mínimo." },
    { term: "Estancamiento", def: "El error deja de disminuir aunque sigan pasando épocas." },
    { term: "Oscilación", def: "El error sube y baja repetidamente sin estabilizarse." },
    { term: "Divergencia", def: "El error crece sin control, generalmente por una tasa de aprendizaje excesiva." },
  ],
  exercise: {
    title: "Diagnosticar curvas de error",
    goal: "Reconocer los cuatro comportamientos y decidir el ajuste de α.",
    steps: [
      "Ejecuta la simulación de 30 épocas con cuatro valores de α: 0.001, 0.1, 0.5, 1.0.",
      "Para cada uno, anota el comportamiento de la curva de error.",
      "Clasifica cada curva como convergencia, estancamiento, oscilación o divergencia.",
      "Escribe el ajuste de α que usarías en cada caso para mejorar.",
    ],
    deliverable: "Una hoja con cuatro curvas, su clasificación y el ajuste de α recomendado para cada una.",
  },
  lab: {
    title: "Tabla de diagnóstico (Síntoma → Causa → Ajuste)",
    excel: [
      "Ejecuta 4 simulaciones con alpha: 0.001, 0.1, 0.5, 1.0.",
      "Para cada una registra el comportamiento del error en 30 épocas.",
      "Crea una tabla: columna A síntoma, B causa probable, C ajuste de alpha.",
      "Rellena: convergencia/estable/mantener; estancado/subir alpha; oscilacion/bajar alpha; divergencia/bajar alpha mucho.",
    ],
    colab: [
      "for alpha in [0.001, 0.1, 0.5, 1.0]:",
      "    w = 0.0",
      "    for i in range(30):",
      "        grad = 2*(w-4)",
      "        w = w - alpha*grad",
      "    print('alpha', alpha, 'w final', w, 'error', (w-4)**2+2)",
    ],
  },
  evaluation: {
    question: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje (α) es demasiado grande?",
    options: [
      "El error baja de forma suave y estable en cada época.",
      "El parámetro salta demasiado y el error oscila o diverge en vez de converger.",
      "El modelo se detiene tras la primera época sin cambiar el parámetro.",
      "El error siempre baja, independientemente de α.",
    ],
    answer: 1,
    explanation: "Con α excesiva, cada actualización es tan grande que el modelo sobrepasa el mínimo repetidamente, provocando oscilaciones o divergencia.",
  },
  resources: {
    readings: [
      { title: "Diagnóstico de convergencia", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Efecto de la tasa de aprendizaje en la optimización." },
      { title: "Curva de pérdida y convergencia", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de descenso del gradiente." },
    ],
    videos: [
      { title: "Convergencia oscilacion divergencia gradiente", url: "https://www.youtube.com/results?search_query=convergencia+oscilacion+divergencia+gradiente+descendente+tasa+de+aprendizaje", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular y diagnosticar curvas de error." },
    ],
    sites: [
      { title: "PyTorch optimization tutorial", url: "https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", note: "Referencia de tasa de aprendizaje." },
    ],
  },
  visual: "gradiente",
};

LESSON_CONTENT_A["2.3.1"] = {
  concept: [
    "Hasta ahora has predicho números continuos (como una nota o un precio). La clasificación es diferente: quieres predecir una categoría (sí/no, spam/no spam). Para eso, necesitas transformar cualquier valor numérico en una probabilidad entre 0 y 1. La función sigmoide es el puente: comprime cualquier número al rango 0-1 con su forma característica de S.",
    "Una vez tienes una probabilidad, usas un umbral de decisión (habitualmente 0.5) para convertirla en una categoría: si la probabilidad es mayor que el umbral, predices una clase; si no, la otra. Cambiar el umbral te permite priorizar evitar falsos positivos o falsos negativos según el contexto.",
    "Esta lección explica el paso natural de la regresión a la clasificación, usando la sigmoide y un umbral ajustable en Excel.",
  ],
  mechanics: [
    "Función sigmoide: comprime cualquier valor real al rango 0 a 1.",
    "Probabilidad: salida de la sigmoide interpretada como chance de pertenecer a una clase.",
    "Umbral de decisión: valor de corte (p. ej. 0.5) para asignar la categoría final.",
    "De regresión (número continuo) a clasificación (categoría).",
  ],
  example: {
    title: "Regresión logística con umbral ajustable",
    steps: [
      "En A2:A6 pon una puntuación continua (p. ej. -2, -1, 0, 1, 2).",
      "En B2 escribe la sigmoide: \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-A2))`) y arrástrala hasta B6.",
      "En C2 escribe la predicción con umbral 0.5: =SI(B2>0.5;\"clase 1\";\"clase 0\") y arrástrala.",
      "Cambia el umbral en una celda aparte (p. ej. E1 = 0.7) y usa =SI(B2>$E$1;...) para ver cómo cambian las predicciones.",
    ],
    result: "Una hoja donde una puntuación se convierte en probabilidad y luego en categoría con umbral ajustable.",
  },
  terms: [
    { term: "Regresión logística", def: "Modelo que predice probabilidades de clase usando la función sigmoide." },
    { term: "Sigmoide", def: "Función que transforma cualquier número en una probabilidad entre 0 y 1 (forma de S)." },
    { term: "Umbral de decisión", def: "Valor de corte para convertir una probabilidad en una categoría (clase 0 o clase 1)." },
    { term: "Clasificación binaria", def: "Predecir una de dos categorías posibles." },
  ],
  exercise: {
    title: "Convertir puntuaciones en clases",
    goal: "Aplicar sigmoide y umbral para clasificar ejemplos.",
    steps: [
      "Crea una columna con 6 puntuaciones continuas (positivas y negativas).",
      "Aplica la sigmoide en la columna siguiente para obtener probabilidades.",
      "Aplica un umbral de 0.5 para asignar clase 1 o clase 0.",
      "Cambia el umbral a 0.3 y observa cuántos ejemplos cambian de clase.",
      "Escribe una frase sobre qué efecto tiene bajar el umbral.",
    ],
    deliverable: "Una hoja con puntuaciones, probabilidades sigmoide, clases con umbral 0.5 y la observación sobre el cambio de umbral.",
  },
  lab: {
    title: "Plantilla de regresión logística con curva sigmoide",
    excel: [
      "A2:A6: puntuaciones continuas (p. ej. -3 a 3).",
      "B2:B6: sigmoide \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-A2))`), arrástrate.",
      "E1: umbral (inicial 0.5).",
      "C2:C6: clase =SI(B2>$E$1;\"1\";\"0\"), arrástrate.",
      "Opcional: gráfico de la sigmoide con A en X y B en Y.",
    ],
    colab: [
      "import numpy as np",
      "z = np.array([-3,-2,-1,0,1,2,3])",
      "sig = 1/(1+np.exp(-z))",
      "umbral = 0.5",
      "clase = (sig > umbral).astype(int)",
      "print(sig)",
      "print(clase)",
    ],
  },
  evaluation: {
    question: "¿Para qué sirve el umbral de decisión en regresión logística?",
    options: [
      "Para calcular la sigmoide más rápido.",
      "Para convertir una probabilidad en una categoría (sí/no, clase 0/clase 1).",
      "Para eliminar valores atípicos del dataset.",
      "Para calcular el error cuadrático medio.",
    ],
    answer: 1,
    explanation: "El umbral decide a partir de qué probabilidad se asigna la clase positiva; cambiarlo desplaza el equilibrio entre aciertos y errores de cada tipo.",
  },
  resources: {
    readings: [
      { title: "Regresión logística", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html", note: "Modelo de clasificación binaria." },
      { title: "Función sigmoide", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c06:functions", note: "Funciones y su comportamiento." },
    ],
    videos: [
      { title: "Regresion logistica sigmoide umbral Excel", url: "https://www.youtube.com/results?search_query=regresion+logistica+sigmoide+umbral+de+decisión+excel", note: "Busca una demostración visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para aplicar sigmoide y umbral de decisión." },
    ],
    sites: [
      { title: "Scikit-learn logistic regression", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html", note: "Referencia de clasificación binaria." },
    ],
  },
  visual: "activaciones",
};

LESSON_CONTENT_A["2.3.2"] = {
  concept: [
    "No todo aprendizaje usa etiquetas. Hay tres familias clásicas que puedes ver en acción en Excel con ejemplos visuales: KNN clasifica un punto mirando a sus vecinos más cercanos (quiénes son los más parecidos); los árboles de decisión encadenan reglas tipo sí/no para ir descartando opciones; y K-Means agrupa datos sin etiquetas moviendo centros de grupo hasta que se estabilizan.",
    "KNN es intuitivo: un punto nuevo se clasifica según la mayoría de clase de sus k vecinos más próximos. Los árboles son como un flujo de preguntas encadenadas. K-Means no sabe qué es cada grupo al principio; solo sabe que quiere k grupos, y mueve los centros hasta que cada punto pertenece al más cercano y los centros dejan de moverse.",
    "Esta lección te ayuda a distinguir entre clasificar con etiquetas (supervisado) y agrupar sin etiquetas (no supervisado).",
  ],
  mechanics: [
    "KNN: clasificar por cercanía a los k vecinos más próximos.",
    "Árboles de decisión: encadenar reglas tipo sí/no para llegar a una clase.",
    "K-Means: agrupar sin etiquetas moviendo centros de grupo iterativamente.",
    "Supervisado (con etiquetas) vs. no supervisado (sin etiquetas).",
  ],
  example: {
    title: "Clasificar por cercanía (KNN) con k=3",
    steps: [
      "Crea una hoja con puntos etiquetados: coordenadas x, y y clase (rojo o azul).",
      "Añade un punto nuevo sin clasificar.",
      "Calcula la distancia euclidiana desde el punto nuevo a cada punto etiquetado.",
      "Ordena por distancia y toma los 3 más cercanos (k=3).",
      "El punto nuevo toma la clase mayoritaria de esos 3 vecinos.",
    ],
    result: "Un punto nuevo clasificado según la mayoría de sus vecinos más cercanos.",
  },
  terms: [
    { term: "KNN", def: "K-Nearest Neighbors: clasifica un punto según la clase mayoritaria de sus k vecinos más cercanos." },
    { term: "Árbol de decisión", def: "Modelo que encadena reglas tipo sí/no para llegar a una predicción." },
    { term: "K-Means", def: "Algoritmo de agrupamiento que mueve centros de grupo hasta estabilizar k clusters." },
    { term: "Aprendizaje supervisado", def: "Entrenar con datos que ya tienen la etiqueta correcta." },
    { term: "Aprendizaje no supervisado", def: "Encontrar estructura en datos sin etiquetas previas." },
  ],
  exercise: {
    title: "KNN, árbol y K-Means en Excel",
    goal: "Probar las tres familias de aprendizaje clásico con ejemplos visuales.",
    steps: [
      "Crea un dataset pequeño con puntos x, y y clase.",
      "Aplica KNN manualmente: calcula distancias a un punto nuevo y elige la clase de los 3 más cercanos.",
      "Dibuja un árbol de decisión sencillo con 2-3 reglas sí/no sobre las mismas variables.",
      "Ejecuta K-Means con 2 centros: asigna puntos al centro más cercano, mueve los centros a la media, repite hasta que no cambien.",
      "Escribe cuándo usarías cada uno.",
    ],
    deliverable: "Una hoja con los tres ejemplos resueltos y una nota sobre cuándo aplicar cada familia.",
  },
  lab: {
    title: "Hojas visuales de práctica para KNN, árboles y K-Means",
    excel: [
      "Hoja 1 KNN: puntos etiquetados, punto nuevo, distancias, k=3, clase mayoritaria.",
      "Hoja 2 Árbol: 3 reglas encadenadas sí/no que lleven a una clase.",
      "Hoja 3 K-Means: 2 centros, asignar puntos, recalcular medias, repetir hasta estabilizar.",
    ],
    colab: [
      "from sklearn.neighbors import KNeighborsClassifier",
      "from sklearn.cluster import KMeans",
      "from sklearn.tree import DecisionTreeClassifier",
      "print('KNN, arbol y K-Means disponibles en scikit-learn')",
    ],
  },
  evaluation: {
    question: "¿Cuál es la diferencia entre clasificar con etiquetas y agrupar sin etiquetas?",
    options: [
      "No hay diferencia; ambos hacen lo mismo.",
      "Clasificar usa ejemplos etiquetados para asignar una clase nueva; agrupar encuentra estructura sin usar etiquetas previas.",
      "Agrupar es siempre más preciso que clasificar.",
      "Clasificar solo funciona con números y agrupar solo con texto.",
    ],
    answer: 1,
    explanation: "Clasificar (supervisado) aprende de ejemplos ya etiquetados; agrupar (no supervisado) descubre patrones sin saber las clases de antemano.",
  },
  resources: {
    readings: [
      { title: "KNN, árboles y K-Means", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Mapa de algoritmos clásicos de ML." },
    ],
    videos: [
      { title: "KNN arbol decision K-Means explicado", url: "https://www.youtube.com/results?search_query=KNN+arbol+de+decisión+K-Means+explicado", note: "Busca una explicación visual breve de los tres algoritmos." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para practicar distancias, reglas y centros de grupo." },
    ],
    sites: [
      { title: "Scikit-learn ML map", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Referencia de algoritmos clásicos." },
    ],
  },
  visual: "confusion",
};

LESSON_CONTENT_A["2.3.3"] = {
  concept: [
    "Un modelo puede fallar de dos maneras opuestas: puede ser demasiado simple y no capturar el patrón (subajuste o underfitting), o puede ser demasiado complejo y memorizar los datos de entrenamiento en vez de aprender a generalizar (sobreajuste o overfitting). La diferencia se revela al comparar el error en Train y en Test.",
    "En subajuste, el error es alto tanto en Train como en Test: el modelo no aprendió nada útil. En sobreajuste, el error es bajísimo en Train pero alto en Test: memorizó los datos, incluido su ruido. La Matriz de Confusión te ayuda a ver exactamente qué tipo de errores comete: aciertos, falsos positivos y falsos negativos, para clases reales vs. predichas.",
    "Esta lección te enseña a construir y leer una Matriz de Confusión dinámica en Excel con Accuracy, Precision y Recall, y a decidir si tu modelo está listo o necesita ajuste.",
  ],
  mechanics: [
    "Subajuste: error alto en Train y en Test.",
    "Sobreajuste: error bajo en Train, alto en Test.",
    "Matriz de Confusión: tabla de reales vs. predichos (TP, FP, TN, FN).",
    "Accuracy, Precision y Recall: métricas derivadas de la matriz.",
  ],
  example: {
    title: "Matriz de confusión dinámica",
    steps: [
      "En A2:B5 pon 4 casos: clase real (0/1) y clase predicha (0/1).",
      "En una zona aparte cuenta: TP (real 1, predicho 1), FP (real 0, predicho 1), FN (real 1, predicho 0), TN (real 0, predicho 0).",
      "Calcula Accuracy = (TP+TN)/total.",
      "Calcula Precision = TP/(TP+FP).",
      "Calcula Recall = TP/(TP+FN).",
      "Cambia una predicción y observa cómo se actualizan todas las métricas.",
    ],
    result: "Una matriz dinámica donde cambiar una celda recalcula todas las métricas de clasificación.",
  },
  terms: [
    { term: "Subajuste (underfitting)", def: "Modelo demasiado simple; error alto tanto en Train como en Test." },
    { term: "Sobreajuste (overfitting)", def: "Modelo que memoriza Train; error bajo en Train pero alto en Test." },
    { term: "Matriz de Confusión", def: "Tabla que compara clases reales vs. predichas (TP, FP, TN, FN)." },
    { term: "Accuracy", def: "Proporción de predicciones correctas sobre el total." },
    { term: "Precision", def: "De los predichos como positivos, cuántos lo son realmente." },
    { term: "Recall", def: "De los realmente positivos, cuántos detectó el modelo." },
  ],
  exercise: {
    title: "Distinguir subajuste y sobreajuste",
    goal: "Comparar error en Train y Test e interpretar una matriz de confusión.",
    steps: [
      "Entrena un modelo simple con datos de Train y calcula su error en Train.",
      "Evalúa ese mismo modelo con datos de Test y calcula su error en Test.",
      "Clasifica el resultado: subajuste si ambos son altos; sobreajuste si Train bajo y Test alto.",
      "Construye una Matriz de Confusión con los resultados de Test.",
      "Calcula Accuracy, Precision y Recall de esa matriz.",
    ],
    deliverable: "Una hoja con errores Train/Test, clasificación del ajuste y una Matriz de Confusión con sus métricas.",
  },
  lab: {
    title: "Plantilla de Matriz de Confusión dinámica",
    excel: [
      "A2:B5: casos de clase real y clase predicha (0/1).",
      "Zona de conteo: TP, FP, FN, TN con CONTAR.SI o fórmulas manuales.",
      "Accuracy = (TP+TN)/total.",
      "Precision = TP/(TP+FP).",
      "Recall = TP/(TP+FN).",
      "Zona de diagnóstico: si error Train bajo y Test alto -> sobreajuste.",
    ],
    colab: [
      "from sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score",
      "y_real = [0,1,1,0,1]",
      "y_pred = [0,1,0,0,1]",
      "print(confusion_matrix(y_real, y_pred))",
      "print('accuracy:', accuracy_score(y_real, y_pred))",
    ],
  },
  evaluation: {
    question: "¿Cómo distingues en la práctica entre un modelo con subajuste (underfitting) y uno con sobreajuste (overfitting) al comparar su error en Train y en Test?",
    options: [
      "Subajuste: error bajo en ambos; sobreajuste: error alto en ambos.",
      "Subajuste: error alto en Train y Test; sobreajuste: error bajo en Train pero alto en Test.",
      "Sobreajuste: error bajo en Test pero alto en Train.",
      "No se pueden distinguir solo con Train y Test.",
    ],
    answer: 1,
    explanation: "Subajuste significa que ni siquiera aprende los datos de entrenamiento (error alto en ambos); sobreajuste significa que los memorizó (bajo en Train, alto en Test).",
  },
  resources: {
    readings: [
      { title: "Underfitting y overfitting", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/index.html", note: "Diagnóstico de ajuste de modelos." },
      { title: "Matriz de confusión", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Métricas de clasificación." },
    ],
    videos: [
      { title: "Underfitting overfitting matriz de confusion", url: "https://www.youtube.com/results?search_query=underfitting+overfitting+matriz+de+confusion+excel", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para construir la matriz de confusión dinámica." },
    ],
    sites: [
      { title: "Scikit-learn model evaluation", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", note: "Referencia de métricas de clasificación." },
    ],
  },
  visual: "confusion",
};







