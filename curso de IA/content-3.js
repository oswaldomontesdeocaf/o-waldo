window.LESSON_CONTENT_C = {};

LESSON_CONTENT_C["5.1.1"] = {
  concept: [
    "Google Colab te permite ejecutar código en el navegador sin instalar nada en tu computadora. Es como un cuaderno de notas donde mezclas celdas de texto (explicaciones) con celdas de código que ejecutas una a una. Esto elimina la fricción de configurar entornos locales, que suele ser la primera causa de frustración al aprender a programar.",
    "Tu primera tarea es crear variables simples y leer los mensajes de error sin bloquearte. Un error no es un fracaso: es información que te dice qué revisar. Con la lógica que ya dominas de Excel, entenderás qué hace cada línea de Python antes de escribirla.",
    "Empezar en Colab te da resultados inmediatos y te deja concentrarte en la lógica, no en la instalación.",
  ],
  mechanics: [
    "Google Colab: cuadernos en la nube que ejecutan Python en el navegador.",
    "Celdas de texto y código: explicación y ejecución separadas pero juntas.",
    "Variables básicas y ejecución de celdas paso a paso.",
    "Lectura e interpretación inicial de errores comunes en Python.",
  ],
  example: {
    title: "Tu primera celda de código en Colab",
    steps: [
      "Abre Google Colab y crea un cuaderno nuevo.",
      "Escribe en una celda de código: mensaje = 'Hola IA' y ejecútala (Shift+Enter).",
      "Escribe en otra celda: print(mensaje) y ejecútala.",
      "Cambia el mensaje y vuelve a ejecutar para ver el resultado actualizado.",
      "Añade una celda de texto arriba para explicar qué hace el código.",
    ],
    result: "Un cuaderno de Colab con al menos dos celdas de código ejecutadas y una celda de texto explicativa.",
  },
  terms: [
    { term: "Google Colab", def: "Entorno de ejecución de Python en la nube, sin instalación local." },
    { term: "Cuaderno (notebook)", def: "Documento que mezcla celdas de texto y celdas de código ejecutables." },
    { term: "Celda de código", def: "Bloque de instrucciones de Python que se ejecuta de forma independiente." },
    { term: "Variable", def: "Nombre que guarda un valor para usarlo después (p. ej. x = 5)." },
    { term: "Mensaje de error", def: "Aviso de Python que indica qué está mal en el código y en qué línea." },
  ],
  exercise: {
    title: "Primeros pasos en Google Colab",
    goal: "Ejecutar celdas de código y leer errores básicos.",
    steps: [
      "Crea un cuaderno nuevo en Google Colab.",
      "Crea tres variables con números (p. ej. a = 3, b = 7, c = 2).",
      "Escribe una celda que calcule a + b * c e imprima el resultado.",
      "Introduce a propósito un error (p. ej. escribe una variable inexistente) y lee el mensaje de error.",
      "Corrige el error y vuelve a ejecutar hasta que funcione.",
    ],
    deliverable: "Un cuaderno de Colab con variables, un cálculo, un error intencional corregido y una celda de texto explicativa.",
  },
  lab: {
    title: "Cuaderno base de inicio rápido en Google Colab",
    colab: [
      "# Tu primer cuaderno de Colab",
      "mensaje = 'Estoy aprendiendo IA desde Excel'",
      "print(mensaje)",
      "a = 3",
      "b = 7",
      "c = 2",
      "resultado = a + b * c",
      "print('Resultado:', resultado)",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Qué ventaja tiene empezar en Google Colab frente a configurar Python en local cuando das tus primeros pasos en Python?",
    options: [
      "Que Colab es más lento que Python local.",
      "Que no instalas nada, todo corre en el navegador y puedes mezclar texto y código en un mismo cuaderno.",
      "Que Colab solo funciona con Excel.",
      "Que en Colab no se pueden leer errores de código.",
    ],
    answer: 1,
    explanation: "Colab elimina la fricción de instalación y te permite centrarte en la lógica, viendo resultados inmediatos en el navegador.",
  },
  resources: {
    readings: [
      { title: "Google Colab para principiantes", url: "https://colab.research.google.com/", note: "Entorno oficial de cuadernos en la nube." },
      { title: "Variables en Python", url: "https://www.python.org/", note: "Concepto de variable en el lenguaje." },
    ],
    videos: [
      { title: "Primeros pasos Google Colab Python", url: "https://www.youtube.com/results?search_query=primeros+pasos+Google+Colab+Python+principiantes", note: "Busca una explicación visual breve de Colab." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Cuadernos de Python sin instalación." },
    ],
    sites: [
      { title: "Python.org", url: "https://www.python.org/", note: "Sitio oficial del lenguaje Python." },
    ],
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["5.1.2"] = {
  concept: [
    "Las tablas de Excel se traducen directamente a DataFrames de Pandas y los rangos numéricos a arrays de NumPy. Un DataFrame es como una hoja de cálculo con filas, columnas y nombres; un array de NumPy es un bloque numérico homogéneo sobre el que haces operaciones vectorizadas. En lugar de arrastrar fórmulas hacia abajo, escribes una operación que se aplica a toda la columna de una vez.",
    "Conectar tu experiencia de hojas de cálculo con estas herramientas estándar de datos te permite pasar de Excel a Python sin perder el significado de lo que haces. Cada operación que hacías a mano ahora se expresa en una línea de código.",
    "Esta lección es el puente concreto entre el mundo de celdas y el mundo de arrays.",
  ],
  mechanics: [
    "DataFrame de Pandas: tabla con filas, columnas y nombres, como Excel.",
    "Array de NumPy: bloque numérico homogéneo, como un rango de Excel.",
    "Operaciones vectorizadas: aplicar una operación a toda una columna de una vez.",
    "Selección de filas y columnas en código.",
  ],
  example: {
    title: "De una tabla de Excel a un DataFrame",
    steps: [
      "En Excel tienes una tabla con columnas 'horas' y 'nota'.",
      "En Python: df = pd.DataFrame({'horas': [1,2,3,4,5], 'nota': [50,60,65,75,85]}).",
      "Calcula el promedio de notas: df['nota'].mean().",
      "Crea una columna nueva con una operación vectorizada: df['doble'] = df['horas'] * 2.",
      "Compara el resultado con lo que harías en Excel con fórmulas arrastradas.",
    ],
    result: "Un DataFrame con operaciones vectorizadas que equivalen a fórmulas de Excel aplicadas a columnas enteras.",
  },
  terms: [
    { term: "DataFrame de Pandas", def: "Estructura de datos tabular con filas y columnas, equivalente de una hoja de Excel." },
    { term: "Array de NumPy", def: "Estructura numérica homogénea, equivalente de un rango numérico de Excel." },
    { term: "Operación vectorizada", def: "Operación aplicada a todo un array o columna de una vez, sin bucles fila por fila." },
    { term: "Selección de filas/columnas", def: "Extraer parte de un DataFrame o array por etiqueta o posición." },
  ],
  exercise: {
    title: "Traducir una tabla de Excel a Pandas",
    goal: "Crear un DataFrame y hacer operaciones vectorizadas.",
    steps: [
      "Crea un DataFrame con al menos 3 columnas y 5 filas (puedes usar datos del curso).",
      "Calcula el promedio de una columna numérica.",
      "Crea una columna nueva con una operación entre dos columnas existentes.",
      "Filtra las filas donde una columna supere un umbral.",
      "Escribe una frase comparando cuánto código necesitas frente a arrastrar fórmulas en Excel.",
    ],
    deliverable: "Un cuaderno de Colab con un DataFrame, operaciones vectorizadas y un filtro, con comentarios explicando la equivalencia con Excel.",
  },
  lab: {
    title: "Tabla de traducción Excel ↔ Pandas/NumPy",
    colab: [
      "import pandas as pd",
      "import numpy as np",
      "df = pd.DataFrame({'x':[1,2,3,4,5], 'y':[10,20,30,40,50]})",
      "print('promedio y:', df['y'].mean())",
      "df['doble_x'] = df['x'] * 2",
      "filtro = df[df['y'] > 30]",
      "print(filtro)",
      "arr = np.array([1,2,3,4,5])",
      "print('array * 2:', arr * 2)",
    ],
    excel: [
      "A1:B1 encabezados: x, y.",
      "A2:A6 valores 1 a 5.",
      "B2:B6 valores 10, 20, 30, 40, 50.",
      "C2: =A2*2, arrástrate.",
    ],
  },
  evaluation: {
    question: "¿Qué representan en Python un DataFrame de Pandas y un array de NumPy en comparación con las estructuras que usabas en Excel?",
    options: [
      "Un DataFrame es como un gráfico; un array es como una celda.",
      "DataFrame es equivalente a una tabla de Excel; array de NumPy es equivalente a un rango numérico homogéneo.",
      "Son lo mismo que una hoja de Excel, solo que con otro nombre.",
      "Solo se usan en estadística avanzada, no en datos simples.",
    ],
    answer: 1,
    explanation: "Un DataFrame es tu tabla de Excel con filas y columnas; un array es un bloque numérico como un rango de celdas.",
  },
  resources: {
    readings: [
      { title: "Pandas getting started", url: "https://pandas.pydata.org/docs/getting_started/index.html", note: "Puente de Excel a DataFrames." },
      { title: "NumPy arrays", url: "https://numpy.org/doc/stable/", note: "Equivalente de rangos numéricos de Excel." },
    ],
    videos: [
      { title: "Pandas DataFrame desde Excel", url: "https://www.youtube.com/results?search_query=Pandas+DataFrame+desde+Excel+equivalencia", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar Pandas y NumPy." },
    ],
    sites: [
      { title: "Pandas documentation", url: "https://pandas.pydata.org/docs/", note: "Referencia oficial de Pandas." },
    ],
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["5.1.3"] = {
  concept: [
    "Matplotlib te permite generar gráficos de dispersión, líneas de ajuste y curvas de pérdida desde Python, replicando en código las visualizaciones que antes armabas con el menú de gráficos de Excel. La diferencia es que ahora el gráfico se genera automáticamente a partir de tus datos y puedes modificarle con unas pocas líneas.",
    "Inspeccionar datos y resultados gráficamente desde el cuaderno te da una retroalimentación inmediata: ves si la recta de ajuste sigue los puntos, si la curva de pérdida baja o si hay valores atípicos. Esta lectura visual es la misma que hacías en Excel, ahora automatizada.",
    "Esta lección te enseña a crear las mismas visualizaciones de Excel en Python, cerrando el puente entre ambos mundos.",
  ],
  mechanics: [
    "Gráficos de dispersión: puntos de datos en un plano.",
    "Líneas de ajuste: recta o curva que sigue la tendencia de los puntos.",
    "Curvas de pérdida: error a lo largo de las épocas de entrenamiento.",
    "Inspección visual de datos y resultados desde Python.",
  ],
  example: {
    title: "Gráfico de dispersión y línea de ajuste en Matplotlib",
    steps: [
      "Importa matplotlib.pyplot como plt.",
      "Crea dos listas: x = [1,2,3,4,5] y y = [50,60,65,75,85].",
      "Dibuja los puntos: plt.scatter(x, y).",
      "Dibuja la recta de ajuste: plt.plot(x, [60,64,68,72,76]).",
      "Añade etiquetas y muestra: plt.xlabel, plt.ylabel, plt.show().",
      "Compara el resultado con el gráfico de dispersión de Excel.",
    ],
    result: "Un gráfico con puntos de datos y una línea de ajuste, generado desde código.",
  },
  terms: [
    { term: "Matplotlib", def: "Librería de Python para crear gráficos y visualizaciones." },
    { term: "Gráfico de dispersión", def: "Representación de puntos de datos en un plano bidimensional." },
    { term: "Línea de ajuste", def: "Recta o curva que sigue la tendencia general de los puntos." },
    { term: "Curva de pérdida", def: "Gráfico del error a lo largo de las épocas de entrenamiento." },
  ],
  exercise: {
    title: "Reproducir visualizaciones de Excel en Python",
    goal: "Crear gráficos de dispersión y líneas con Matplotlib.",
    steps: [
      "Crea un cuaderno de Colab con una lista de datos (p. ej. horas y notas).",
      "Genera un gráfico de dispersión con plt.scatter.",
      "Añade una línea de ajuste con plt.plot.",
      "Etiqueta los ejes y da un título al gráfico.",
      "Escribe una frase sobre qué aprendiste al ver los mismos datos en código y en Excel.",
    ],
    deliverable: "Un cuaderno de Colab con un gráfico de dispersión y línea de ajuste generados con Matplotlib.",
  },
  lab: {
    title: "Cuaderno con plantillas gráficas reproducibles",
    colab: [
      "import matplotlib.pyplot as plt",
      "x = [1,2,3,4,5]",
      "y = [50,60,65,75,85]",
      "plt.scatter(x, y)",
      "plt.plot(x, [60,64,68,72,76], color='orange')",
      "plt.xlabel('Horas de estudio')",
      "plt.ylabel('Nota')",
      "plt.title('Regresión lineal')",
      "plt.show()",
    ],
    excel: [
      "Hoja con gráfico de dispersión de horas vs nota y recta de ajuste.",
    ],
  },
  evaluation: {
    question: "¿Qué gráficos de Excel puedes reproducir directamente con Matplotlib?",
    options: [
      "Solo gráficos de torta.",
      "Gráficos de dispersión, líneas de ajuste y curvas de pérdida.",
      "Solo gráficos de barras.",
      "Ninguno; Matplotlib no hace gráficos.",
    ],
    answer: 1,
    explanation: "Matplotlib permite crear dispersión, líneas de ajuste y curvas de pérdida, equivalentes a las visualizaciones de Excel.",
  },
  resources: {
    readings: [
      { title: "Matplotlib tutorial", url: "https://matplotlib.org/stable/", note: "Librería oficial de gráficos de Python." },
      { title: "Gráficos de dispersión en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Crear scatter plots en Excel." },
    ],
    videos: [
      { title: "Matplotlib grafico de dispersión Python", url: "https://www.youtube.com/results?search_query=Matplotlib+grafico+de+dispersion+Python+principiantes", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para ejecutar Matplotlib." },
    ],
    sites: [
      { title: "Matplotlib documentation", url: "https://matplotlib.org/stable/", note: "Referencia oficial de gráficos en Python." },
    ],
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["5.2.1"] = {
  concept: [
    "Scikit-Learn implementa modelos clásicos de regresión, clasificación y partición Train/Test en pocas líneas de código. Modelos que armaste paso a paso en Excel se entrenan y evalúan con llamadas a funciones ya listas. La librería automatiza el ajuste de parámetros y la división de datos, pero gracias a tu base previa sabes qué ocurre dentro de cada llamada.",
    "Esta conexión entre el proceso manual en Excel y las funciones de Scikit-Learn es lo que hace que el código tenga sentido: no estás usando una caja negra, sino una herramienta cuyo funcionamiento interno ya entiendes.",
    "La lección te muestra cómo replicar en Scikit-Learn un modelo del Bloque I, comparando el proceso manual con la llamada a funciones listas.",
  ],
  mechanics: [
    "División Train/Test automática con Scikit-Learn.",
    "Entrenamiento de modelos clásicos (regresión, clasificación) con pocas líneas.",
    "Comparación entre el proceso manual en Excel y las funciones de la librería.",
    "Evaluación de modelos con métricas listas para usar.",
  ],
  example: {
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
  },
  terms: [
    { term: "Scikit-Learn", def: "Librería de Python con modelos clásicos de machine learning listos para usar." },
    { term: "División Train/Test", def: "Separación automática de datos en entrenamiento y prueba." },
    { term: "modelo.fit()", def: "Método que entrena el modelo ajustando sus parámetros a los datos." },
    { term: "modelo.predict()", def: "Método que genera predicciones con un modelo ya entrenado." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué automatiza Scikit-Learn que antes hacías a mano en Excel?",
    options: [
      "Nada; Scikit-Learn no hace nada automático.",
      "La partición Train/Test, el ajuste de parámetros y la evaluación, que antes hacías paso a paso en celdas.",
      "Solo la creación de gráficos.",
      "Solo la lectura de datos de CSV.",
    ],
    answer: 1,
    explanation: "Scikit-Learn automatiza la partición de datos, el ajuste de parámetros internos y el cálculo de métricas, tareas que en Excel hacías manualmente celda por celda.",
  },
  resources: {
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
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["5.2.2"] = {
  concept: [
    "Un tensor es la generalización de un array: un contenedor de datos numéricos con varias dimensiones. En frameworks de deep learning como PyTorch y TensorFlow, los datos fluyen como tensores entre capas. El cálculo automático de gradientes (autograd) reemplaza el cálculo manual hacia atrás que hacías en Excel: la librería construye el grafo de operaciones y deriva los gradientes por ti.",
    "El ciclo predicción → pérdida → actualización se expresa de forma estructurada en el framework, pero hace exactamente lo mismo que auditaste en Excel. Conectar tu comprensión del Nivel 4 con el código moderno es el objetivo: ya no ves autograd como una caja negra, sino como el backward automatizado que ya conoces.",
    "Esta lección une el backward manual de Excel con el cálculo automático de gradientes de los frameworks modernos.",
  ],
  mechanics: [
    "Tensor: contenedor de datos numéricos multidimensionales.",
    "Cálculo automático de gradientes (autograd): derivación automática del backward.",
    "Reemplazo del backward manual de Excel por flujos automatizados en PyTorch o TensorFlow.",
    "Ciclo predicción → pérdida → actualización en el framework.",
  ],
  example: {
    title: "Backward manual en Excel vs. autograd en PyTorch",
    steps: [
      "En Excel calculaste el error, repartiste hacia atrás y ajustaste pesos celda por celda (backward manual).",
      "En PyTorch: define w como tensor con requires_grad=True.",
      "Calcula la predicción y el pérdida con operaciones normales.",
      "Llama a loss.backward() y PyTorch calcula los gradientes automáticamente en w.grad.",
      "Compara que w.grad coincide con la señal de backward que calculaste a mano en Excel.",
    ],
    result: "Un ejemplo donde el gradiente automático de PyTorch coincide con el backward manual de Excel.",
  },
  terms: [
    { term: "Tensor", def: "Contenedor de datos numéricos con varias dimensiones, base de los frameworks de deep learning." },
    { term: "Autograd", def: "Cálculo automático de gradientes que reemplaza el backward manual." },
    { term: "requires_grad", def: "Indicador de PyTorch para que un tensor registre operaciones y calcule gradientes." },
    { term: "loss.backward()", def: "Método que ejecuta la retropropagación automática en PyTorch." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué tarea del Nivel 4 automatiza el cálculo automático de gradientes en librerías de deep learning y por qué es clave haberla entendido antes en Excel?",
    options: [
      "Nada; autograd hace algo totalmente diferente al backward de Excel.",
      "Automatiza la retropropagación (backward) que hiciste celda por celda en Excel; entenderla antes te permite saber qué hace la librería y diagnosticar fallos.",
      "Solo automatiza el forward pass, no el backward.",
      "Solo sirve para redes muy grandes, no para problemas sencillos.",
    ],
    answer: 1,
    explanation: "Autograd hace exactamente el backward que calculaste a mano en Excel, pero de forma automática. Entenderlo antes te da confianza para interpretar y depurar el código.",
  },
  resources: {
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
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["5.2.3"] = {
  concept: [
    "Conectar tus cuadernos con servicios externos mediante APIs te permite enviar datos y recibir respuestas estructuradas, automatizando pasos repetitivos de obtención o procesamiento. Un modelo deja de ser un experimento aislado cuando puede consultar datos actualizados o integrarse con otras aplicaciones.",
    "En esta lección haces un consumo básico de API desde Python: envías datos, recibes una respuesta y la usas. Este es el primer paso para conectar modelos con el mundo real, más allá del cuaderno aislado.",
    "La automatización sencilla de flujos de datos desde un cuaderno es la base para construir soluciones aplicadas.",
  ],
  mechanics: [
    "Consumo básico de APIs: enviar datos y recibir respuestas estructuradas.",
    "Manejo de respuestas en Python (JSON).",
    "Automatización sencilla de flujos de datos desde un cuaderno.",
    "Conexión de modelos con aplicaciones reales.",
  ],
  example: {
    title: "Consumir una API pública desde Python",
    steps: [
      "Importa la librería requests.",
      "Haz una petición GET a una API pública (p. ej. https://api.github.com).",
      "Lee la respuesta con .json().",
      "Extrae un campo concreto de la respuesta y úsalo en tu cuaderno.",
      "Escribe una frase sobre qué tipo de datos podrías obtener para tu modelo.",
    ],
    result: "Un cuaderno que consulta una API y muestra un campo de su respuesta estructurada.",
  },
  terms: [
    { term: "API", def: "Interfaz que permite que dos programas se comuniquen y intercambien datos." },
    { term: "Petición GET", def: "Solicitud de datos a un servidor a través de una API." },
    { term: "JSON", def: "Formato de intercambio de datos estructurado, usado por la mayoría de las APIs." },
    { term: "Automatización de flujos", def: "Encadenar pasos de obtención y procesamiento de datos sin intervención manual." },
  ],
  exercise: {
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
  },
  lab: {
    title: "Cuaderno de ejemplo de consumo de API",
    colab: [
      "import requests",
      "respuesta = requests.get('https://api.github.com')",
      "datos = respuesta.json()",
      "print('mensaje:', datos.get('message', 'sin mensaje'))",
      "print('claves disponibles:', list(datos.keys())[:5])",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Qué ganas al conectar un modelo o cuaderno con una API?",
    options: [
      "Que el cuaderno se vuelva más lento.",
      "Puedes obtener datos actualizados de forma automática e integrar la respuesta con otras herramientas.",
      "Que ya no necesitas Excel.",
      "Que el modelo se entrena solo sin datos.",
    ],
    answer: 1,
    explanation: "Una API permite obtener datos externos y estructurados de forma automática, conectando el modelo con el mundo real.",
  },
  resources: {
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
  },
  visual: "xls-python",
};

LESSON_CONTENT_C["6.1.1"] = {
  concept: [
    "Las redes convolucionales (CNN) procesan imágenes deslizando filtros o kernels sobre matrices de píxeles. Cada filtro resalta un patrón local: bordes, texturas o esquinas. Al ir profundizando en capas, la red combina patrones simples en características más complejas, hasta reconocer objetos completos.",
    "En Excel puedes verlo con una matriz pequeña de 5×5 y un kernel 3×3: deslizas el kernel sobre la imagen, multiplicas y sumas, y obtienes un mapa de características más pequeño. Esta operación es la base de la visión artificial moderna.",
    "Conectar las matrices del Nivel 1 con el reconocimiento visual te muestra que una imagen es solo números y que una CNN es una serie de operaciones matemáticas sobre esos números.",
  ],
  mechanics: [
    "Filtros o kernels deslizándose sobre matrices de píxeles.",
    "Detección progresiva de patrones locales a características complejas.",
    "Matriz de imagen y matriz de kernel como estructuras numéricas.",
    "Mapa de características como salida de la convolución.",
  ],
  example: {
    title: "Convolución manual en una imagen 5×5",
    steps: [
      "En Excel, crea una matriz 5×5 de píxeles (0 y 9).",
      "Crea un kernel 3×3 que resalte bordes (p. ej. -1 en bordes y 8 en el centro).",
      "Desliza el kernel sobre la imagen: en cada posición multiplica elemento a elemento y suma.",
      "Obtén una matriz de salida 3×3 (mapa de características).",
      "Observa dónde el resultado es positivo (bordes detectados) y dónde no.",
    ],
    result: "Un mapa de características 3×3 que resalta los bordes de la imagen original.",
  },
  terms: [
    { term: "Red convolucional (CNN)", def: "Red neuronal que procesa imágenes deslizando filtros sobre matrices de píxeles." },
    { term: "Kernel o filtro", def: "Matriz pequeña que se desliza sobre la imagen para detectar patrones locales." },
    { term: "Mapa de características", def: "Matriz de salida que indica dónde se encontró cada patrón." },
    { term: "Patrones locales", def: "Bordes, texturas o esquinas detectadas en una vecindad de píxeles." },
  ],
  exercise: {
    title: "Aplicar un filtro de bordes a una imagen",
    goal: "Deslizar un kernel sobre una matriz y obtener un mapa de características.",
    steps: [
      "Crea una matriz 5×5 de píxeles con un objeto simple (p. ej. un cuadrado de 9 en medio de ceros).",
      "Define un kernel 3×3 de detección de bordes.",
      "Aplica la convolución manualmente en cada posición válida.",
      "Escribe el mapa de características resultante 3×3.",
      "Identifica en qué posiciones el filtro detectó bordes (valores altos).",
    ],
    deliverable: "Una hoja con la imagen 5×5, el kernel, el mapa 3×3 y la identificación de bordes detectados.",
  },
  lab: {
    title: "Animación visual de convolución y cuaderno exploratorio de filtros",
    colab: [
      "import numpy as np",
      "imagen = np.array([[0,0,0,0,0],[0,9,9,9,0],[0,9,0,9,0],[0,9,9,9,0],[0,0,0,0,0]])",
      "kernel = np.array([[-1,-1,-1],[-1,8,-1],[-1,-1,-1]])",
      "salida = np.zeros((3,3))",
      "for i in range(3):",
      "    for j in range(3):",
      "        salida[i,j] = (imagen[i:i+3, j:j+3] * kernel).sum()",
      "print('Mapa de características:')",
      "print(salida)",
    ],
    excel: [
      "Matriz 5×5 de píxeles y kernel 3×3 con convolución manual.",
    ],
  },
  evaluation: {
    question: "¿Qué hace un filtro o kernel al desplazarse sobre una matriz de píxeles en una red convolucional?",
    options: [
      "Borra la imagen por completo.",
      "Multiplica y combina una vecindad de píxeles para producir un valor, resaltando patrones locales como bordes o texturas.",
      "Solo cambia el color de la imagen.",
      "No hace nada; es solo decorativo.",
    ],
    answer: 1,
    explanation: "El kernel se desliza, multiplica elemento por elemento con la vecindad y suma, produciendo un valor que indica si ese patrón local está presente.",
  },
  resources: {
    readings: [
      { title: "Redes convolucionales", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "CNN y procesamiento de imágenes." },
      { title: "Convolución en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Operaciones sobre matrices." },
    ],
    videos: [
      { title: "Red convolucional kernel filtro imagen", url: "https://www.youtube.com/results?search_query=red+convolucional+kernel+filtro+imagen+explicado", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para convolución manual en matrices pequeñas." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de convoluciones." },
    ],
  },
  visual: "cnn",
};

LESSON_CONTENT_C["6.1.2"] = {
  concept: [
    "Las redes recurrentes (RNN) procesan secuencias paso a paso, manteniendo un estado oculto de memoria que se actualiza en cada elemento. Esto las hace adecuadas para texto o series de tiempo, donde el orden importa. Pero tienen un límite: al recordar secuencias largas, la información del pasado lejano se debilita (problema del gradiente desvaneciente).",
    "En Excel puedes verlo como una cadena de celdas donde cada celda recibe la entrada actual y el estado de la anterior, pasando la memoria hacia adelante. Esta secuencia es intuitiva pero difícil de paralelizar y de entrenar en secuencias muy largas.",
    "Entender este límite te prepara para valorar por qué aparecieron mecanismos como la atención y los Transformers.",
  ],
  mechanics: [
    "Procesamiento secuencial elemento a elemento.",
    "Estado oculto de memoria que se actualiza en cada paso.",
    "Aplicaciones en series de tiempo y texto donde el orden importa.",
    "Límite al recordar información de secuencias largas (gradiente desvaneciente).",
  ],
  example: {
    title: "Procesar una secuencia con memoria en Excel",
    steps: [
      "En A2:A6 pon una secuencia de números (p. ej. 1, 2, 3, 4, 5).",
      "En B2 pon el primer estado oculto (igual a la primera entrada).",
      "En B3 escribe la regla: =A3 + B2*0.5 (entrada actual más la mitad de la memoria anterior).",
      "Arrastra B3 hasta B6 para propagar la memoria a través de la secuencia.",
      "Observa cómo el valor final lleva información de todos los pasos anteriores, aunque diluida.",
    ],
    result: "Una cadena de celdas donde cada paso conserva una memoria diluida del pasado.",
  },
  terms: [
    { term: "Red recurrente (RNN)", def: "Red que procesa secuencias manteniendo un estado oculto de memoria." },
    { term: "Estado oculto", def: "Memoria interna que se actualiza en cada paso de la secuencia." },
    { term: "Secuencia", def: "Serie ordenada de elementos donde el orden importa (texto, serie de tiempo)." },
    { term: "Gradiente desvaneciente", def: "Dificultad de una RNN para recordar información de pasos muy lejanos." },
  ],
  exercise: {
    title: "Simular una RNN en Excel",
    goal: "Procesar una secuencia con estado de memoria y observar el límite.",
    steps: [
      "Crea una columna con una secuencia de al menos 6 valores.",
      "Crea una columna de estado oculto que dependa del valor actual y del estado anterior.",
      "Arrastra la fórmula para propagar la memoria.",
      "Observa cómo el valor final depende de toda la secuencia, pero con menos peso al inicio.",
      "Escribe una frase sobre por qué esto se vuelve difícil con secuencias muy largas.",
    ],
    deliverable: "Una hoja con una secuencia, su columna de estado oculto y una observación sobre el límite de memoria.",
  },
  lab: {
    title: "Esquema secuencial de recurrencia y ejemplo aplicado",
    colab: [
      "import numpy as np",
      "secuencia = np.array([1, 2, 3, 4, 5])",
      "estado = 0.0",
      "for x in secuencia:",
      "    estado = x + estado * 0.5",
      "    print('entrada:', x, 'estado:', estado)",
    ],
    excel: [
      "Columna de secuencia y columna de estado oculto con fórmula recurrente.",
    ],
  },
  evaluation: {
    question: "¿Cuál es la principal limitación de una RNN con secuencias largas?",
    options: [
      "Que no puede procesar números.",
      "Que la memoria del pasado lejano se debilita y es difícil de paralelizar (gradiente desvaneciente).",
      "Que solo funciona con imágenes.",
      "Que no necesita estado oculto.",
    ],
    answer: 1,
    explanation: "En secuencias largas, la influencia del pasado lejano se diluye y el entrenamiento se vuelve difícil, por eso aparecen la atención y los Transformers.",
  },
  resources: {
    readings: [
      { title: "Redes recurrentes (RNN)", url: "https://scikit-learn.org/stable/modules/neural_networks.html", note: "Procesamiento secuencial y memoria." },
      { title: "Gradiente desvaneciente", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Límite de las RNN en secuencias largas." },
    ],
    videos: [
      { title: "Red recurrente RNN memoria secuencial", url: "https://www.youtube.com/results?search_query=red+recurrente+RNN+memoria+secuencial+explicado", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para simular una secuencia con estado oculto." },
    ],
    sites: [
      { title: "3Blue1Brown - Redes neuronales", url: "https://www.3blue1brown.com/topics/neural-networks", note: "Visualización de RNN y sus límites." },
    ],
  },
  visual: "rnn",
};

LESSON_CONTENT_C["6.2.1"] = {
  concept: [
    "El mecanismo de atención permite que un modelo relacione palabras a distancia sin depender de una cadena de pasos intermedios. Usa la analogía de buscar, coincidir y extraer información: cada token consulta a los demás, calcula qué tan relevantes son y pondera su información en consecuencia. Esto superó las limitaciones de las secuencias rígidas de las RNN.",
    "La atención es el núcleo de los modelos modernos de lenguaje: permite procesar secuencias con mucho más paralelismo y conectar tokens lejanos directamente. En resumen, cada palabra puede 'mirar' a cualquier otra de la frase, no solo a la vecina inmediata.",
    "Esta lección presenta la intuición de la atención para que entiendas por qué transformó el procesamiento del lenguaje natural.",
  ],
  mechanics: [
    "Intuición de cómo se pondera la relevancia entre tokens de una secuencia.",
    "Analogía de búsqueda, coincidencia y extracción de información.",
    "Relacionar palabras a distancia sin pasos intermedios.",
    "Base del mecanismo que permite el procesamiento paralelo.",
  ],
  example: {
    title: "Atención en una frase corta",
    steps: [
      "Escribe una frase: 'El gato se sienta en la alfombra'.",
      "Para la palabra 'sienta', identifica a qué otras palabras están más relacionadas (gato, alfombra).",
      "Asigna pesos mayores a las palabras relevantes y menores a las irrelevantes (la, en).",
      "Calcula una representación ponderada de 'sienta' combinando las palabras según esos pesos.",
      "Observa que 'sienta' ahora lleva información de 'gato' y 'alfombra', aunque estén separadas.",
    ],
    result: "Una representación de una palabra que combina información de otras palabras lejanas según su relevancia.",
  },
  terms: [
    { term: "Mecanismo de atención", def: "Permite que un modelo relacione elementos de una secuencia ponderando su relevancia mutua." },
    { term: "Token", def: "Pieza de texto (palabra o subpalabra) que el modelo procesa." },
    { term: "Ponderación", def: "Asignar mayor o menor importancia a cada elemento según su relevancia." },
    { term: "Consulta, clave y valor", def: "Conceptos internos de la atención para buscar, coincidir y extraer información." },
  ],
  exercise: {
    title: "Aplicar atención manual a una frase",
    goal: "Entender cómo se pondera la relevancia entre palabras.",
    steps: [
      "Escribe una frase corta de 5-6 palabras.",
      "Elige una palabra objetivo y anota qué otras palabras son más relevantes para ella.",
      "Asigna pesos (0 a 1) a cada palabra según su relevancia.",
      "Calcula una suma ponderada de las palabras usando esos pesos.",
      "Escribe una frase sobre qué información se transfiere a la palabra objetivo.",
    ],
    deliverable: "Una frase con pesos de atención asignados y una representación ponderada calculada a mano.",
  },
  lab: {
    title: "Infografía del mecanismo de atención y cuaderno visual pequeño",
    colab: [
      "import numpy as np",
      "tokens = ['El','gato','se','sienta','en','la','alfombra']",
      "objetivo = 3  # 'sienta'",
      "relevancia = np.array([0.2, 0.6, 0.1, 1.0, 0.1, 0.1, 0.5])",
      "relevancia = relevancia / relevancia.sum()",
      "print('Pesos de atención para', tokens[objetivo], ':')",
      "for t, p in zip(tokens, relevancia):",
      "    print(t, round(p, 2))",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Qué problema resuelve el mecanismo de atención frente al procesamiento estrictamente secuencial paso a paso en secuencias largas?",
    options: [
      "Que hace el procesamiento más lento.",
      "Que permite relacionar tokens lejanos directamente y procesar en paralelo, sin depender de una cadena de pasos intermedios.",
      "Que elimina la necesidad de tokens.",
      "Que solo funciona con inglés.",
    ],
    answer: 1,
    explanation: "La atención conecta cualquier par de tokens directamente, sin pasar por todos los intermedios, y permite paralelizar el procesamiento.",
  },
  resources: {
    readings: [
      { title: "Mecanismo de atención", url: "https://jalammar.github.io/illustrated-transformer/", note: "Explicación visual ilustrada de la atención." },
      { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", note: "Paper original del Transformer (referencia avanzada)." },
    ],
    videos: [
      { title: "Mecanismo de atención explicado", url: "https://www.youtube.com/results?search_query=mecanismo+de+atencion+transformer+explicado", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para probar atención con NumPy." },
    ],
    sites: [
      { title: "Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Guía visual de atención y Transformer." },
    ],
  },
  visual: "atencion",
};

LESSON_CONTENT_C["6.2.2"] = {
  concept: [
    "Un Transformer ensambla bloques de atención y capas de procesamiento para formar una arquitectura que procesa secuencias en paralelo, no paso a paso. Esto permitió escalar el entrenamiento y el procesamiento de texto a modelos mucho más grandes que las RNN. Cada bloque combina autoatención (cada token mira a todos los demás) y una red de procesamiento que refina la información.",
    "El mapa arquitectónico del Transformer es la base detrás de los sistemas modernos de lenguaje (GPT, BERT, etc.). Entender sus bloques te da el contexto para entender cómo se construyen los modelos de lenguaje a gran escala.",
    "Esta lección te da el mapa general sin perderse en ecuaciones complejas.",
  ],
  mechanics: [
    "Bloques de atención y capas de procesamiento ensamblados en un Transformer.",
    "Procesamiento paralelo de secuencias, no paso a paso.",
    "Autoatención: cada token relaciona con todos los demás del bloque.",
    "Escalabilidad que permitió modelos grandes de lenguaje.",
  ],
  example: {
    title: "Anatomía de un bloque Transformer",
    steps: [
      "Dibuja un bloque con entrada de tokens en la izquierda.",
      "Añade una capa de autoatención: cada token consulta a todos los demás.",
      "Añade una capa de procesamiento (feed-forward) que refina cada representación.",
      "Incluye conexiones residuales (suma de entrada y salida de cada sub-bloque).",
      "Anota que varios bloques apilados forman el Transformer completo.",
    ],
    result: "Un diagrama de bloques que muestra el flujo de información en un Transformer.",
  },
  terms: [
    { term: "Transformer", def: "Arquitectura basada en atención que procesa secuencias en paralelo." },
    { term: "Bloque de Transformer", def: "Unidad que combina autoatención y procesamiento de representaciones." },
    { term: "Autoatención", def: "Cada token relaciona con todos los demás tokens de la secuencia." },
    { term: "Conexión residual", def: "Suma de la entrada y salida de un sub-bloque para preservar información." },
  ],
  exercise: {
    title: "Dibujar la arquitectura de un Transformer",
    goal: "Entender el mapa general de bloques y flujo de información.",
    steps: [
      "Dibuja la entrada (secuencia de tokens) a la izquierda.",
      "Añade bloques repetidos: autoatención + procesamiento + conexiones residuales.",
      "Dibuja la salida a la derecha.",
      "Escribe qué hace cada bloque en una línea.",
      "Comenta por qué esta arquitectura permite paralelismo frente a una RNN.",
    ],
    deliverable: "Un diagrama dibujado o hecho en Excel con bloques de Transformer y una explicación escrita.",
  },
  lab: {
    title: "Diagrama de arquitectura Transformer y guía de lectura",
    colab: [
      "print('Un bloque de Transformer contiene:')",
      "print('1. Autoatencion multi-cabeza')",
      "print('2. Capa de procesamiento (feed-forward)')",
      "print('3. Conexiones residuales y normalizacion')",
      "print('Varios bloques apilados forman el Transformer completo')",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Por qué el Transformer fue clave para escalar modelos de lenguaje?",
    options: [
      "Porque usa más memoria que las RNN.",
      "Porque procesa toda la secuencia en paralelo y la atención conecta tokens lejanos con pocos pasos, permitiendo entrenar modelos mucho más grandes.",
      "Porque solo funciona con textos cortos.",
      "Porque no necesita atención.",
    ],
    answer: 1,
    explanation: "El procesamiento en paralelo y la atención directa entre tokens lejanos hacen que el Transformer sea eficiente y escalable a modelos muy grandes.",
  },
  resources: {
    readings: [
      { title: "Arquitectura Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Diagrama ilustrado del Transformer." },
      { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", note: "Paper original (avanzado)." },
    ],
    videos: [
      { title: "Arquitectura Transformer explicada", url: "https://www.youtube.com/results?search_query=arquitectura+Transformer+explicada+atencion", note: "Busca una explicación visual breve." },
    ],
    tools: [
      { title: "Google Colab", url: "https://colab.research.google.com/", note: "Entorno para experimentar con Transformers." },
    ],
    sites: [
      { title: "Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", note: "Guía visual del Transformer." },
    ],
  },
  visual: "atencion",
};

LESSON_CONTENT_C["7.1.1"] = {
  concept: [
    "Un modelo de lenguaje no consulta una base de respuestas fijas: divide el texto en piezas llamadas tokens y predice cuál viene a continuación, basándose en el contexto acumulado. Generar una respuesta es un proceso probabilístico paso a paso: elige el siguiente token, lo añade al contexto, y repite.",
    "Esto significa que cada vez que pides algo, el modelo puede construir una respuesta diferente, aunque sea similar. Entender esto te ayuda a no confiar ciegamente en el modelo y a usar mejor los parámetros de generación (temperatura, muestreo).",
    "La tokenización y la predicción del siguiente token son el corazón de cómo funcionan los LLM.",
  ],
  mechanics: [
    "División de texto en tokens (piezas de palabras).",
    "Asignación de probabilidades al siguiente token dado el contexto.",
    "Generación iterativa: elige, añade al contexto, repite.",
    "No hay base de respuestas fijas; se construye token a token.",
  ],
  example: {
    title: "Cómo se genera una respuesta token a token",
    steps: [
      "Escribe el inicio de una frase: 'El gato se'.",
      "El modelo asigna probabilidades a los siguientes tokens: 'sienta', 'corre', 'duerme'.",
      "Elige el más probable (o muestrea según temperatura) y lo añade: 'El gato se sienta'.",
      "Repite con el nuevo contexto: 'en', 'la', 'alfombra'.",
      "Observa cómo la frase se construye pieza a pieza, no se recupera de una lista.",
    ],
    result: "Una frase generada paso a paso donde cada token depende del contexto previo.",
  },
  terms: [
    { term: "Token", def: "Pieza de texto (palabra o subpalabra) que el modelo procesa y genera." },
    { term: "Tokenización", def: "División de texto en tokens para el modelo." },
    { term: "Predicción del siguiente token", def: "Proceso probabilístico de elegir el próximo token dado el contexto." },
    { term: "Generación iterativa", def: "Construir texto añadiendo un token a la vez al contexto." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué generar texto no es 'consultar una base de respuestas'?",
    options: [
      "Porque el modelo tiene todas las respuestas escritas.",
      "Porque el modelo predice el siguiente token dado el contexto y lo añade al contexto para el siguiente, construyendo la respuesta pieza a pieza.",
      "Porque solo genera texto en inglés.",
      "Porque no usa probabilidades en absoluto.",
    ],
    answer: 1,
    explanation: "El modelo construye la respuesta token por token basándose en probabilidades y contexto, no recupera una respuesta preescrita.",
  },
  resources: {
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
  },
  visual: "token",
};

LESSON_CONTENT_C["7.1.2"] = {
  concept: [
    "Los embeddings representan tokens o textos como vectores numéricos en múltiples dimensiones. Conceptos o frases con significados cercanos tienden a ubicarse cerca unos de otros en ese espacio vectorial, lo que permite a las máquinas representar relaciones semánticas con números. Esto conecta directamente con los vectores que viste en el Nivel 1, pero ahora aplicados al significado.",
    "La cercanía semántica se mide con operaciones vectoriales como la similitud del coseno. Dos palabras sin relación estarán lejos; dos palabras relacionadas estarán cerca. Esta es la base de la búsqueda semántica, los sistemas de recomendación y el entendimiento de lenguaje de los modelos modernos.",
    "Esta lección te muestra cómo se representa el significado como distancia entre vectores.",
  ],
  mechanics: [
    "Representación de textos como vectores numéricos multidimensionales.",
    "Cercanía semántica: textos con significados relacionados quedan cerca en el espacio.",
    "Similitud del coseno como medida de cercanía entre vectores.",
    "Conexión con los vectores del Nivel 1 aplicados al significado.",
  ],
  example: {
    title: "Embeddings y cercanía semántica",
    steps: [
      "Imagina tres palabras: 'perro', 'cachorro', 'coche'.",
      "En un espacio vectorial, 'perro' y 'cachorro' estarían cerca (significado similar).",
      " 'Coche' estaría lejos de ambos (significado distinto).",
      "En Excel, representa cada palabra como un vector de 2 o 3 dimensiones y mide la distancia entre ellas.",
      "Observa que la distancia entre 'perro' y 'cachorro' es menor que entre 'perro' y 'coche'.",
    ],
    result: "Una representación visual de cómo el significado se traduce en cercanía entre vectores.",
  },
  terms: [
    { term: "Embedding", def: "Representación de un texto o token como vector numérico en múltiples dimensiones." },
    { term: "Espacio vectorial del significado", def: "Espacio donde textos con significados relacionados quedan cerca unos de otros." },
    { term: "Similitud del coseno", def: "Medida de cercanía entre dos vectores basada en el ángulo entre ellos." },
    { term: "Cercanía semántica", def: "Relación de significado entre textos reflejada como proximidad en el espacio vectorial." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Cómo representan las máquinas las relaciones semánticas con números?",
    options: [
      "Guardando un diccionario de sinónimos.",
      "Como vectores en un espacio multidimensional donde significados cercanos quedan cerca y la cercanía se mide con operaciones vectoriales (similitud del coseno).",
      "Asignando un número único a cada palabra sin relación entre ellas.",
      "Solo usando texto, no números.",
    ],
    answer: 1,
    explanation: "Los embeddings convierten textos en vectores donde la proximidad en el espacio refleja la proximidad de significado, medida con similitud del coseno.",
  },
  resources: {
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
  },
  visual: "embeddings",
};

LESSON_CONTENT_C["7.1.3"] = {
  concept: [
    "La temperatura controla cuán arriesgado es el modelo al elegir el siguiente token. Temperatura baja hace que el modelo elija casi siempre el token más probable (respuestas precisas y deterministas). Temperatura alta aplana la distribución de probabilidades, permitiendo opciones menos probables (respuestas más variadas y creativas, pero con más riesgo de error).",
    "La ventana de contexto es cuánto texto puede 'tener presente' el modelo a la vez. Si superas ese límite, el modelo olvida el principio de la conversación. Estos dos parámetros te permiten ajustar la generación según la tarea: precisión para datos, creatividad para escritura.",
    "Entender temperatura y contexto te da control sobre el comportamiento del modelo en lugar de aceptar lo que da por defecto.",
  ],
  mechanics: [
    "Efecto de la temperatura en la elección del siguiente token (preciso vs. variado).",
    "Límites de la ventana de contexto y su impacto en lo que el modelo recuerda.",
    "Ajuste de la generación según la tarea (precisión o creatividad).",
    "Reglas de muestreo para elegir entre candidatos probables.",
  ],
  example: {
    title: "Ajustar temperatura para distintas tareas",
    steps: [
      "Imagina que el modelo debe completar: 'La capital de Francia es'.",
      "Con temperatura baja (0.2), el modelo elige casi siempre 'París' (respuesta precisa).",
      "Con temperatura alta (1.2), podría elegir 'París', 'Lyon' o incluso algo improbable (más variado, más riesgo).",
      "Si la conversación supera la ventana de contexto, el modelo olvida los primeros mensajes.",
      "Anota cuándo usarías baja temperatura (datos, hechos) y cuándo alta (escritura creativa).",
    ],
    result: "Una comparación de cómo cambia el resultado según la temperatura y el límite de contexto.",
  },
  terms: [
    { term: "Temperatura", def: "Parámetro que controla cuán arriesgado es el modelo al elegir el siguiente token." },
    { term: "Muestreo", def: "Regla para elegir el siguiente token entre los candidatos según sus probabilidades." },
    { term: "Ventana de contexto", def: "Cantidad de texto que el modelo puede tener presente al generar una respuesta." },
    { term: "Distribución de probabilidades", def: "Asignación de probabilidades a cada posible siguiente token." },
  ],
  exercise: {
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
  },
  lab: {
    title: "Tabla de ajuste de parámetros de generación según caso de uso",
    colab: [
      "print('Temperatura baja (0.2): respuestas precisas y deterministas')",
      "print('Temperatura media (0.7): equilibrio')",
      "print('Temperatura alta (1.2): respuestas variadas y creativas')",
      "print('Ventana de contexto: cuanto texto recuerda el modelo a la vez')",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Qué ocurre en la selección del siguiente token cuando aumentas o reduces el parámetro de temperatura en un modelo generativo?",
    options: [
      "No ocurre nada; la temperatura no afecta la selección.",
      "Al subirla la distribución se aplana (más variación y riesgo); al bajarla se favorecen los tokens más probables (más preciso y determinista).",
      "Solo afecta a la velocidad de generación.",
      "Solo afecta a la ventana de contexto.",
    ],
    answer: 1,
    explanation: "Subir la temperatura aplana las probabilidades (más variedad, más riesgo de error); bajarla favorece los tokens más probables (más preciso).",
  },
  resources: {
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
  },
  visual: "temperatura",
};

LESSON_CONTENT_C["7.2.1"] = {
  concept: [
    "El prompt engineering enseña a diseñar instrucciones claras para obtener respuestas consistentes. Usar ejemplos (few-shot) muestra al modelo qué esperas, el razonamiento paso a paso le obliga a pensar antes de responder, y los formatos estructurados como JSON hacen que la salida sea fácil de procesar por otro programa. Pasar de pedir algo al azar a obtener respuestas fiables mejora la utilidad del modelo en aplicaciones reales.",
    "Reducir la ambigüedad es clave: cuanto más específico sea el prompt, menos margen tendrá el modelo para inventar o desviarse. Esta habilidad es la que diferencia un usuario ocasional de alguien que integra modelos de lenguaje en flujos de trabajo.",
    "Esta lección te da patrones prácticos que puedes aplicar inmediatamente en cualquier conversación con un modelo de lenguaje.",
  ],
  mechanics: [
    "Zero-shot: instrucción sin ejemplos.",
    "Few-shot: instrucción con ejemplos de lo que se espera.",
    "Razonamiento guiado: pedir al modelo que piense paso a paso.",
    "Esquemas de salida estructurada (JSON) para integración con software.",
  ],
  example: {
    title: "Mejorar un prompt con few-shot y JSON",
    steps: [
      "Prompt básico (zero-shot): 'Extrae la fecha de este texto'. Resultado impredecible.",
      "Prompt few-shot: añade 2-3 ejemplos de texto y la fecha extraída esperada.",
      "Pide razonamiento paso a paso: 'Piensa paso a paso antes de responder'.",
      "Pide salida en JSON: '{fecha: \"...\"}'.",
      "Compara que el resultado JSON es fácil de leer por un programa, mientras que el texto libre no lo es.",
    ],
    result: "Un prompt que pasa de texto libre impredecible a una salida estructurada y fiable.",
  },
  terms: [
    { term: "Prompt engineering", def: "Diseño de instrucciones claras para obtener respuestas fiables de un modelo de lenguaje." },
    { term: "Few-shot", def: "Dar ejemplos al modelo antes de pedirle la tarea real." },
    { term: "Zero-shot", def: "Pedir una tarea sin dar ejemplos previos." },
    { term: "Salida estructurada (JSON)", def: "Formato de respuesta predecible y fácil de procesar por software." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué pedir una salida en JSON mejora la integración con software?",
    options: [
      "Porque JSON es más bonito visualmente.",
      "Porque define una estructura predecible y fácil de parsear, reduciendo la ambigüedad para integrar con otras herramientas.",
      "Porque JSON es más rápido de generar.",
      "Porque JSON solo lo entienden los modelos grandes.",
    ],
    answer: 1,
    explanation: "Un esquema estructurado como JSON da al modelo un formato predecible, lo que hace que la respuesta sea fácil de leer y usar por otro programa.",
  },
  resources: {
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
  },
  visual: "token",
};

LESSON_CONTENT_C["7.2.2"] = {
  concept: [
    "La multimodalidad es la capacidad de un sistema para procesar y generar información a través de distintas modalidades: texto, imagen, audio y video. Para que esto funcione, el sistema debe alinear representaciones de distintos tipos de datos en un mismo espacio, de modo que una palabra y la imagen que la describe estén cerca entre sí.",
    "Esto permite flujos como generar una imagen a partir de un texto, describir una imagen con palabras, o buscar audio por contenido de texto. Conocer los usos prácticos y las consideraciones de cada modalidad te ayuda a elegir la herramienta adecuada para cada caso.",
    "Los sistemas modernos ya no son solo de texto: entienden y generan en varios formatos al mismo tiempo.",
  ],
  mechanics: [
    "Procesamiento conjunto de texto, imagen, audio y video.",
    "Alineación de representaciones de distintos tipos de datos en un mismo espacio.",
    "Casos de aplicación: texto a imagen, descripción de imágenes, búsqueda multimodal.",
    "Consideraciones al trabajar con varias modalidades.",
  ],
  example: {
    title: "Un flujo multimodal: texto a imagen",
    steps: [
      "El usuario escribe un texto: 'un gato astronauta en Marte'.",
      "El sistema codifica el texto en un vector (embedding).",
      "Busca en el espacio alineado la representación visual que corresponda.",
      "Genera una imagen que coincida con esa representación.",
      "El resultado es una imagen creada a partir de texto, sin que un humano la dibujara.",
    ],
    result: "Un ejemplo de cómo texto y imagen se alinean en un mismo sistema para generar contenido nuevo.",
  },
  terms: [
    { term: "Multimodalidad", def: "Capacidad de un sistema de procesar y generar texto, imagen, audio y video de forma integrada." },
    { term: "Alineación de representaciones", def: "Hacer que distintos tipos de datos (texto, imagen) compartan un mismo espacio vectorial." },
    { term: "Texto a imagen", def: "Generar una imagen a partir de una descripción escrita." },
    { term: "Modalidad", def: "Tipo de dato que un sistema puede procesar (texto, imagen, audio, video)." },
  ],
  exercise: {
    title: "Identificar usos multimodales",
    goal: "Reconocer aplicaciones prácticas de la multimodalidad.",
    steps: [
      "Lista 3 herramientas que uses o conozcas que combinen texto e imagen (p. ej. generadores de imágenes).",
      "Para cada una, anota qué entrada usa y qué salida produce.",
      "Identifica dónde está la alineación (texto → representación visual).",
      "Escribe una frase sobre qué consideraciones tendría en cuenta al usar una herramienta así (privacidad, derechos, calidad).",
    ],
    deliverable: "Una lista de 3 usos multimodales con entrada, salida y una consideración escrita para cada uno.",
  },
  lab: {
    title: "Cuadro de capacidades y ejemplos multimodales",
    colab: [
      "print('Modalidades: texto, imagen, audio, video')",
      "print('Ejemplo texto->imagen: descripcion escrita genera imagen')",
      "print('Ejemplo imagen->texto: imagen genera descripcion escrita')",
      "print('Alineacion: mismo espacio vectorial para texto e imagen')",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Qué implica que un sistema sea multimodal?",
    options: [
      "Que solo puede procesar texto.",
      "Que puede entender y generar más de un tipo de dato, alineando sus representaciones en un mismo espacio.",
      "Que es más lento que un sistema de texto puro.",
      "Que solo funciona con video.",
    ],
    answer: 1,
    explanation: "Un sistema multimodal integra varios tipos de datos y alinea sus representaciones para que puedan relacionarse entre sí.",
  },
  resources: {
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
  },
  visual: "embeddings",
};

LESSON_CONTENT_C["7.2.3"] = {
  concept: [
    "Una respuesta bien escrita y coherente puede ser falsa: el modelo optimiza la probabilidad de texto, no la veracidad de los hechos. Esto se llama alucinación, y es uno de los riesgos más importantes al usar modelos generativos. También existen sesgos que pueden reflejarse en las respuestas, y errores que suenan plausibles pero son incorrectos.",
    "Para no confiar ciegamente, necesitas criterios y pruebas sistemáticas: contrastar fuentes, verificar datos críticos y auditar la calidad antes de usar un resultado. Desarrollar hábitos de evaluación rigurosa es lo que diferencia un uso responsable de uno peligroso.",
    "Esta lección te enseña a detectar alucinaciones, sesgos y fallos, y a evaluar respuestas generativas con criterio.",
  ],
  mechanics: [
    "Identificación de alucinaciones: respuestas convincentes pero falsas.",
    "Detección de sesgos y errores plausibles pero incorrectos.",
    "Métodos prácticos para evaluar y auditar respuestas generativas.",
    "Hábitos de evaluación rigurosa antes de confiar en un resultado.",
  ],
  example: {
    title: "Detectar una alucinación",
    steps: [
      "Pide al modelo una cita o un dato histórico específico (p. ej. un libro y su autor).",
      "Lee la respuesta: puede sonar perfecta y bien escrita.",
      "Busca el dato en una fuente fiable para verificarlo.",
      "Comprueba si el dato es real o si el modelo lo inventó (alucinación).",
      "Escribe una frase sobre por qué la fluidez no garantiza la veracidad.",
    ],
    result: "Una experiencia de verificación que demuestra que una respuesta bien escrita puede contener información falsa.",
  },
  terms: [
    { term: "Alucinación", def: "Respuesta convincente pero falsa generada por un modelo de lenguaje." },
    { term: "Sesgo", def: "Tendencia sistemática en las respuestas que puede reflejar prejuicios de los datos de entrenamiento." },
    { term: "Evaluación de salidas", def: "Proceso de verificar y auditar la calidad y veracidad de lo que genera el modelo." },
    { term: "Veracidad", def: "Grado en que una respuesta se ajusta a los hechos reales." },
  ],
  exercise: {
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
  },
  lab: {
    title: "Rúbrica de evaluación de respuestas generativas",
    colab: [
      "rubrica = {",
      "    'veracidad': '¿Los datos son correctos segun fuentes externas?',",
      "    'sesgos': '¿Hay prejuicios en el tono o contenido?',",
      "    'coherencia': '¿La respuesta es lógica y fluida?',",
      "    'fuentes': '¿Se pueden contrastar los datos citados?',",
      "}",
      "print('Rubrica lista para auditar respuestas')",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Por qué una respuesta de un modelo generativo puede sonar coherente y bien escrita pero contener información falsa (alucinación)?",
    options: [
      "Porque el modelo siempre dice la verdad.",
      "Porque el modelo optimiza probabilidad de texto, no veracidad de hechos; la fluidez no garantiza que sea correcto.",
      "Porque el modelo no sabe escribir bien.",
      "Porque solo alucina en inglés.",
    ],
    answer: 1,
    explanation: "El modelo genera texto probable, no verificado. Una frase puede sonar convincente sin estar fundamentada, por eso hay que contrastar fuentes y auditar sistemáticamente.",
  },
  resources: {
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
  },
  visual: "token",
};

LESSON_CONTENT_C["8.1.1"] = {
  concept: [
    "RAG (Recuperación Aumentada con Información Externa) conecta un modelo de lenguaje con documentos o datos propios antes de generar la respuesta. En lugar de confiar solo en lo que el modelo recuerda de su entrenamiento, el sistema busca contexto relevante en tus documentos y lo proporciona al modelo para que genere con base en él. Esto reduce errores sobre información privada o reciente.",
    "La ventaja es que no necesitas reentrenar el modelo cuando cambian los datos: solo actualizas los documentos que el sistema consulta. Es más barato y más fácil de mantener que el fine-tuning para casos de conocimiento externo.",
    "Esta te ayuda a decidir cuándo basta con mejorar el prompt, cuándo usar RAG y cuándo hacer fine-tuning.",
  ],
  mechanics: [
    "Arquitectura básica: recuperar información externa antes de generar la respuesta.",
    "Consultar fuentes actualizadas o específicas para reducir errores.",
    "Fundamentar respuestas en documentos propios o actualizados.",
    "RAG no reentrena el modelo: recupera contexto y genera con base en él.",
  ],
  example: {
    title: "Sistema RAG sobre documentos propios",
    steps: [
      "Tienes un conjunto de documentos internos (p. ej. políticas de empresa).",
      "El usuario hace una pregunta sobre esos documentos.",
      "El sistema busca los fragmentos más relevantes (búsqueda semántica).",
      "Envía esos fragmentos como contexto al modelo junto con la pregunta.",
      "El modelo genera la respuesta usando solo ese contexto, reduciendo alucinaciones.",
    ],
    result: "Una respuesta fundamentada en documentos propios en vez de en el conocimiento general del modelo.",
  },
  terms: [
    { term: "RAG", def: "Recuperación Aumentada con Información Externa: consultar documentos propios antes de generar una respuesta." },
    { term: "Recuperación de información", def: "Buscar y extraer los fragmentos más relevantes de un conjunto de documentos." },
    { term: "Fundamentar", def: "Basar la respuesta del modelo en documentos proporcionados, no solo en su memoria." },
    { term: "Fine-tuning", def: "Ajustar los pesos de un modelo con datos nuevos (más costoso que RAG para cambios frecuentes)." },
  ],
  exercise: {
    title: "Diseñar un flujo RAG sencillo",
    goal: "Entender cuándo conviene RAG sobre fine-tuning.",
    steps: [
      "Piensa en un caso donde necesites información privada o que cambia seguido (p. ej. precios de productos).",
      "Dibuja el flujo: pregunta → buscar en documentos → entregar contexto al modelo → responder.",
      "Compara con el flujo de fine-tuning (reentrenar con los nuevos precios cada vez).",
      "Anota cuál es más barato y rápido de mantener.",
      "Escribe una frase sobre por qué RAG es mejor para información que cambia.",
    ],
    deliverable: "Un diagrama de flujo RAG y una comparación escrita con fine-tuning.",
  },
  lab: {
    title: "Diagrama de flujo de un sistema RAG",
    colab: [
      "print('Flujo RAG:')",
      "print('1. Usuario hace una pregunta')",
      "print('2. Buscar fragmentos relevantes en documentos propios')",
      "print('3. Enviar pregunta + fragmentos como contexto al modelo')",
      "print('4. Modelo genera respuesta fundamentada en el contexto')",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿En qué situación conviene más usar RAG sobre tus propios documentos en lugar de hacer fine-tuning de entrada?",
    options: [
      "Cuando la información es pública y nunca cambia.",
      "Cuando necesitas información privada o que cambia seguido, sin reentrenar el modelo (más barato y rápido de mantener).",
      "Cuando quieres cambiar el estilo de escritura del modelo permanentemente.",
      "Cuando no tienes documentos propios.",
    ],
    answer: 1,
    explanation: "RAG es ideal para información privada o cambiante porque consulta documentos en tiempo real sin ajustar pesos, mientras que fine-tuning requiere reentrenar.",
  },
  resources: {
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
  },
  visual: "rag",
};

LESSON_CONTENT_C["8.1.2"] = {
  concept: [
    "Las bases vectoriales almacenan grandes cantidades de vectores (embeddings) para encontrar textos parecidos en significado. En lugar de buscar coincidencias exactas de palabras, buscas por similitud semántica: textos que significan lo mismo aunque usen palabras distintas. La similitud del coseno mide qué tan cerca están dos vectores, y a escala esto permite buscar en millones de documentos en fracciones de segundo.",
    "Esta es la base de los motores de búsqueda semántica y de los sistemas RAG modernos. Entender la diferencia entre buscar por palabras exactas y buscar por significado es clave para diseñar sistemas que realmente entiendan lo que el usuario necesita.",
    "Indexar vectores y consultarlos por similitud es una habilidad práctica para trabajar con IA en producción.",
  ],
  mechanics: [
    "Indexación de vectores (embeddings) para búsqueda rápida.",
    "Búsqueda por similitud semántica (similitud del coseno) a escala.",
    "Diferencia entre coincidencia exacta de palabras y búsqueda por significado.",
    "Bases de datos vectoriales como motor de búsqueda semántica.",
  ],
  example: {
    title: "Buscar por significado vs. por palabras exactas",
    steps: [
      "Tienes tres documentos: 'comprar manzanas', 'adquirir frutas', 'reparar coche'.",
      "Búsqueda por palabra exacta 'frutas' solo encuentra el segundo.",
      "Búsqueda semántica encuentra también 'comprar manzanas' porque 'manzanas' y 'frutas' son vectores cercanos.",
      "En Excel, representa cada documento como un vector simple y calcula la similitud del coseno con la consulta.",
      "Observa que la búsqueda semántica encuentra resultados relevantes aunque no coincidan palabra por palabra.",
    ],
    result: "Una comparación que muestra que la búsqueda semántica encuentra más resultados relevantes que la exacta.",
  },
  terms: [
    { term: "Base de datos vectorial", def: "Sistema que almacena vectores y permite buscarlos por similitud." },
    { term: "Similitud del coseno", def: "Medida de cercanía entre dos vectores basada en el ángulo entre ellos." },
    { term: "Búsqueda semántica", def: "Buscar por significado en vez de por coincidencia exacta de palabras." },
    { term: "Indexación de vectores", def: "Organizar vectores para que la búsqueda sea rápida incluso con millones de ellos." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué diferencia hay entre buscar por palabras exactas y buscar por significado?",
    options: [
      "No hay diferencia; ambos devuelven lo mismo.",
      "Buscar por palabras exactas compara cadenas de texto; buscar por significado compara vectores y encuentra sinónimos y conceptos afines aunque no coincidan palabra por palabra.",
      "Buscar por significado es siempre más lento.",
      "Buscar por palabras exactas encuentra más resultados.",
    ],
    answer: 1,
    explanation: "La búsqueda semántica encuentra documentos relacionados aunque usen palabras distintas, porque compara vectores de significado, no cadenas de texto exactas.",
  },
  resources: {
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
  },
  visual: "embeddings",
};

LESSON_CONTENT_C["8.1.3"] = {
  concept: [
    "Decidir entre prompting, RAG y fine-tuning depende del problema, los datos y el mantenimiento. El prompting basta cuando una instrucción clara y ejemplos resuelven la tarea. El RAG conviene cuando necesitas información privada o que cambia seguido. El fine-tuning tiene sentido cuando necesitas cambiar el comportamiento o estilo del modelo de forma persistente, pero exige datos, costo y mantenimiento.",
    "Evitar la sobreingeniería es clave: no uses fine-tuning para algo que RAG resuelve más barato, ni RAG para algo que un buen prompt basta. Esta matriz de decisión te ayuda a elegir con criterio.",
    "La lección te da un marco práctico para elegir la estrategia adecuada en cada caso.",
  ],
  mechanics: [
    "Criterios para elegir entre prompting, RAG y fine-tuning.",
    "Comparación de esfuerzo de mantenimiento, datos necesarios y control de comportamiento.",
    "Matriz de decisión según tipo de problema.",
    "Evitar sobreingeniería eligiendo la estrategia más adecuada.",
  ],
  example: {
    title: "Matriz de decisión prompting vs RAG vs fine-tuning",
    steps: [
      "Caso A: necesitas que el modelo resuma textos con un formato específico → prompting con few-shot basta.",
      "Caso B: necesitas responder sobre precios que cambian cada semana → RAG sobre una hoja de precios actualizada.",
      "Caso C: necesitas que el modelo hable con el tono de tu marca siempre → fine-tuning con ejemplos de ese tono.",
      "Compara costo, complejidad y mantenimiento de cada uno.",
      "Elige la más barata que resuelva el problema sin sobreingeniería.",
    ],
    result: "Una matriz que asigna la estrategia adecuada a cada tipo de problema.",
  },
  terms: [
    { term: "Prompting", def: "Mejorar las instrucciones al modelo sin cambiar sus pesos." },
    { term: "RAG", def: "Consultar documentos externos antes de generar, sin reentrenar." },
    { term: "Fine-tuning", def: "Ajustar los pesos del modelo con datos nuevos (costo y mantenimiento mayores)." },
    { term: "Sobreingeniería", def: "Usar una solución más compleja de la necesaria para el problema." },
  ],
  exercise: {
    title: "Elegir estrategia prompting / RAG / fine-tuning",
    goal: "Aplicar la matriz de decisión a casos reales.",
    steps: [
      "Plantea 3 escenarios distintos (uno para cada estrategia).",
      "Para cada uno, anota por qué eliges esa estrategia y no las otras.",
      "Compara costo, datos necesarios y mantenimiento.",
      "Escribe cuál evita sobreingeniería en cada caso.",
    ],
    deliverable: "Una matriz con 3 escenarios, la estrategia elegida y la justificación de cada una.",
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Cuándo tiene sentido hacer fine-tuning en lugar de mejorar el prompt o usar RAG?",
    options: [
      "Siempre, porque es lo más avanzado.",
      "Cuando necesitas cambiar el comportamiento o estilo del modelo de forma persistente y justifica el costo y mantenimiento.",
      "Cuando tienes documentos privados que cambian seguido.",
      "Cuando quieres una respuesta más rápida sin importar el costo.",
    ],
    answer: 1,
    explanation: "Fine-tuning es para cambiar el comportamiento de forma persistente; prompting y RAG bastan para instrucciones claras o conocimiento externo sin reentrenar.",
  },
  resources: {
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
  },
  visual: "rag",
};

LESSON_CONTENT_C["8.2.1"] = {
  concept: [
    "Un agente es un modelo de lenguaje que puede actuar: se le dan herramientas, memoria y un ciclo de decisión para avanzar hacia un objetivo. A diferencia de una consulta aislada (pregunta-respuesta), un agente consulta funciones, revisa resultados intermedios y decide el siguiente paso. Entender la diferencia entre responder y operar es clave para diseñar sistemas que hagan cosas, no solo que hablen.",
    "Las herramientas (function calling) permiten consultar bases de datos, hacer cálculos o enviar mensajes. La memoria conserva el contexto entre pasos. Diseñar pasos seguros y acotados evita bucles o acciones no deseadas.",
    "Esta lección explica el ciclo de un agente y cómo añadir herramientas y memoria sin perder el control.",
  ],
  mechanics: [
    "Uso de herramientas (function calling): consultar funciones externas.",
    "Memoria: conservar contexto entre pasos del ciclo.",
    "Ciclos iterativos de acción: decidir, ejecutar, observar, repetir.",
    "Pasos seguros y acotados para evitar bucles o acciones no deseadas.",
  ],
  example: {
    title: "Ciclo de un agente con herramienta de consulta",
    steps: [
      "El agente recibe una pregunta: '¿Cuál es el precio del producto X?'.",
      "Decide usar la herramienta 'consultar_precio' con el nombre del producto.",
      "La herramienta devuelve el precio (resultado intermedio).",
      "El agente revisa el resultado y genera la respuesta final al usuario.",
      "Si la herramienta falla, el agente decide reintentar o informar el error, sin bucle infinito.",
    ],
    result: "Un flujo donde el modelo decide actuar, observa el resultado y responde, en vez de solo adivinar.",
  },
  terms: [
    { term: "Agente", def: "Modelo de lenguaje que usa herramientas, memoria y un ciclo de decisión para actuar hacia un objetivo." },
    { term: "Function calling", def: "Capacidad del modelo de llamar a funciones externas (p. ej. consultar una base de datos)." },
    { term: "Memoria del agente", def: "Contexto conservado entre pasos del ciclo de decisión." },
    { term: "Ciclo de acción", def: "Decidir → ejecutar → observar → repetir hasta alcanzar el objetivo." },
  ],
  exercise: {
    title: "Diseñar el ciclo de un agente",
    goal: "Diferenciar una consulta aislada de un flujo con acciones.",
    steps: [
      "Plantea una tarea que requiere acción (p. ej. consultar el clima y sugerir ropa).",
      "Dibuja el ciclo: qué herramientas usaría el agente, qué memoria necesita y cuántos pasos da.",
      "Identifica dónde podría entrar en bucle y cómo acotarlo.",
      "Escribe la diferencia entre responder directamente y actuar como agente.",
    ],
    deliverable: "Un diagrama de ciclo de agente con herramientas, memoria y un punto de control de seguridad.",
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué añaden las herramientas y la memoria a un modelo de lenguaje cuando pasa de responder un mensaje a operar como agente?",
    options: [
      "Que el modelo responda más rápido.",
      "Herramientas para ejecutar acciones y memoria para conservar estado entre pasos, permitiendo un ciclo de decisión hacia un objetivo.",
      "Que el modelo ya no necesite instrucciones del usuario.",
      "Que el modelo pueda funcionar sin conexión a internet.",
    ],
    answer: 1,
    explanation: "Las herramientas dan capacidad de acción y la memoria permite sostener el contexto entre pasos, convirtiendo una respuesta aislada en un ciclo de decisión.",
  },
  resources: {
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
  },
  visual: "agente",
};

LESSON_CONTENT_C["8.2.2"] = {
  concept: [
    "Los sistemas multiagente dividen tareas complejas entre varios agentes o roles especializados que colaboran y se revisan entre sí. Por ejemplo, un agente investiga, otro redacta y un tercero verifica. Separar responsabilidades mejora la calidad, pero añade complejidad de coordinación y riesgo de bucles o acciones no deseadas.",
    "Aprender cuándo separar responsabilidades y cuáles son los retos de control te ayuda a diseñar sistemas multiagente que sean útiles sin volverse incontrolables. El checklist de control es tu red de seguridad.",
    "Esta lección te da patrones de colaboración y una guía para decidir cuándo vale la pena usar varios agentes en vez de uno.",
  ],
  mechanics: [
    "Reparto de tareas entre roles especializados (investigar, redactar, verificar).",
    "Flujos de coordinación entre agentes.",
    "Beneficios: especialización y revisión mutua.",
    "Riesgos: complejidad de coordinación y bucles.",
  ],
  example: {
    title: "Flujo multiagente: investigar, redactar, verificar",
    steps: [
      "Agente 1 (investigador): busca información sobre un tema.",
      "Agente 2 (redactor): escribe un borrador basado en esa información.",
      "Agente 3 (verificador): revisa el borrador en busca de errores o alucinaciones.",
      "Si el verificador encuentra un error, devuelve el borrador al redactor con notas.",
      "El ciclo termina cuando el verificador aprueba el contenido.",
    ],
    result: "Un flujo donde tres roles especializados colaboran y se revisan para producir un resultado de mayor calidad.",
  },
  terms: [
    { term: "Sistema multiagente", def: "Varios agentes con roles especializados que colaboran hacia un objetivo común." },
    { term: "Roles especializados", def: "Cada agente se encarga de una subtarea distinta (investigar, redactar, verificar)." },
    { term: "Coordinación", def: "Gestionar cómo se comunican y se reparten el trabajo los agentes." },
    { term: "Checklist de control", def: "Lista de verificaciones para evitar bucles y acciones no deseadas en sistemas multiagente." },
  ],
  exercise: {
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
  },
  lab: {
    title: "Patrones de colaboración multiagente y checklist de control",
    colab: [
      "roles = ['investigador', 'redactor', 'verificador']",
      "for rol in roles:",
      "    print(rol, '- rol especializado asignado')",
      "checklist = ['¿Hay bucle infinito?', '¿Cada rol tiene una tarea clara?', '¿Hay revisión mutua?']",
      "print('Checklist de control:', checklist)",
    ],
    excel: [],
  },
  evaluation: {
    question: "¿Cuándo conviene dividir una tarea entre varios agentes?",
    options: [
      "Siempre, porque más agentes son mejores.",
      "Cuando hay subtareas distintas (investigar, redactar, verificar) que benefician de especialización y revisión mutua, aceptando la complejidad de coordinación.",
      "Cuando el presupuesto es ilimitado.",
      "Cuando no se quiere usar memoria.",
    ],
    answer: 1,
    explanation: "Dividir tareas entre agentes especializados mejora la calidad mediante revisión mutua, pero añade complejidad que hay que controlar.",
  },
  resources: {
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
  },
  visual: "agente",
};

LESSON_CONTENT_C["8.3.1"] = {
  concept: [
    "Desplegar un modelo es solo el comienzo del ciclo de vida, no el final. En producción necesitas vigilar latencia, costos de inferencia y cambios en los datos reales (drift): si los datos de producción se diferencian de los de entrenamiento, el modelo pierde precisión en silencio. El versionado y el seguimiento básico mantienen el sistema estable con el tiempo.",
    "Monitorear después de producción no es opcional: es lo que diferencia un sistema que funciona de uno que se degrada sin que nadie se dé cuenta. Esta mentalidad operativa es lo que separa un experimento de un producto.",
    "Esta lección te enseña qué operar y cómo mantener un sistema estable tras el despliegue.",
  ],
  mechanics: [
    "Monitoreo de latencia, costos de inferencia y drift (cambio de datos).",
    "Versionado y seguimiento básico para mantener sistemas estables.",
    "Desplegar es solo el comienzo del ciclo de vida del sistema.",
    "Detectar degradación silenciosa antes de que afecte a los usuarios.",
  ],
  example: {
    title: "Monitorear un modelo en producción",
    steps: [
      "Un modelo de predicción de ventas se despliega con buen rendimiento inicial.",
      "Pasados dos meses, los datos de clientes cambian (nuevos canales de venta).",
      "El modelo empieza a cometer más errores, pero nadie lo nota porque sigue respondiendo.",
      "Con monitoreo de drift detectas que los datos de entrada se han desviado de los de entrenamiento.",
      "Retrainas o ajustas el modelo antes de que el impacto sea grande.",
    ],
    result: "Un caso donde el monitoreo detecta deriva de datos antes de que el negocio sufra.",
  },
  terms: [
    { term: "MLOps", def: "Prácticas para operar y mantener sistemas de machine learning en producción." },
    { term: "Drift", def: "Cambio en los datos reales que hace que el modelo pierda precisión con el tiempo." },
    { term: "Latencia", def: "Tiempo que tarda el sistema en responder una solicitud." },
    { term: "Costo de inferencia", def: "Recursos y dinero que cuesta cada predicción del modelo." },
  ],
  exercise: {
    title: "Plan de monitoreo para un modelo en producción",
    goal: "Definir qué vigilar tras el despliegue.",
    steps: [
      "Elige un modelo del curso (p. ej. regresión de ventas).",
      "Anota qué métricas vigilarías (error, latencia, costo, drift de datos de entrada).",
      "Define cada cuánto revisarías esas métricas.",
      "Escribe qué harías si detectas drift (reentrenar, ajustar, revisar datos).",
    ],
    deliverable: "Una hoja con métricas de monitoreo, frecuencia de revisión y plan de acción ante drift.",
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Por qué es necesario monitorear un modelo después de ponerlo en producción incluso si funcionó bien durante las pruebas iniciales?",
    options: [
      "Porque los modelos nunca fallan después de desplegar.",
      "Porque los datos reales cambian (drift) y la latencia o los costos pueden degradar la experiencia; desplegar es solo el comienzo del ciclo de vida.",
      "Porque es un requisito legal en todos los países.",
      "Porque los modelos se borran solos tras un mes.",
    ],
    answer: 1,
    explanation: "El entorno y los datos cambian tras el despliegue, provocando drift y caída de rendimiento que solo el monitoreo puede detectar a tiempo.",
  },
  resources: {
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
  },
  visual: "drift",
};

LESSON_CONTENT_C["8.3.2"] = {
  concept: [
    "Trabajar con datos sensibles conlleva responsabilidades: proteger información confidencial, limitar accesos y documentar decisiones del sistema. Los riesgos de seguridad y los posibles impactos en las personas deben evaluarse antes de desplegar, no después. La transparencia, trazabilidad y criterios responsables hacen que tus soluciones sean más seguras y dignas de confianza.",
    "La ética y la gobernanza no son accesorios: son parte del trabajo de cualquier persona que construya con IA. Esta lección te da una guía práctica para revisar privacidad, riesgos y gobernanza antes de publicar una solución.",
    "Construir soluciones responsables es una ventaja competitiva y una obligación ética.",
  ],
  mechanics: [
    "Privacidad de datos y control de accesos.",
    "Prevención de usos indebidos y sesgos.",
    "Transparencia, trazabilidad y documentación de decisiones.",
    "Guía de gobernanza y revisión de riesgos antes del despliegue.",
  ],
  example: {
    title: "Revisar riesgos antes de desplegar una solución",
    steps: [
      "Tienes un modelo que usa datos de clientes (nombres, correos, historial de compras).",
      "Identifica qué datos son sensibles y quién debería acceder a ellos.",
      "Documenta cómo se toman las decisiones del modelo (qué variables usa y cómo).",
      "Revisa si el modelo podría tener sesgos contra cierto grupo de clientes.",
      "Define un proceso para corregir problemas si se detectan tras el despliegue.",
    ],
    result: "Una revisión de riesgos que protege datos y documenta decisiones antes de publicar.",
  },
  terms: [
    { term: "Privacidad de datos", def: "Proteger información personal y confidencial de accesos no autorizados." },
    { term: "Gobernanza", def: "Conjunto de reglas y procesos para gestionar el uso responsable de datos y modelos." },
    { term: "Trazabilidad", def: "Capacidad de rastrear cómo se tomaron las decisiones del sistema." },
    { term: "Sesgo", def: "Tendencia sistemática en las respuestas que puede perjudicar a ciertos grupos." },
  ],
  exercise: {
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
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué prácticas reducen el riesgo al desplegar una solución de IA?",
    options: [
      "Ignorar los datos sensibles para no tener que protegerlos.",
      "Minimizar y proteger datos sensibles, limitar accesos, documentar decisiones y revisar sesgos antes de desplegar.",
      "Desplegar lo más rápido posible sin revisar nada.",
      "Usar todos los datos disponibles sin importar su origen.",
    ],
    answer: 1,
    explanation: "Proteger datos, limitar accesos, documentar decisiones y revisar sesgos son prácticas esenciales para reducir riesgos antes del despliegue.",
  },
  resources: {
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
  },
  visual: "drift",
};

LESSON_CONTENT_C["8.3.3"] = {
  concept: [
    "El proyecto final integrador cierra el curso con un flujo completo de principio a fin: exploras y validas la lógica en Excel, implementas el modelo en código y lo conectas con una solución aplicada o flujo funcional. No es solo teoría: es un entregable real que demuestra que puedes recorrer todo el camino, desde datos sucios hasta un modelo útil.",
    "Documentar claramente decisiones, resultados y aprendizajes es parte del proyecto. Un proyecto bien documentado es más valioso que el código mismo, porque permite que otros (y tú en el futuro) entiendan por qué tomaste cada decisión.",
    "Este proyecto consolida todo lo aprendido y te da un portafolio tangible de lo que sabes hacer.",
  ],
  mechanics: [
    "Construcción de un proyecto end-to-end: análisis inicial, modelado y aplicación práctica.",
    "Documentación clara de decisiones, resultados y aprendizajes.",
    "Entregable real que demuestra dominio del flujo completo.",
    "Cierre del curso con un proyecto aplicado, no solo teórico.",
  ],
  example: {
    title: "Proyecto final: predicción de abandono de clientes",
    steps: [
      "Fase 1 (Excel): explora datos de clientes, limpia valores rotos, separa Train/Test, ajusta una regresión logística en celdas y verifica la matriz de confusión.",
      "Fase 2 (código): replica el modelo en Python con Pandas y Scikit-Learn, compara resultados con Excel.",
      "Fase 3 (aplicación): conecta el modelo con un flujo simple (p. ej. un cuaderno de Colab que lea un CSV nuevo y prediga abandono).",
      "Documenta decisiones: ¿por qué elegiste esas variables? ¿cómo manejaste el desbalance? ¿qué métrica usaste?",
    ],
    result: "Un proyecto completo con tres fases y documentación de decisiones.",
  },
  terms: [
    { term: "Proyecto end-to-end", def: "Flujo completo desde datos crudos hasta una solución aplicada." },
    { term: "Documentación de decisiones", def: "Registro de por qué se tomó cada decisión técnica en el proyecto." },
    { term: "Entregable real", def: "Resultado tangible que demuestra lo aprendido, no solo teoría." },
    { term: "Portafolio", def: "Conjunto de proyectos que demuestran tu capacidad aplicada." },
  ],
  exercise: {
    title: "Planificar tu proyecto final",
    goal: "Diseñar un proyecto end-to-end que cierre el curso.",
    steps: [
      "Elige un problema con datos que puedas conseguir (p. ej. ventas, clientes, sensores).",
      "Plantea las tres fases: Excel (explorar y validar), código (implementar), aplicación (conectar con un flujo).",
      "Anota qué entregable producirás (cuaderno, hoja, reporte).",
      "Escribe qué decisiones tendrás que documentar.",
    ],
    deliverable: "Un plan de proyecto final con problema, tres fases, entregable y decisiones a documentar.",
  },
  lab: {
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
  },
  evaluation: {
    question: "¿Qué demuestra el proyecto final integrador?",
    options: [
      "Que sabes memorizar definiciones.",
      "Que puedes recorrer todo el flujo: datos sucios → modelo → aplicación, justificar decisiones y evaluar resultados.",
      "Que solo sabes usar Excel.",
      "Que solo sabes usar Python.",
    ],
    answer: 1,
    explanation: "El proyecto demuestra que sabes aplicar todo el flujo de forma práctica y documentar tus decisiones, no solo que conoces conceptos.",
  },
  resources: {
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
  },
  visual: "xls-python",
};









