/* Temario completo extraído del documento "CAJA NEGRA IA.pdf" */
window.COURSE_BLOCKS = [
  {
    id: "bloque-1",
    num: "I",
    label: "BLOQUE I",
    title: "El Núcleo Mecánico en Excel (Sin Código)",
    tagline: "De la lógica de datos al ciclo completo de entrenamiento, sin escribir código.",
    levels: [
      {
        id: "nivel-0",
        num: "00",
        title: "Preparación, Lógica y Excel como Laboratorio",
        objective: "Nivelar el manejo de hojas de cálculo, introducir el pensamiento algorítmico y diferenciar reglas fijas de aprendizaje.",
        modules: [
          {
            id: "m-0-1",
            code: "0.1",
            title: "Fundamentos del Aprendizaje Automatizado",
            objective: "Diferenciar reglas fijas de modelos que ajustan parámetros a partir de datos.",
            lessons: [
              {
                id: "0.1.1",
                code: "LECCIÓN 0.1.1",
                title: "Historia y evolución de la IA",
                format: "LECTURA + GUÍA",
                summary: "Recorre cómo pasamos de los cálculos manuales y la estadística clásica del siglo XIX a las primeras neuronas artificiales y los modelos actuales. Comprenderás la línea de tiempo esencial sin abrumarte con fechas irrelevantes.",
                bullets: [
                  "De la estadística y el cálculo clásico (siglo XIX) al perceptrón y los sistemas modernos.",
                  "Cómo evolucionó la forma en que las máquinas procesan patrones y toman decisiones."
                ],
                material: "Material de apoyo: línea de tiempo histórica del aprendizaje automatizado.",
                quiz: "¿Cuál es la diferencia esencial entre escribir una regla explícita (como una condición SI) y entrenar un modelo de aprendizaje automático a partir de datos?",
                keyPoints: [
                  "La regla se escribe a mano y no cambia: siempre produce la misma salida para la misma entrada.",
                  "El modelo ajusta sus parámetros automáticamente a partir de ejemplos.",
                  "El modelo puede generalizar ante datos nuevos; la regla fija se queda corta ante patrones complejos."
                ]
              },
              {
                id: "0.1.2",
                code: "LECCIÓN 0.1.2",
                title: "Algoritmo vs. Modelo",
                format: "TABLA + EJEMPLO",
                summary: "Aclara la diferencia práctica entre programar reglas fijas a mano y entrenar un modelo que ajusta parámetros a partir de ejemplos. Verás por qué las condiciones tradicionales tienen límites ante datos complejos.",
                bullets: [
                  "Reglas explícitas (SI / IF) frente a modelos que aprenden ajustando valores desde los datos.",
                  "Cuándo basta una regla programada y cuándo conviene entrenar un modelo."
                ],
                material: "Material de apoyo: tabla comparativa (Reglas fijas vs. Ajuste por datos).",
                quiz: "¿Por qué una regla fija escrita a mano suele quedarse corta cuando los datos tienen múltiples variables y ruido?",
                keyPoints: [
                  "Porque hay que anticipar y escribir manualmente cada combinación posible.",
                  "Con ruido y muchas variables, la cantidad de condiciones crece sin control.",
                  "Un modelo aprende los ajustes directamente de los datos y escala mejor."
                ]
              },
              {
                id: "0.1.3",
                code: "LECCIÓN 0.1.3",
                title: "Por qué aprender sin código primero",
                format: "GUÍA VISUAL",
                summary: "Descubre por qué separar la lógica matemática de la sintaxis de programación acelera tu aprendizaje inicial. Evitarás luchar contra errores de código mientras intentas entender cómo funciona un algoritmo.",
                bullets: [
                  "Reducción de la carga cognitiva al separar concepto de sintaxis.",
                  "Ventajas de ver la mecánica interna de forma visual antes de automatizarla con código."
                ],
                material: "Material de apoyo: guía visual de ruta de aprendizaje (Excel → Código).",
                quiz: "¿Qué ventaja tiene entender primero la mecánica en Excel antes de escribir tu primera línea de Python?",
                keyPoints: [
                  "Te concentras en qué hace el algoritmo, no en corregir errores de sintaxis.",
                  "Cada paso queda visible en celdas y gráficos: puedes auditarlo.",
                  "Cuando llegues al código, ya sabes qué debe hacer cada librería por debajo."
                ]
              }
            ],
            quiz: "¿Cuál es la diferencia esencial entre escribir una regla explícita (como una condición SI) y entrenar un modelo de aprendizaje automático a partir de datos?",
            quizPoints: [
              "La regla se escribe a mano y nunca cambia; el modelo aprende parámetros de los datos.",
              "La regla es rígida ante ruido y nuevas combinaciones; el modelo generaliza patrones."
            ]
          },
          {
            id: "m-0-2",
            code: "0.2",
            title: "Excel como Laboratorio de Datos",
            objective: "Traducir entradas, salidas y parámetros a celdas visibles y dominar referencias y lectura visual.",
            lessons: [
              {
                id: "0.2.1",
                code: "LECCIÓN 0.2.1",
                title: "Anatomía mecánica en celdas",
                format: "PLANTILLA EXCEL",
                summary: "Aprende a traducir los componentes clave de un modelo a celdas visibles: entradas (features), salidas esperadas (targets) y parámetros (pesos y sesgos) en zonas claras y auditables.",
                bullets: [
                  "Traducción de entradas, salidas y parámetros a bloques visibles.",
                  "Organización limpia de la hoja para auditar cálculos sin perder el hilo."
                ],
                material: "Material de apoyo: plantilla Excel base (estructura limpia de entrada, parámetros y salida).",
                quiz: "¿Por qué conviene separar en bloques visibles las entradas, los parámetros y las salidas de un modelo?",
                keyPoints: [
                  "Porque makes cada cálculo auditable y fácil de depurar.",
                  "Porque puedes cambiar un parámetro sin tocar los datos de entrada.",
                  "Porque el flujo de información se lee de un vistazo en la hoja."
                ]
              },
              {
                id: "0.2.2",
                code: "LECCIÓN 0.2.2",
                title: "Referencias relativas y absolutas",
                format: "HOJA DE PRÁCTICA",
                summary: "Aprende a fijar parámetros clave con el símbolo $ para que tus fórmulas no se rompan al arrastrarlas. Domina cómo proyectar un mismo cálculo a lo largo de cientos o miles de filas.",
                bullets: [
                  "Referencias relativas frente a absolutas ($) sobre parámetros fijos.",
                  "Proyección segura de fórmulas a lo largo de múltiples filas."
                ],
                material: "Material de apoyo: diagrama de flujo del ciclo de predicción y hoja de práctica de referencias.",
                quiz: "Si fijas una celda con referencia absoluta ($) y arrastras la fórmula hacia abajo en 100 filas, ¿qué logras evitar?",
                keyPoints: [
                  "Evitas que el peso o sesgo se desplace y apunte a celdas incorrectas.",
                  "Las referencias relativas sí se ajustan fila a fila para cada entrada.",
                  "Así una sola fórmula se proyecta de forma segura a las 100 filas."
                ]
              },
              {
                id: "0.2.3",
                code: "LECCIÓN 0.2.3",
                title: "Lectura visual con gráficos y tablas",
                format: "EXCEL + GRÁFICO",
                summary: "Construye e interpreta gráficos de dispersión para mirar los datos antes de calcular. Una buena visualización revela tendencias, agrupaciones o anomalías de un vistazo.",
                bullets: [
                  "Construcción de gráficos de dispersión (scatter plots) en Excel.",
                  "Lectura visual de patrones y limpieza básica de presentación en tablas."
                ],
                material: "Material de apoyo: entregable del Nivel 0 — plantilla base limpia + diagnóstico de regla vs. modelo.",
                quiz: "¿Qué te permite detectar un gráfico de dispersión antes de ajustar cualquier modelo?",
                keyPoints: [
                  "Tendencias, agrupaciones y valores atípicos de un vistazo.",
                  "Sirve para decidir qué tipo de relación modelar.",
                  "Evita ajustar un modelo sin haber mirado los datos."
                ]
              }
            ],
            quiz: "Si fijas la celda de un peso o sesgo con referencia absoluta ($) y arrastras la fórmula hacia abajo en 100 filas, ¿qué logras evitar y qué ocurre con las celdas de entrada de cada fila si usas referencia relativa?",
            quizPoints: [
              "Evitas que el parámetro se desplace al arrastrar: se mantiene fijo en su celda.",
              "Las entradas sí se ajustan fila por fila porque usan referencia relativa."
            ]
          }
        ]
      },
      {
        id: "nivel-1",
        num: "01",
        title: "Matemáticas Visuales y Preparación de Datos",
        objective: "Construir la base cuantitativa y estadística operando directamente sobre rangos, sin cálculo diferencial formal.",
        modules: [
          {
            id: "m-1-1",
            code: "1.1",
            title: "Álgebra y Operaciones Matriciales en Celdas",
            objective: "Leer funciones, vectores y matrices como estructuras numéricas operables en Excel.",
            lessons: [
              {
                id: "1.1.1",
                code: "LECCIÓN 1.1.1",
                title: "Funciones aplicadas paso a paso",
                format: "EJERCICIOS INTERACTIVOS",
                summary: "Traduce la idea de función matemática (x → f(x) → y) a una cadena de celdas fácil de seguir. Un dato de entrada entra en una operación y produce una salida concreta.",
                bullets: [
                  "Lectura práctica de x → f(x) → y como transformación paso a paso.",
                  "Descomposición de cálculos en pasos intermedios visibles en Excel."
                ],
                material: "Material de apoyo: hoja de ejercicios interactivos de funciones aplicadas en celdas.",
                quiz: "¿Cómo se lee una función matemática dentro de una hoja de cálculo?",
                keyPoints: [
                  "Como una cadena: valor de entrada → operación → valor de salida.",
                  "Cada paso intermedio puede vivir en su propia celda y auditarse.",
                  "La notación deja de ser abstracta cuando la ves moverse."
                ]
              },
              {
                id: "1.1.2",
                code: "LECCIÓN 1.1.2",
                title: "Vectores y matrices en Excel",
                format: "SUMAPRODUCTO + MMULT",
                summary: "Aprende a ver listas de números como vectores y tablas bidimensionales como matrices. Practica SUMAPRODUCTO y MMULT para combinar pesos y datos sin repetir fórmulas manuales.",
                bullets: [
                  "Vectores (filas/columnas) y matrices (tablas) como estructuras de datos numéricos.",
                  "Uso práctico de SUMAPRODUCTO y MMULT para cálculos limpios y escalables."
                ],
                material: "Material de apoyo: hoja de ejercicios interactivos de producto punto y transformación lineal en celdas.",
                quiz: "¿Qué representa un vector y qué una matriz en términos de filas y columnas, y para qué sirve SUMAPRODUCTO?",
                keyPoints: [
                  "Vector: una sola fila o una sola columna de números.",
                  "Matriz: una tabla con varias filas y columnas.",
                  "SUMAPRODUCTO calcula el producto punto: multiplica elemento por elemento y suma."
                ]
              }
            ],
            quiz: "¿Qué representa un vector y qué representa una matriz en términos de filas y columnas dentro de una hoja de cálculo, y para qué sirve SUMAPRODUCTO en este contexto?",
            quizPoints: [
              "Vector = una fila o columna; matriz = tabla de varias filas y columnas.",
              "SUMAPRODUCTO realiza el producto punto entre vectores sin escribir cada multiplicación."
            ]
          },
          {
            id: "m-1-2",
            code: "1.2",
            title: "Estadística, Probabilidad y Calidad del Dato",
            objective: "Medir tendencia y dispersión, distinguir correlación de causalidad y preparar datos limpios con prueba honesta.",
            lessons: [
              {
                id: "1.2.1",
                code: "LECCIÓN 1.2.1",
                title: "Promedios y dispersión en datos reales",
                format: "GUÍA VISUAL",
                summary: "Comprende qué miden la media y la mediana, cuándo los valores extremos distorsionan un promedio y cómo leer la dispersión con la desviación estándar. Verás formarse la campana a partir de datos cotidianos.",
                bullets: [
                  "Media frente a mediana y sensibilidad ante valores extremos.",
                  "Desviación estándar e intuición visual de la campana en Excel."
                ],
                material: "Material de apoyo: guía visual de medidas de tendencia central y dispersión.",
                quiz: "¿Por qué la mediana es más robusta que la media cuando hay valores extremos?",
                keyPoints: [
                  "La media suma todos los valores, así que un valor atípico la desplaza.",
                  "La mediana solo depende del orden de los datos, no de la magnitud de los extremos.",
                  "La desviación estándar cuantifica cuánto se dispersan los datos alrededor de la media."
                ]
              },
              {
                id: "1.2.2",
                code: "LECCIÓN 1.2.2",
                title: "Correlación vs. Causalidad",
                format: "EJEMPLOS GUIADOS",
                summary: "Calcula coeficientes de correlación en Excel y detecta cuándo dos variables se mueven juntas por coincidencia o por un tercer factor. Desarrolla criterio crítico antes de sacar conclusiones de un dataset.",
                bullets: [
                  "Cálculo e interpretación del coeficiente de correlación en Excel.",
                  "Identificación de relaciones espurias y diferencia entre correlación y causalidad."
                ],
                material: "Material de apoyo: ejemplos guiados de correlación engañosa en datos reales.",
                quiz: "¿Por qué dos variables pueden estar correlacionadas sin que una cause la otra?",
                keyPoints: [
                  "Puede haber un tercer factor que influya en ambas.",
                  "Puede ser una coincidencia en una muestra pequeña.",
                  "Correlación solo indica que se mueven juntas, no la dirección causal."
                ]
              },
              {
                id: "1.2.3",
                code: "LECCIÓN 1.2.3",
                title: "Limpieza de datos y prueba honesta (Train vs. Test)",
                format: "DATASET + CHECKLIST",
                summary: "Detecta datos rotos o valores atípicos y divide tus datos en conjuntos de Entrenamiento (Train) y Prueba (Test). Evaluar con los mismos datos usados para ajustar puede ser engañoso.",
                bullets: [
                  "Detección de ruido, inconsistencias y valores atípicos en hojas de cálculo.",
                  "Partición manual en conjuntos de Entrenamiento (Train) y Prueba (Test)."
                ],
                material: "Material de apoyo: dataset real con ruido, checklist de auditoría de calidad y entregable del Nivel 1.",
                quiz: "¿Por qué separamos los datos en Train y Test antes de evaluar un modelo?",
                keyPoints: [
                  "Para medir qué tan bien generaliza a datos que nunca vio.",
                  "Evaluar con los datos de entrenamiento puede esconder memorización (overfitting).",
                  "Es la forma honesta de estimar el rendimiento real."
                ]
              }
            ],
            quiz: "¿Por qué separamos los datos en conjuntos de Entrenamiento (Train) y Prueba (Test) antes de evaluar qué tan bien funciona un modelo?",
            quizPoints: [
              "Para comprobar que el modelo generaliza a datos nuevos y no solo memoriza.",
              "El error en Train mide ajuste; el error en Test estima rendimiento real."
            ]
          }
        ]
      },
      {
        id: "nivel-2",
        num: "02",
        title: "Machine Learning Clásico y Optimización Iterativa",
        objective: "Implementar modelos supervisados y no supervisados, comprendiendo cómo se mide y minimiza el error paso a paso.",
        modules: [
          {
            id: "m-2-1",
            code: "2.1",
            title: "Regresión y Funciones de Pérdida",
            objective: "Construir predicciones lineales y medir el error con MAE y MSE.",
            lessons: [
              {
                id: "2.1.1",
                code: "LECCIÓN 2.1.1",
                title: "La ecuación de la recta y sus parámetros",
                format: "PLANTILLA INTERACTIVA",
                summary: "Conecta la ecuación de la recta con una predicción real construida en Excel. Verás cómo cambian la inclinación y la altura al modificar pendiente (w) e intercepto (b).",
                bullets: [
                  "Interpretación visual de pendiente (w) e intercepto (b) sobre datos reales.",
                  "Cálculo de predicciones fila por fila a partir de parámetros ajustables."
                ],
                material: "Material de apoyo: plantilla interactiva de regresión lineal con gráfico de dispersión y recta.",
                quiz: "¿Qué efecto tiene modificar la pendiente y el intercepto sobre la recta predicha?",
                keyPoints: [
                  "La pendiente controla la inclinación: cuánto sube la predicción por unidad de x.",
                  "El intercepto controla la altura donde la recta cruza el eje vertical.",
                  "Predicción = w · x + b, calculada fila por fila."
                ]
              },
              {
                id: "2.1.2",
                code: "LECCIÓN 2.1.2",
                title: "Cuantificación del error (MAE vs. MSE)",
                format: "PLANTILLA + CURVA",
                summary: "Mide cuánto se equivoca el modelo en cada fila y resume ese error en un solo número. Compara MAE y MSE para ver por qué elevar el error al cuadrado castiga con más fuerza los fallos grandes.",
                bullets: [
                  "Cálculo del error por fila y comparación entre MAE y MSE.",
                  "Construcción de la curva de pérdida al variar un parámetro."
                ],
                material: "Material de apoyo: plantilla con cálculo de MAE/MSE y curva de error.",
                quiz: "¿Cuál es la diferencia práctica entre MAE y MSE cuando el modelo comete un fallo muy grande en una fila?",
                keyPoints: [
                  "MAE promedia errores absolutos: todos pesan de forma proporcional.",
                  "MSE eleva cada error al cuadrado: un fallo grande pesa mucho más.",
                  "MSE produce curvas suaves y sensibles a valores atípicos."
                ]
              },
              {
                id: "2.1.3",
                code: "LECCIÓN 2.1.3",
                title: "Regresión múltiple y polinómica",
                format: "GRÁFICO COMBINADO",
                summary: "Incorpora más variables de entrada o crea columnas auxiliares (x², x³) para modelar curvas. Una fórmula lineal en sus parámetros puede ajustarse a relaciones curvas en los datos.",
                bullets: [
                  "Regresión con múltiples variables de entrada en columnas ordenadas.",
                  "Creación de columnas auxiliares (x², x³) para capturar patrones curvos."
                ],
                material: "Material de apoyo: plantilla de regresión lineal y polinómica con gráfico combinado.",
                quiz: "¿Cómo puede un modelo lineal ajustar una relación curva en los datos?",
                keyPoints: [
                  "Añadiendo columnas auxiliares como x² o x³.",
                  "El modelo sigue siendo lineal en sus parámetros, aunque la curva no lo sea en x.",
                  "Cada columna nueva aporta un peso que Excel ajusta."
                ]
              }
            ],
            quiz: "¿Cuál es la diferencia práctica entre usar MAE y MSE para medir el error cuando un modelo comete un fallo muy grande en una fila?",
            quizPoints: [
              "MAE castiga el fallo de forma lineal; MSE lo castiga al cuadrado.",
              "MSE se dispara ante fallos grandes y por eso es más sensible a atípicos."
            ]
          },
          {
            id: "m-2-2",
            code: "2.2",
            title: "Descenso del Gradiente (El Motor del Aprendizaje)",
            objective: "Simular 30 épocas visibles en Excel, sin referencias circulares, para ver caer el error.",
            lessons: [
              {
                id: "2.2.1",
                code: "LECCIÓN 2.2.1",
                title: "Mover el parámetro y medir el cambio",
                format: "HOJA DE EXPLORACIÓN",
                summary: "Aprende a saber en qué dirección ajustar un parámetro observando si el error sube o baja. Lee la pendiente de la curva de pérdida de forma intuitiva, sin cálculo diferencial formal.",
                bullets: [
                  "Dirección de cambio del error al ajustar un parámetro ligeramente.",
                  "Lectura intuitiva de la pendiente de la curva de pérdida."
                ],
                material: "Material de apoyo: hoja de exploración de sensibilidad y cambio del error.",
                quiz: "Si al subir un parámetro la pérdida baja, ¿qué indica eso sobre la dirección de ajuste?",
                keyPoints: [
                  "Que conviene seguir aumentando ese parámetro.",
                  "La pérdida baja significa que el modelo mejora.",
                  "La pendiente de la curva te dice en qué dirección moverte."
                ]
              },
              {
                id: "2.2.2",
                code: "LECCIÓN 2.2.2",
                title: "Tasa de aprendizaje y 30 épocas visibles",
                format: "SIMULADOR EXCEL",
                summary: "Descubre cómo la tasa de aprendizaje (α) define el tamaño de cada paso. Simula 30 iteraciones o épocas una debajo de otra en Excel, sin referencias circulares, viendo cómo cae el error.",
                bullets: [
                  "Rol de la tasa de aprendizaje (α) en la magnitud de cada actualización.",
                  "Despliegue explícito de 30 épocas fila por fila sin referencias circulares."
                ],
                material: "Material de apoyo: simulador de iteraciones en Excel (30 épocas visibles + gráfico de pérdida).",
                quiz: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje es demasiado grande?",
                keyPoints: [
                  "Los pasos son tan grandes que el modelo se pasa del mínimo.",
                  "La curva oscila o diverge en vez de converger.",
                  "Reducir α estabiliza el descenso."
                ]
              },
              {
                id: "2.2.3",
                code: "LECCIÓN 2.2.3",
                title: "Diagnóstico de convergencia",
                format: "TABLA DE DIAGNÓSTICO",
                summary: "Aprende a diagnosticar cuándo el entrenamiento va bien, se queda atascado o se descontrola. Reconoce visualmente convergencia estable, estancamiento, oscilación y divergencia.",
                bullets: [
                  "Identificación de convergencia estable, estancamiento, oscilación y divergencia.",
                  "Ajuste práctico de la tasa de aprendizaje según la curva."
                ],
                material: "Material de apoyo: tabla de diagnóstico (Síntoma → Causa → Ajuste).",
                quiz: "¿Cómo reconoces visualmente que la tasa de aprendizaje es excesiva?",
                keyPoints: [
                  "La curva rebota arriba y abajo en lugar de bajar suavemente.",
                  "El error puede crecer en vez de estabilizarse (divergencia).",
                  "La solución práctica es bajar la tasa de aprendizaje."
                ]
              }
            ],
            quiz: "¿Qué ocurre en la curva de error y en las actualizaciones del parámetro si la tasa de aprendizaje (α) es demasiado grande?",
            quizPoints: [
              "El parámetro se actualiza con pasos excesivos y se pasa del mínimo.",
              "La pérdida oscila o diverge: no converge de forma estable."
            ]
          },
          {
            id: "m-2-3",
            code: "2.3",
            title: "Clasificación Clásica, Clustering y Diagnóstico de Ajuste",
            objective: "Pasar de valores continuos a probabilidades, agrupar datos y evaluar con matriz de confusión.",
            lessons: [
              {
                id: "2.3.1",
                code: "LECCIÓN 2.3.1",
                title: "De valores continuos a probabilidades (Regresión Logística)",
                format: "CURVA SIGMOIDE",
                summary: "Explica cómo pasar de predecir números continuos a estimar probabilidades entre 0 y 1 usando la función sigmoide. Verás su forma de S en Excel y cómo fijar un umbral de decisión.",
                bullets: [
                  "Aplicación de la función sigmoide para transformar valores en probabilidades.",
                  "Uso de un umbral de decisión para convertir probabilidades en categorías."
                ],
                material: "Material de apoyo: plantilla de regresión logística con curva sigmoide y umbral ajustable.",
                quiz: "¿Para qué sirve el umbral de decisión en regresión logística?",
                keyPoints: [
                  "Convierte una probabilidad en una clase: sí / no.",
                  "Permite ajustar el equilibrio entre falsos positivos y falsos negativos.",
                  "La sigmoide comprime cualquier valor real al rango 0–1."
                ]
              },
              {
                id: "2.3.2",
                code: "LECCIÓN 2.3.2",
                title: "Agrupar y clasificar con reglas y distancias",
                format: "HOJAS VISUALES",
                summary: "Compara tres familias clásicas en Excel: cercanía entre puntos (KNN), reglas encadenadas tipo sí/no (árboles) y movimiento iterativo de centros (K-Means).",
                bullets: [
                  "Clasificación por cercanía (KNN) y decisiones encadenadas (árboles simples).",
                  "Agrupamiento iterativo sin etiquetas (K-Means) en tablas y gráficos."
                ],
                material: "Material de apoyo: hojas visuales de práctica para KNN, árboles de decisión y K-Means.",
                quiz: "¿Cuál es la diferencia entre clasificar con etiquetas y agrupar sin etiquetas?",
                keyPoints: [
                  "Clasificar usa ejemplos etiquetados para asignar una clase nueva.",
                  "Agrupar (clustering) no usa etiquetas: encuentra estructura por similitud.",
                  "KNN usa distancias; K-Means mueve centros hasta estabilizarse."
                ]
              },
              {
                id: "2.3.3",
                code: "LECCIÓN 2.3.3",
                title: "¿Adivina o aprende? Evaluación y Matriz de Confusión",
                format: "MATRIZ DINÁMICA",
                summary: "Detecta si un modelo se queda corto (subajuste) o memoriza en exceso (sobreajuste) comparando Train y Test. Construye y lee una Matriz de Confusión dinámica con Accuracy, Precision y Recall.",
                bullets: [
                  "Comparación de desempeño en Train y Test para detectar subajuste y sobreajuste.",
                  "Construcción e interpretación de una Matriz de Confusión."
                ],
                material: "Material de apoyo: infografía de residuos, plantilla de matriz de confusión y entregable del Nivel 2.",
                quiz: "¿Cómo distingues en la práctica entre underfitting y overfitting comparando Train y Test?",
                keyPoints: [
                  "Underfitting: error alto tanto en Train como en Test.",
                  "Overfitting: error bajo en Train pero alto en Test.",
                  "La matriz de confusión detalla qué tipo de errores comete."
                ]
              }
            ],
            quiz: "¿Cómo distingues en la práctica entre un modelo con subajuste (underfitting) y uno con sobreajuste (overfitting) al comparar su error en Train y en Test?",
            quizPoints: [
              "Subajuste: mal rendimiento en ambos conjuntos; no capturó el patrón.",
              "Sobreajuste: muy bueno en Train, malo en Test; memorizó en vez de generalizar."
            ]
          }
        ]
      },
      {
        id: "nivel-3",
        num: "03",
        title: "La Neurona Artificial y Redes Multicapa (Forward Pass)",
        objective: "Escalar de modelos simples a arquitecturas neuronales profundas auditables celda por celda.",
        modules: [
          {
            id: "m-3-1",
            code: "3.1",
            title: "Anatomía de la Neurona y Fronteras de Decisión",
            objective: "Desarmar una neurona artificial y entender sus límites con el problema XOR.",
            lessons: [
              {
                id: "3.1.1",
                code: "LECCIÓN 3.1.1",
                title: "Estructura interna de una neurona artificial",
                format: "ESQUEMA ANATÓMICO",
                summary: "Desarma una neurona para mostrar cómo combina entradas, pesos, sesgo y función de activación. Verás paso a paso la suma ponderada (z) y la activación de salida.",
                bullets: [
                  "Cálculo de la suma ponderada más el sesgo (z) en celdas visibles.",
                  "Paso de z por una función de activación para obtener la salida."
                ],
                material: "Material de apoyo: esquema anatómico de la neurona artificial.",
                quiz: "¿Qué partes intervienen en el cálculo de una neurona artificial?",
                keyPoints: [
                  "Entradas multiplicadas por pesos, más un sesgo: z = Σ(w·x) + b.",
                  "La función de activación transforma z en la salida de la neurona.",
                  "Todo puede desplegarse en celdas visibles y auditarse."
                ]
              },
              {
                id: "3.1.2",
                code: "LECCIÓN 3.1.2",
                title: "Funciones de activación en comparación",
                format: "HOJA COMPARATIVA",
                summary: "Compara de forma visual y numérica Sigmoide, Tangente Hiperbólica (tanh) y ReLU en Excel. Observa saturación, pendiente nula y comportamiento con valores negativos.",
                bullets: [
                  "Comparación visual y operativa entre Sigmoide, tanh y ReLU.",
                  "Efectos de saturación en extremos y zonas de pendiente nula."
                ],
                material: "Material de apoyo: hoja comparativa con gráficos de Sigmoide, tanh y ReLU.",
                quiz: "¿Qué problema aparece cuando una función de activación satura?",
                keyPoints: [
                  "La pendiente se vuelve casi cero y el aprendizaje se vuelve muy lento.",
                  "Sigmoide y tanh saturan en los extremos; ReLU tiene pendiente nula en negativos.",
                  "Elegir la activación adecuada depende del rango de tus valores."
                ]
              },
              {
                id: "3.1.3",
                code: "LECCIÓN 3.1.3",
                title: "Límites de una sola neurona y el problema XOR",
                format: "DATASET LINEAL + XOR",
                summary: "Demuestra por qué una sola neurona separa patrones simples pero falla en problemas como XOR. Verás de forma visual qué significa separabilidad lineal.",
                bullets: [
                  "Separabilidad lineal frente a patrones no separables como XOR.",
                  "Demostración práctica en Excel de por qué una neurona sola no resuelve XOR."
                ],
                material: "Material de apoyo: plantilla interactiva con dataset lineal y dataset XOR.",
                quiz: "¿Por qué una sola neurona con activación estándar no resuelve por sí misma el problema XOR?",
                keyPoints: [
                  "Porque solo puede trazar una frontera de decisión lineal.",
                  "Las clases de XOR no se pueden separar con una sola recta.",
                  "Necesitas varias neuronas ocultas combinadas."
                ]
              }
            ],
            quiz: "¿Por qué una sola neurona con activación estándar no logra resolver por sí misma el problema XOR?",
            quizPoints: [
              "Una neurona solo produce fronteras lineales.",
              "XOR requiere una frontera no lineal, que aparece al combinar varias neuronas."
            ]
          },
          {
            id: "m-3-2",
            code: "3.2",
            title: "Redes Multicapa y Propagación Hacia Adelante (Forward Pass)",
            objective: "Organizar una red por capas y auditar cada propagación en Excel.",
            lessons: [
              {
                id: "3.2.1",
                code: "LECCIÓN 3.2.1",
                title: "Arquitectura por capas en Excel",
                format: "PLANTILLA RED FORWARD",
                summary: "Organiza una red neuronal multicapa en bloques ordenados (Entrada → Capa Oculta → Salida) usando convenciones de color y estructura para auditar las conexiones.",
                bullets: [
                  "Diseño ordenado en bloques de capas de entrada, ocultas y de salida.",
                  "Convenciones visuales y de color para auditar referencias entre capas."
                ],
                material: "Material de apoyo: plantilla «Red Multicapa Forward» (2 entradas → 3 ocultas → 1 salida).",
                quiz: "¿Cómo evitas el caos de fórmulas al escalar una red en Excel?",
                keyPoints: [
                  "Separando físicamente cada capa en bloques con colores consistentes.",
                  "Manteniendo una convención fija para pesos, sesgos y activaciones.",
                  "Así cada referencia entre capas se puede seguir y auditar."
                ]
              },
              {
                id: "3.2.2",
                code: "LECCIÓN 3.2.2",
                title: "El poder de la no linealidad",
                format: "SIMULACIÓN COMPARATIVA",
                summary: "Descubre cómo varias neuronas ocultas con activaciones no lineales construyen fronteras complejas. Sin no linealidad, apilar capas colapsa a una sola transformación lineal.",
                bullets: [
                  "Múltiples neuronas ocultas combinan regiones para formar fronteras complejas.",
                  "Sin activación no lineal, varias capas equivalen a una sola transformación lineal."
                ],
                material: "Material de apoyo: simulación comparativa con y sin activación no lineal.",
                quiz: "¿Qué pasaría si quitaras la activación no lineal de una red multicapa?",
                keyPoints: [
                  "La red se reduciría a una sola transformación lineal equivalente.",
                  "Perdería la capacidad de modelar patrones complejos como XOR.",
                  "La no linealidad es lo que hace posible el aprendizaje profundo."
                ]
              },
              {
                id: "3.2.3",
                code: "LECCIÓN 3.2.3",
                title: "Conteo de parámetros y dimensionamiento",
                format: "CALCULADORA + CHECKLIST",
                summary: "Aprende a contar pesos y sesgos según el número de neuronas por capa. Analiza qué ocurre cuando una red tiene demasiados parámetros para pocos datos.",
                bullets: [
                  "Cálculo total de pesos y sesgos entre capas consecutivas.",
                  "Riesgos de sobreparametrización con datasets reducidos."
                ],
                material: "Material de apoyo: calculadora de parámetros y checklist de validación dimensional; entregable del Nivel 3.",
                quiz: "Si tienes 2 características de entrada y una capa oculta con 3 neuronas (cada una con su sesgo), ¿cuántos pesos y cuántos sesgos hay?",
                keyPoints: [
                  "Pesos: 2 entradas × 3 neuronas = 6.",
                  "Sesgos: 1 por neurona oculta = 3.",
                  "Total de parámetros entre esas dos capas: 9."
                ]
              }
            ],
            quiz: "Si tienes una capa de entrada con 2 características y una capa oculta con 3 neuronas (cada una con su propio sesgo), ¿cuántos pesos y cuántos sesgos hay entre la entrada y esa capa oculta?",
            quizPoints: [
              "6 pesos (2 × 3) y 3 sesgos (uno por neurona oculta).",
              "En total, 9 parámetros entre la entrada y la capa oculta."
            ]
          }
        ]
      },
      {
        id: "nivel-4",
        num: "04",
        title: "Retropropagación (Backpropagation) y Frontera de Excel",
        objective: "Completar el ciclo cerrado de aprendizaje profundo en una hoja de cálculo y reconocer cuándo nace la necesidad de programar.",
        modules: [
          {
            id: "m-4-1",
            code: "4.1",
            title: "Intuición de Backpropagation y Ciclo Completo",
            objective: "Repartir el error hacia atrás y cerrar el ciclo Forward → Pérdida → Backward → Actualización.",
            lessons: [
              {
                id: "4.1.1",
                code: "LECCIÓN 4.1.1",
                title: "Repartir el error hacia atrás",
                format: "DIAGRAMA BIDIRECCIONAL",
                summary: "Rastrea el error desde la predicción final hacia las capas anteriores para saber qué aportó cada peso. Verás cómo se distribuye la responsabilidad del error en sentido inverso al forward pass.",
                bullets: [
                  "Flujo inverso del error desde la salida hacia las capas previas.",
                  "Atribución de cuánto influyó cada conexión en el error final."
                ],
                material: "Material de apoyo: diagrama de flujo bidireccional (Forward vs. Backward).",
                quiz: "¿Cuál es el propósito del paso hacia atrás (backward) después de calcular la pérdida?",
                keyPoints: [
                  "Determinar cuánto contribuyó cada peso y sesgo al error.",
                  "Proporcionar las señales necesarias para ajustar los parámetros.",
                  "Es el sentido inverso del forward pass."
                ]
              },
              {
                id: "4.1.2",
                code: "LECCIÓN 4.1.2",
                title: "Encadenar cambios paso a paso",
                format: "HOJA GUIADA",
                summary: "Aprende a encadenar los cambios de un peso temprano hasta el error final usando celdas intermedias claras. La regla de la cadena se vuelve un cálculo práctico, sin notación simbólica compleja.",
                bullets: [
                  "Encadenamiento de sensibilidades paso a paso a través de celdas intermedias.",
                  "Conexión práctica entre un peso oculto y el cambio en la pérdida."
                ],
                material: "Material de apoyo: hoja guiada de cálculo encadenado de sensibilidades.",
                quiz: "¿Por qué se multiplican sensibilidades al propagar el error hacia atrás?",
                keyPoints: [
                  "Cada capa transforma la señal: hay que acumular esos efectos.",
                  "La regla de la cadena dice que el cambio total es el producto de los cambios intermedios.",
                  "Las celdas intermedias permiten auditar cada factor por separado."
                ]
              },
              {
                id: "4.1.3",
                code: "LECCIÓN 4.1.3",
                title: "Entrenamiento completo en Excel",
                format: "LIBRO DE TRABAJO",
                summary: "Integra Forward, cálculo de pérdida, Backward y actualización de parámetros en un ciclo completo y auditable. Completa el núcleo mecánico de una red neuronal sin usar código.",
                bullets: [
                  "Integración de Forward → Pérdida → Backward → Actualización en bloques claros.",
                  "Auditoría celda por celda de un ciclo completo de entrenamiento."
                ],
                material: "Material de apoyo: libro de trabajo «Entrenamiento Completo» con auditoría de sensibilidad.",
                quiz: "¿Cuáles son las cuatro etapas de un ciclo completo de entrenamiento?",
                keyPoints: [
                  "Forward: predecir con los parámetros actuales.",
                  "Pérdida: medir qué tan mal se predijo.",
                  "Backward: repartir el error hacia atrás.",
                  "Actualización: ajustar pesos y sesgos y repetir."
                ]
              }
            ],
            quiz: "¿Cuál es el propósito del paso hacia atrás (backward) después de calcular la pérdida en una red neuronal?",
            quizPoints: [
              "Calcular la contribución de cada peso y sesgo al error final.",
              "Obtener las señales (gradientes) que permiten actualizar los parámetros."
            ]
          },
          {
            id: "m-4-2",
            code: "4.2",
            title: "Límites de Excel y Puente Conceptual al Código",
            objective: "Reconocer la frontera práctica de Excel y traducir todo lo aprendido a Python.",
            lessons: [
              {
                id: "4.2.1",
                code: "LECCIÓN 4.2.1",
                title: "Solver y simulación de Monte Carlo en Excel",
                format: "PLANTILLA DE CIERRE",
                summary: "Aprovecha herramientas avanzadas como Solver y simulaciones de Monte Carlo para cerrar el bloque. Conoce el techo práctico de lo que puedes explorar sin programar.",
                bullets: [
                  "Uso básico de Solver para optimización y Monte Carlo para simulaciones repetidas.",
                  "Alcances y limitaciones prácticas de estas herramientas."
                ],
                material: "Material de apoyo: plantilla de cierre con ejemplo de optimización y simulación.",
                quiz: "¿Qué puedes resolver con Solver y Monte Carlo dentro de Excel?",
                keyPoints: [
                  "Solver optimiza parámetros buscando minimizar o maximizar una celda objetivo.",
                  "Monte Carlo explora resultados repetidos con muestreo aleatorio.",
                  "Son útiles, pero no reemplazan a un framework al escalar."
                ]
              },
              {
                id: "4.2.2",
                code: "LECCIÓN 4.2.2",
                title: "Frontera tecnológica: cuándo Excel deja de ser viable",
                format: "GUÍA VISUAL",
                summary: "Identifica con claridad el punto en que Excel deja de ser la herramienta adecuada. Analiza volumen de datos, redes con millones de parámetros y uso de GPU.",
                bullets: [
                  "Límites de filas, memoria y velocidad frente a datasets grandes.",
                  "Por qué las redes grandes requieren Python y hardware acelerado (GPU)."
                ],
                material: "Material de apoyo: guía visual de la frontera tecnológica de Excel.",
                quiz: "Menciona dos señales claras de que un problema superó la frontera práctica de Excel.",
                keyPoints: [
                  "Datasets que no caben o vuelven lentas las hojas y gráficos.",
                  "Redes con millones de parámetros y entrenamientos que exigen GPU.",
                  "Necesidad de automatizar experimentos y versionar modelos."
                ]
              },
              {
                id: "4.2.3",
                code: "LECCIÓN 4.2.3",
                title: "Mapa de equivalencia hacia el código",
                format: "TABLA DE EQUIVALENCIA",
                summary: "Traduce todo lo hecho en Excel a su equivalente en Python y librerías de ML. Rangos, tablas y fórmulas se corresponden con arrays, tensores y pasos de entrenamiento.",
                bullets: [
                  "Correspondencia directa entre celdas/rangos de Excel y tensores/capas en código.",
                  "Preparación mental y técnica para iniciar Python."
                ],
                material: "Material de apoyo: tabla de equivalencia (Excel ↔ Python/PyTorch), checklist de transición y entregable del Nivel 4.",
                quiz: "¿Cómo se traduce una columna de Excel al mundo de Python?",
                keyPoints: [
                  "Una columna o tabla se convierte en un array de NumPy o DataFrame de Pandas.",
                  "Una celda de parámetro se convierte en una variable o tensor.",
                  "Las fórmulas arrastradas se convierten en operaciones vectorizadas."
                ]
              }
            ],
            quiz: "Menciona dos señales claras de que un problema ya superó la frontera práctica de Excel y justifica el paso a Python.",
            quizPoints: [
              "Demasiadas filas/columnas y cálculos lentos o inexactos por límites de hoja.",
              "Modelos grandes con millones de parámetros que necesitan GPU y automatización."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bloque-2",
    num: "II",
    label: "BLOQUE II",
    title: "Transición a Código, IA Generativa y Producción",
    tagline: "Del laboratorio en celdas al ecosistema profesional de la IA moderna.",
    levels: [
      {
        id: "nivel-5",
        num: "05",
        title: "Transición a Python y Ecosistema de Desarrollo",
        objective: "Trasladar los modelos ya comprendidos en Excel a un entorno profesional en la nube sin fricción de instalación.",
        modules: [
          {
            id: "m-5-1",
            code: "5.1",
            title: "Python y Google Colab para Analistas de Excel",
            objective: "Empezar a programar apoyado en la lógica que ya dominas, sin configurar entornos locales.",
            lessons: [
              {
                id: "5.1.1",
                code: "LECCIÓN 5.1.1",
                title: "Primeros pasos en Google Colab",
                format: "COLAB + NOTAS",
                summary: "Ejecuta código en el navegador sin configurar entornos locales complejos. Aprende a trabajar con celdas de texto y código, crear variables básicas y leer errores sin frustrarte.",
                bullets: [
                  "Uso de Google Colab, variables básicas y ejecución de celdas paso a paso.",
                  "Lectura e interpretación inicial de errores comunes en Python."
                ],
                material: "Material de apoyo: cuaderno base de inicio rápido en Google Colab.",
                quiz: "¿Qué ventaja tiene empezar en Google Colab frente a configurar Python en local?",
                keyPoints: [
                  "No instalas nada: todo corre en el navegador.",
                  "Puedes mezclar celdas de texto y código como un cuaderno de notas.",
                  "Los errores se leen paso a paso y se corrigen sin configurar entornos."
                ]
              },
              {
                id: "5.1.2",
                code: "LECCIÓN 5.1.2",
                title: "Tablas y cálculos en Python (Pandas y NumPy)",
                format: "CUADERNO PRÁCTICO",
                summary: "Traduce tus tablas y rangos de Excel a DataFrames de Pandas y arreglos de NumPy. Realiza operaciones vectorizadas sin arrastrar fórmulas hacia abajo.",
                bullets: [
                  "Equivalencia entre tablas de Excel, DataFrames y arrays de NumPy.",
                  "Operaciones vectorizadas y selección de filas/columnas en código."
                ],
                material: "Material de apoyo: tabla de traducción Excel ↔ Pandas/NumPy y cuaderno de práctica.",
                quiz: "¿Qué representan en Python un DataFrame de Pandas y un array de NumPy frente a Excel?",
                keyPoints: [
                  "DataFrame ≈ tabla de Excel con filas, columnas y nombres.",
                  "Array de NumPy ≈ rango numérico homogéneo sobre el que se opera vectorialmente.",
                  "Una operación se aplica a toda la columna de una vez."
                ]
              },
              {
                id: "5.1.3",
                code: "LECCIÓN 5.1.3",
                title: "Visualización profesional con Matplotlib",
                format: "PLANTILLAS GRÁFICAS",
                summary: "Genera gráficos de dispersión, líneas de ajuste y curvas de pérdida con Matplotlib. Replica en código las visualizaciones que antes armabas con el menú de Excel.",
                bullets: [
                  "Creación de gráficos de dispersión, líneas y curvas de pérdida.",
                  "Lectura visual de modelos y entrenamiento desde Python."
                ],
                material: "Material de apoyo: cuaderno con plantillas gráficas reproducibles.",
                quiz: "¿Qué gráficos de Excel puedes reproducir directamente con Matplotlib?",
                keyPoints: [
                  "Dispersión de puntos, rectas de ajuste y curvas de pérdida.",
                  "Permite inspeccionar datos y resultados desde el cuaderno.",
                  "Las mismas ideas visuales, ahora automatizadas en código."
                ]
              }
            ],
            quiz: "¿Qué representan en Python un DataFrame de Pandas y un array de NumPy en comparación con las estructuras que usabas en Excel?",
            quizPoints: [
              "DataFrame es el equivalente a una tabla de Excel; array de NumPy es un rango numérico.",
              "Las operaciones vectorizadas reemplazan arrastrar fórmulas fila por fila."
            ]
          },
          {
            id: "m-5-2",
            code: "5.2",
            title: "Librerías de Machine Learning y Deep Learning",
            objective: "Usar Scikit-Learn, PyTorch/TensorFlow y APIs conectando con la base de Excel.",
            lessons: [
              {
                id: "5.2.1",
                code: "LECCIÓN 5.2.1",
                title: "Modelos clásicos en Scikit-Learn",
                format: "CUADERNO GUIADO",
                summary: "Implementa regresión, clasificación y partición Train/Test con Scikit-Learn. Modelos que armaste paso a paso en Excel se entrenan y evalúan en pocas líneas.",
                bullets: [
                  "División Train/Test y entrenamiento de modelos clásicos con Scikit-Learn.",
                  "Comparación entre el proceso manual en Excel y las funciones listas."
                ],
                material: "Material de apoyo: cuaderno guiado replicando un modelo del Bloque I en Scikit-Learn.",
                quiz: "¿Qué automatiza Scikit-Learn que antes hacías a mano en Excel?",
                keyPoints: [
                  "La partición Train/Test, el ajuste de parámetros y la evaluación.",
                  "Con tu base previa sabes qué ocurre dentro de cada llamada.",
                  "Las pocas líneas de código esconden la misma mecánica que auditaste."
                ]
              },
              {
                id: "5.2.2",
                code: "LECCIÓN 5.2.2",
                title: "Tensores y cálculo automático en PyTorch y TensorFlow",
                format: "CUADERNO COMPARATIVO",
                summary: "Descubre qué es un tensor y cómo el cálculo automático de gradientes reemplaza el cálculo manual hacia atrás de Excel. El ciclo predicción, pérdida y actualización se expresa de forma estructurada.",
                bullets: [
                  "Anatomía de un tensor y cálculo automático de gradientes (autograd).",
                  "Reemplazo del backward manual por flujos automatizados."
                ],
                material: "Material de apoyo: cuaderno comparativo del ciclo de entrenamiento en código.",
                quiz: "¿Qué tarea del Nivel 4 automatiza el cálculo automático de gradientes?",
                keyPoints: [
                  "Automatiza la retropropagación (backward) que hiciste celda por celda.",
                  "La librería construye el grafo de cálculo y deriva automáticamente.",
                  "Por eso es clave haber entendido antes la mecánica en Excel."
                ]
              },
              {
                id: "5.2.3",
                code: "LECCIÓN 5.2.3",
                title: "Conexión con APIs y automatización de datos",
                format: "CUADERNO DE API",
                summary: "Conecta tus cuadernos con servicios externos mediante APIs. Envía datos, recibe respuestas estructuradas y automatiza pasos repetitivos de obtención o procesamiento.",
                bullets: [
                  "Consumo básico de APIs y manejo de respuestas en Python.",
                  "Automatización sencilla de flujos de datos desde un cuaderno."
                ],
                material: "Material de apoyo: cuaderno de ejemplo de consumo de API; entregable del Nivel 5.",
                quiz: "¿Qué ganas al conectar un modelo o cuaderno con una API?",
                keyPoints: [
                  "Puedes obtener datos actualizados de forma automática.",
                  "La respuesta estructurada se integra con otras herramientas.",
                  "El modelo deja de ser un experimento aislado."
                ]
              }
            ],
            quiz: "¿Qué tarea del Nivel 4 automatiza el cálculo automático de gradientes en librerías de deep learning y por qué es clave haberla entendido antes en Excel?",
            quizPoints: [
              "Automatiza la retropropagación: ya no calculas sensibilidades celda por celda.",
              "Entenderla antes te permite saber qué hace la librería y diagnosticar fallos."
            ]
          }
        ]
      },
      {
        id: "nivel-6",
        num: "06",
        title: "Arquitecturas Profundas Especializadas y Transformers",
        objective: "Comprender cómo las redes neuronales se adaptan a imágenes, secuencias y lenguaje natural.",
        modules: [
          {
            id: "m-6-1",
            code: "6.1",
            title: "Visión Artificial y Datos Secuenciales",
            objective: "Entender convoluciones sobre imágenes y recurrencia sobre secuencias.",
            lessons: [
              {
                id: "6.1.1",
                code: "LECCIÓN 6.1.1",
                title: "Redes Convolucionales (CNN) y filtros sobre imágenes",
                format: "ANIMACIÓN + CUADERNO",
                summary: "Comprende cómo funcionan las CNN deslizando filtros o kernels sobre matrices de píxeles. Distintos filtros resaltan bordes, texturas o patrones locales.",
                bullets: [
                  "Filtros o kernels deslizándose sobre matrices numéricas de píxeles.",
                  "Detección progresiva de patrones locales a características complejas."
                ],
                material: "Material de apoyo: animación visual de convolución y cuaderno exploratorio de filtros.",
                quiz: "¿Qué hace un filtro o kernel al desplazarse sobre una matriz de píxeles?",
                keyPoints: [
                  "Multiplica y combina una vecindad de píxeles para producir un valor.",
                  "Según sus pesos, resalta bordes, texturas u otros patrones locales.",
                  "Capas sucesivas combinan patrones simples en rasgos más complejos."
                ]
              },
              {
                id: "6.1.2",
                code: "LECCIÓN 6.1.2",
                title: "Redes Recurrentes (RNN) y memoria secuencial",
                format: "ESQUEMA SECUENCIAL",
                summary: "Entiende cómo las redes recurrentes procesan secuencias paso a paso manteniendo un estado de memoria. Identifica sus límites al recordar secuencias largas.",
                bullets: [
                  "Procesamiento secuencial con estado oculto de memoria.",
                  "Aplicaciones en series de tiempo y texto; dificultad con información lejana."
                ],
                material: "Material de apoyo: esquema secuencial de recurrencia y ejemplo aplicado.",
                quiz: "¿Cuál es la principal limitación de una RNN con secuencias largas?",
                keyPoints: [
                  "Procesa elemento a elemento, lo que dificulta paralelizar.",
                  "La memoria del pasado lejano se debilita (problema de gradiente desvaneciente).",
                  "Por eso aparecieron mecanismos como la atención."
                ]
              }
            ],
            quiz: "¿Qué hace un filtro o kernel al desplazarse sobre una matriz de píxeles en una red convolucional?",
            quizPoints: [
              "Aplica una pequeña matriz de pesos sobre una vecindad de píxeles.",
              "Extrae patrones locales como bordes o texturas y los pasa a la siguiente capa."
            ]
          },
          {
            id: "m-6-2",
            code: "6.2",
            title: "Mecanismo de Atención y Transformers",
            objective: "Captar la intuición de la atención y la arquitectura Transformer.",
            lessons: [
              {
                id: "6.2.1",
                code: "LECCIÓN 6.2.1",
                title: "Cómo el modelo \"pone atención\" a las palabras clave",
                format: "INFOGRAFÍA + CUADERNO",
                summary: "Presenta la intuición del mecanismo de atención: cómo un modelo relaciona palabras a distancia. Usa la analogía de buscar, coincidir y extraer información.",
                bullets: [
                  "Intuición de cómo se pondera la relevancia entre tokens de una secuencia.",
                  "Analogía práctica de búsqueda, coincidencia y extracción."
                ],
                material: "Material de apoyo: infografía del mecanismo de atención y cuaderno visual pequeño.",
                quiz: "¿Qué problema resuelve la atención frente al procesamiento estrictamente secuencial?",
                keyPoints: [
                  "Permite relacionar tokens lejanos sin depender de pasos intermedios.",
                  "Cada token puede \"mirar\" directamente a cualquier otro de la secuencia.",
                  "Además permite procesar la secuencia con mucho más paralelismo."
                ]
              },
              {
                id: "6.2.2",
                code: "LECCIÓN 6.2.2",
                title: "Anatomía de un Transformer",
                format: "DIAGRAMA DE ARQUITECTURA",
                summary: "Observa cómo se ensamblan bloques de atención y capas de procesamiento para formar un Transformer. Comprende cómo permite paralelismo y escalar a modelos grandes.",
                bullets: [
                  "Estructura general de bloques de un Transformer y flujo de información.",
                  "Por qué esta arquitectura permitió escalar el entrenamiento de texto."
                ],
                material: "Material de apoyo: diagrama de arquitectura Transformer y guía de lectura; entregable del Nivel 6.",
                quiz: "¿Por qué el Transformer fue clave para escalar modelos de lenguaje?",
                keyPoints: [
                  "Procesa toda la secuencia en paralelo, no paso a paso.",
                  "La atención conecta tokens lejanos con pocos pasos.",
                  "Esa eficiencia permitió entrenar modelos mucho más grandes."
                ]
              }
            ],
            quiz: "¿Qué problema resuelve el mecanismo de atención frente al procesamiento estrictamente secuencial paso a paso en secuencias largas?",
            quizPoints: [
              "Conecta tokens lejanos directamente, sin depender de una cadena de pasos.",
              "Permite paralelizar el procesamiento y escalar mejor."
            ]
          }
        ]
      },
      {
        id: "nivel-7",
        num: "07",
        title: "Inteligencia Artificial Generativa e Ingeniería de Prompts",
        objective: "Dominar el funcionamiento interno, control y evaluación de LLM y sistemas multimodales.",
        modules: [
          {
            id: "m-7-1",
            code: "7.1",
            title: "Mecánica de los Modelos Generativos",
            objective: "Entender tokenización, embeddings y control de la generación.",
            lessons: [
              {
                id: "7.1.1",
                code: "LECCIÓN 7.1.1",
                title: "Tokenización y predicción del siguiente token",
                format: "EXPLORADOR VISUAL",
                summary: "Explica cómo un modelo divide el texto en tokens y predice cuál viene después. Generar una respuesta es un proceso probabilístico paso a paso, no consultar una base de respuestas fijas.",
                bullets: [
                  "División de texto en tokens y asignación de probabilidades al siguiente token.",
                  "Generación iterativa a partir del contexto acumulado."
                ],
                material: "Material de apoyo: explorador visual de tokenización y predicción probabilística.",
                quiz: "¿Por qué generar texto no es \"consultar una base de respuestas\"?",
                keyPoints: [
                  "El modelo predice el token más probable dado el contexto.",
                  "Cada token elegido se añade al contexto para predecir el siguiente.",
                  "La salida se construye pieza a pieza y puede variar en cada ejecución."
                ]
              },
              {
                id: "7.1.2",
                code: "LECCIÓN 7.1.2",
                title: "Embeddings y espacio vectorial del significado",
                format: "VISUALIZACIÓN CONCEPTUAL",
                summary: "Conecta los vectores del Nivel 1 con la representación del significado. Conceptos con significados cercanos tienden a ubicarse cerca en un espacio vectorial.",
                bullets: [
                  "Representación de tokens o textos como vectores numéricos.",
                  "Intuición de cercanía semántica dentro de un espacio vectorial."
                ],
                material: "Material de apoyo: visualización conceptual de embeddings y similitud.",
                quiz: "¿Cómo representan las máquinas las relaciones semánticas con números?",
                keyPoints: [
                  "Cada token o texto se convierte en un vector de muchas dimensiones.",
                  "Textos con significados parecidos quedan cerca en ese espacio.",
                  "La similitud se mide con operaciones vectoriales como el coseno."
                ]
              },
              {
                id: "7.1.3",
                code: "LECCIÓN 7.1.3",
                title: "Ventana de contexto, temperatura y muestreo",
                format: "TABLA DE PARÁMETROS",
                summary: "Controla el comportamiento del modelo con temperatura, muestreo y ventana de contexto. Verás qué cambia cuando buscas respuestas más precisas o más variadas.",
                bullets: [
                  "Efecto de la temperatura y las reglas de muestreo en la elección del token.",
                  "Límites de la ventana de contexto y su impacto en lo que el modelo tiene presente."
                ],
                material: "Material de apoyo: tabla de ajuste de parámetros según caso de uso.",
                quiz: "¿Qué ocurre al aumentar o reducir la temperatura en un modelo generativo?",
                keyPoints: [
                  "Temperatura baja: el modelo elige casi siempre los tokens más probables (preciso).",
                  "Temperatura alta: reparte probabilidades y permite opciones menos probables (creativo).",
                  "La ventana de contexto limita cuánto texto puede \"tener presente\"."
                ]
              }
            ],
            quiz: "¿Qué ocurre en la selección del siguiente token cuando aumentas o reduces la temperatura en un modelo generativo?",
            quizPoints: [
              "Al subirla, la distribución se aplana y hay más variación y riesgo de error.",
              "Al bajarla, se favorecen los tokens más probables y la salida es más determinista."
            ]
          },
          {
            id: "m-7-2",
            code: "7.2",
            title: "Prompt Engineering y Multimodalidad",
            objective: "Diseñar instrucciones fiables, trabajar con varias modalidades y auditar salidas.",
            lessons: [
              {
                id: "7.2.1",
                code: "LECCIÓN 7.2.1",
                title: "Patrones avanzados de prompting y salidas estructuradas",
                format: "PLANTILLAS DE PROMPT",
                summary: "Diseña instrucciones claras con ejemplos (few-shot), razonamiento paso a paso y formatos como JSON. Pasa de pedir algo al azar a obtener respuestas consistentes.",
                bullets: [
                  "Uso de zero-shot, few-shot, razonamiento guiado y esquemas estructurados.",
                  "Reducción de ambigüedad para integrar salidas con otras herramientas."
                ],
                material: "Material de apoyo: guía de patrones de prompting y plantillas de salida estructurada.",
                quiz: "¿Por qué pedir una salida en JSON mejora la integración con software?",
                keyPoints: [
                  "Porque define una estructura predecible y fácil de parsear.",
                  "Los ejemplos few-shot reducen la ambigüedad de la instrucción.",
                  "El razonamiento paso a paso mejora la consistencia de la respuesta."
                ]
              },
              {
                id: "7.2.2",
                code: "LECCIÓN 7.2.2",
                title: "Multimodalidad: texto, imagen, audio y video",
                format: "CUADRO DE CAPACIDADES",
                summary: "Explora cómo los sistemas modernos combinan y generan información a través de texto, imagen, audio y video, alineando representaciones de distintos tipos de datos.",
                bullets: [
                  "Procesamiento conjunto y generación entre texto, imagen, audio y video.",
                  "Casos de aplicación y consideraciones al trabajar con modalidades."
                ],
                material: "Material de apoyo: cuadro de capacidades y ejemplos multimodales.",
                quiz: "¿Qué implica que un sistema sea multimodal?",
                keyPoints: [
                  "Puede entender y generar más de un tipo de dato.",
                  "Necesita alinear representaciones distintas en un mismo espacio.",
                  "Permite flujos como texto → imagen o imagen → texto."
                ]
              },
              {
                id: "7.2.3",
                code: "LECCIÓN 7.2.3",
                title: "Alucinaciones, sesgos y evaluación de salidas",
                format: "RÚBRICA DE EVALUACIÓN",
                summary: "Detecta alucinaciones, sesgos y fallos mediante criterios y pruebas sistemáticas. Aprende a no confiar ciegamente en una respuesta bien redactada.",
                bullets: [
                  "Identificación de alucinaciones, sesgos y errores plausibles pero incorrectos.",
                  "Métodos prácticos para evaluar y auditar respuestas generativas."
                ],
                material: "Material de apoyo: rúbrica de evaluación de respuestas; entregable del Nivel 7.",
                quiz: "¿Por qué una respuesta coherente y bien escrita puede contener información falsa?",
                keyPoints: [
                  "Porque el modelo optimiza probabilidad de texto, no veracidad.",
                  "Una frase fluida puede sonar convincente sin estar fundamentada.",
                  "Por eso hay que contrastar fuentes y auditar sistemáticamente."
                ]
              }
            ],
            quiz: "¿Por qué una respuesta de un modelo generativo puede sonar coherente y bien escrita pero contener información falsa (alucinación)?",
            quizPoints: [
              "Porque el modelo predice tokens probables, no comprueba hechos.",
              "La fluidez del lenguaje no garantiza veracidad: requiere evaluación y contraste."
            ]
          }
        ]
      },
      {
        id: "nivel-8",
        num: "08",
        title: "Sistemas Avanzados, Agentes y Producción (Nivel Experto)",
        objective: "Diseñar, desplegar y gobernar soluciones completas de IA en entornos reales.",
        modules: [
          {
            id: "m-8-1",
            code: "8.1",
            title: "Conocimiento Externo y Adaptación de Modelos",
            objective: "Decidir entre prompting, RAG y fine-tuning con criterio.",
            lessons: [
              {
                id: "8.1.1",
                code: "LECCIÓN 8.1.1",
                title: "RAG (Recuperación Aumentada con Información Externa)",
                format: "DIAGRAMA DE FLUJO",
                summary: "Conecta un modelo de lenguaje con documentos o datos propios mediante recuperación de información. Verás por qué consultar fuentes actualizadas reduce errores sobre información privada o reciente.",
                bullets: [
                  "Arquitectura básica de recuperación antes de generar la respuesta.",
                  "Ventajas de fundamentar respuestas en documentos propios."
                ],
                material: "Material de apoyo: diagrama de flujo de un sistema RAG.",
                quiz: "¿En qué situación conviene más usar RAG sobre tus documentos que hacer fine-tuning?",
                keyPoints: [
                  "Cuando la información cambia con frecuencia o es privada y específica.",
                  "RAG no reentrena el modelo: recupera contexto y genera con base en él.",
                  "Es más barato y mantenible que ajustar pesos para cada cambio de datos."
                ]
              },
              {
                id: "8.1.2",
                code: "LECCIÓN 8.1.2",
                title: "Buscar por significado y bases vectoriales",
                format: "EJEMPLO PRÁCTICO",
                summary: "Aprende cómo se almacenan y consultan grandes cantidades de vectores para encontrar textos parecidos en significado. Comprende la búsqueda semántica a escala.",
                bullets: [
                  "Indexación de vectores y búsqueda por similitud semántica.",
                  "Diferencia entre coincidencia exacta de palabras y búsqueda por significado."
                ],
                material: "Material de apoyo: ejemplo práctico de similitud vectorial y bases de datos vectoriales.",
                quiz: "¿Qué diferencia hay entre buscar por palabras exactas y buscar por significado?",
                keyPoints: [
                  "La búsqueda exacta compara cadenas de texto.",
                  "La búsqueda semántica compara vectores: encuentra sinónimos y conceptos afines.",
                  "Las bases vectoriales indexan esos vectores para consultarlos rápido."
                ]
              },
              {
                id: "8.1.3",
                code: "LECCIÓN 8.1.3",
                title: "Fine-Tuning frente a RAG y prompting",
                format: "MATRIZ DE DECISIÓN",
                summary: "Decide cuándo basta mejorar el prompt, cuándo usar RAG o cuándo ajustar pesos. Compara costos, complejidad, mantenimiento y tipo de problema.",
                bullets: [
                  "Criterios para elegir entre prompting, RAG y fine-tuning.",
                  "Comparación de esfuerzo, datos necesarios y control de comportamiento."
                ],
                material: "Material de apoyo: matriz de decisión (Prompting vs. RAG vs. Fine-Tuning).",
                quiz: "¿Cuándo tiene sentido hacer fine-tuning en lugar de mejorar el prompt o usar RAG?",
                keyPoints: [
                  "Cuando necesitas cambiar el comportamiento o el estilo de forma persistente.",
                  "Prompting y RAG bastan para tareas con conocimiento externo o instrucciones claras.",
                  "Fine-tuning exige datos, costo y mantenimiento, así que evita sobreingeniería."
                ]
              }
            ],
            quiz: "¿En qué situación conviene más usar RAG sobre tus propios documentos en lugar de hacer fine-tuning de entrada?",
            quizPoints: [
              "Cuando necesitas información privada o que cambia seguido sin reentrenar.",
              "RAG es más rápido de implementar y más barato de mantener que ajustar pesos."
            ]
          },
          {
            id: "m-8-2",
            code: "8.2",
            title: "Agentes Inteligentes y Orquestación",
            objective: "Diseñar agentes con herramientas, memoria y pasos seguros, incluyendo roles múltiples.",
            lessons: [
              {
                id: "8.2.1",
                code: "LECCIÓN 8.2.1",
                title: "Agentes autónomos, herramientas y memoria",
                format: "ESQUEMA DE CICLO",
                summary: "Explica cómo un modelo actúa como agente cuando se le dan herramientas, memoria y un ciclo de decisión. Distingue una consulta aislada de un flujo con acciones.",
                bullets: [
                  "Uso de herramientas (function calling), memoria y ciclos iterativos.",
                  "Diseño de pasos seguros y acotados para evitar bucles."
                ],
                material: "Material de apoyo: esquema del ciclo de un agente con herramientas y memoria.",
                quiz: "¿Qué añaden las herramientas y la memoria a un modelo que responde mensajes?",
                keyPoints: [
                  "Herramientas permiten consultar funciones y actuar sobre el mundo.",
                  "Memoria conserva contexto entre pasos del ciclo.",
                  "El agente decide, ejecuta, observa el resultado y continúa hacia un objetivo."
                ]
              },
              {
                id: "8.2.2",
                code: "LECCIÓN 8.2.2",
                title: "Sistemas multiagente y coordinación de roles",
                format: "PATRONES DE COLABORACIÓN",
                summary: "Divide tareas complejas entre agentes especializados que colaboran y se revisan. Aprende cuándo separar responsabilidades y cuáles son los retos de coordinación.",
                bullets: [
                  "Reparto de tareas entre roles especializados y flujos de coordinación.",
                  "Beneficios y riesgos de complejidad al orquestar múltiples agentes."
                ],
                material: "Material de apoyo: patrones de colaboración multiagente y checklist de control.",
                quiz: "¿Cuándo conviene dividir una tarea entre varios agentes?",
                keyPoints: [
                  "Cuando hay subtareas distintas: investigar, redactar, verificar.",
                  "Cada rol puede especializarse y revisar el trabajo de otro.",
                  "El riesgo es la complejidad de coordinación y los bucles."
                ]
              }
            ],
            quiz: "¿Qué añade el uso de herramientas y memoria a un modelo de lenguaje cuando pasa de responder un mensaje a operar como agente?",
            quizPoints: [
              "Herramientas: capacidad de ejecutar acciones y consultar datos externos.",
              "Memoria: conservar estado entre pasos para sostener un ciclo de decisión."
            ]
          },
          {
            id: "m-8-3",
            code: "8.3",
            title: "MLOps, Gobernanza y Proyecto Final Integrador",
            objective: "Operar, gobernar y cerrar un proyecto real de principio a fin.",
            lessons: [
              {
                id: "8.3.1",
                code: "LECCIÓN 8.3.1",
                title: "Operar un sistema en el mundo real",
                format: "CHECKLIST OPERATIVO",
                summary: "Mantén un sistema funcionando sin que se degrade en silencio. Vigila latencia, costos y cambios en los datos reales (drift) con el tiempo.",
                bullets: [
                  "Monitoreo de latencia, costos de inferencia y drift.",
                  "Versionado y seguimiento básico para mantener sistemas estables."
                ],
                material: "Material de apoyo: checklist operativo de mantenimiento y monitoreo.",
                quiz: "¿Por qué hay que monitorear un modelo después de ponerlo en producción?",
                keyPoints: [
                  "Porque los datos reales cambian y el modelo puede perder precisión (drift).",
                  "Porque latencia y costos pueden degradar la experiencia.",
                  "Desplegar es solo el comienzo del ciclo de vida."
                ]
              },
              {
                id: "8.3.2",
                code: "LECCIÓN 8.3.2",
                title: "Ética, seguridad, privacidad y gobernanza",
                format: "GUÍA DE GOBERNANZA",
                summary: "Revisa las responsabilidades al trabajar con datos sensibles, riesgos de seguridad e impactos en las personas. Protege información, limita accesos y documenta decisiones.",
                bullets: [
                  "Privacidad de datos, control de riesgos y prevención de usos indebidos.",
                  "Transparencia, trazabilidad y criterios responsables."
                ],
                material: "Material de apoyo: guía de gobernanza, privacidad y revisión de riesgos.",
                quiz: "¿Qué prácticas reducen el riesgo al desplegar una solución de IA?",
                keyPoints: [
                  "Minimizar y proteger los datos sensibles; limitar accesos.",
                  "Documentar decisiones y mantener trazabilidad.",
                  "Revisar sesgos y posibles usos indebidos antes de desplegar."
                ]
              },
              {
                id: "8.3.3",
                code: "LECCIÓN 8.3.3",
                title: "Proyecto Final Integrador",
                format: "PROYECTO END-TO-END",
                summary: "Cierra el curso con un proyecto completo: explora y valida la lógica en Excel, impleméntalo en código y conéctalo con una solución aplicada o flujo funcional.",
                bullets: [
                  "Construcción de un proyecto end-to-end: análisis, modelado y aplicación práctica.",
                  "Documentación clara de decisiones, resultados y aprendizajes."
                ],
                material: "Material de apoyo: rúbrica y guía del Proyecto Final Integrador; entregable del Nivel 8.",
                quiz: "¿Qué demuestra el proyecto final integrador?",
                keyPoints: [
                  "Que puedes recorrer todo el flujo: datos sucios → modelo → aplicación.",
                  "Que sabes justificar decisiones y evaluar resultados.",
                  "Que el conocimiento es aplicable, no solo teórico."
                ]
              }
            ],
            quiz: "¿Por qué es necesario monitorear un modelo después de ponerlo en producción incluso si funcionó bien durante las pruebas iniciales?",
            quizPoints: [
              "Porque el entorno y los datos cambian: aparece drift y cae el rendimiento.",
              "Porque latencia y costos también evolucionan y hay que controlarlos."
            ]
          }
        ]
      }
    ]
  }
];
