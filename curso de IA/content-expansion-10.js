/* =========================================================
   EXPANSIÓN DE CONTENIDO — Nivel 2.3 (Clasificación y Diagnóstico de Ajuste)
   Lecciones 2.3.1, 2.3.2, 2.3.3
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 2.3.1 Regresión Logística ---------- */
  const c231 = window.LESSON_CONTENT_A["2.3.1"];
  if (c231) {
    c231.concept = [
      "Hasta ahora has predicho números continuos (como una nota o un precio). La clasificación es diferente: quieres predecir una categoría (sí/no, spam/no spam). Para eso, necesitas transformar cualquier valor numérico en una probabilidad entre 0 y 1. La función sigmoide es el puente: comprime cualquier número al rango 0-1 con su forma característica de S.",
      "Una vez tienes una probabilidad, usas un umbral de decisión (habitualmente 0.5) para convertirla en una categoría: si la probabilidad es mayor que el umbral, predices una clase; si no, la otra. Cambiar el umbral te permite priorizar evitar falsos positivos o falsos negativos según el contexto.",
      "Esta lección explica el paso natural de la regresión a la clasificación, usando la sigmoide y un umbral ajustable en Excel.",
      "La sigmoide es como un interruptor suave: no salta de 0 a 1 de golpe, sino que se va acercando gradualmente. Eso permite que el modelo exprese 'estoy bastante seguro de que es sí' o 'no estoy muy seguro, pero me inclino por sí'.",
      "El umbral de decisión es tu herramienta de control: si quieres ser muy conservador al decir 'sí' (evitar falsas alarmas), subes el umbral a 0.8. Si prefieres no perderte ningún caso positivo (aunque haya más falsas alarmas), lo bajas a 0.3.",
    ];
    c231.mechanics = [
      "Función sigmoide: comprime cualquier valor real al rango 0 a 1.",
      "Probabilidad: salida de la sigmoide interpretada como chance de pertenecer a una clase.",
      "Umbral de decisión: valor de corte (p. ej. 0.5) para asignar la categoría final.",
      "De regresión (número continuo) a clasificación (categoría).",
    ];
    c231.example = {
      title: "Regresión logística con umbral ajustable",
      steps: [
        "En A2:A6 pon una puntuación continua (p. ej. -2, -1, 0, 1, 2).",
        "En B2 escribe la sigmoide: \\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\) (Excel: `=1/(1+EXP(-A2))`) y arrástrala hasta B6.",
        "En C2 escribe la predicción con umbral 0.5: =SI(B2>0.5;\"clase 1\";\"clase 0\") y arrástrala.",
        "Cambia el umbral en una celda aparte (p. ej. E1 = 0.7) y usa =SI(B2>$E$1;...) para ver cómo cambian las predicciones.",
      ],
      result: "Una hoja donde una puntuación se convierte en probabilidad y luego en categoría con umbral ajustable.",
    };
    c231.exercise = {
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
    };
    c231.lab = {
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
    };
    c231.evaluation = {
      question: "¿Para qué sirve el umbral de decisión en regresión logística?",
      options: [
        "Para calcular la sigmoide más rápido.",
        "Para convertir una probabilidad en una categoría (sí/no, clase 0/clase 1).",
        "Para eliminar valores atípicos del dataset.",
        "Para calcular el error cuadrático medio.",
      ],
      answer: 1,
      explanation: "El umbral decide a partir de qué probabilidad se asigna la clase positiva; cambiarlo desplaza el equilibrio entre aciertos y errores de cada tipo.",
    };
    c231.resources = {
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
    };
  }

  /* ---------- 2.3.2 Agrupar y clasificar con reglas y distancias ---------- */
  const c232 = window.LESSON_CONTENT_A["2.3.2"];
  if (c232) {
    c232.concept = [
      "No todo aprendizaje usa etiquetas. Hay tres familias clásicas que puedes ver en acción en Excel con ejemplos visuales: KNN clasifica un punto mirando a sus vecinos más cercanos (quiénes son los más parecidos); los árboles de decisión encadenan reglas tipo sí/no para ir descartando opciones; y K-Means agrupa datos sin etiquetas moviendo centros de grupo hasta que se estabilizan.",
      "KNN es intuitivo: un punto nuevo se clasifica según la mayoría de clase de sus k vecinos más próximos. Los árboles son como un flujo de preguntas encadenadas. K-Means no sabe qué es cada grupo al principio; solo sabe que quiere k grupos, y mueve los centros hasta que cada punto pertenece al más cercano y los centros dejan de moverse.",
      "Esta lección te ayuda a distinguir entre clasificar con etiquetas (supervisado) y agrupar sin etiquetas (no supervisado).",
      "La diferencia clave es: ¿tienes respuestas correctas de antemano? Si sí, es supervisado (clasificación). Si no, es no supervisado (agrupamiento). Esa distinción determina qué herramienta usas y cómo evalúas el resultado.",
    ];
    c232.mechanics = [
      "KNN: clasificar por cercanía a los k vecinos más próximos.",
      "Árboles de decisión: encadenar reglas tipo sí/no para llegar a una clase.",
      "K-Means: agrupar sin etiquetas moviendo centros de grupo iterativamente.",
      "Supervisado (con etiquetas) vs. no supervisado (sin etiquetas).",
    ];
    c232.example = {
      title: "Clasificar por cercanía (KNN) con k=3",
      steps: [
        "Crea una hoja con puntos etiquetados: coordenadas x, y y clase (rojo o azul).",
        "Añade un punto nuevo sin clasificar.",
        "Calcula la distancia euclidiana desde el punto nuevo a cada punto etiquetado.",
        "Ordena por distancia y toma los 3 más cercanos (k=3).",
        "El punto nuevo toma la clase mayoritaria de esos 3 vecinos.",
      ],
      result: "Un punto nuevo clasificado según la mayoría de sus vecinos más cercanos.",
    };
    c232.exercise = {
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
    };
    c232.lab = {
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
    };
    c232.evaluation = {
      question: "¿Cuál es la diferencia entre clasificar con etiquetas y agrupar sin etiquetas?",
      options: [
        "No hay diferencia; ambos hacen lo mismo.",
        "Clasificar usa ejemplos etiquetados para asignar una clase nueva; agrupar encuentra estructura sin usar etiquetas previas.",
        "Agrupar es siempre más preciso que clasificar.",
        "Clasificar solo funciona con números y agrupar solo con texto.",
      ],
      answer: 1,
      explanation: "Clasificar (supervisado) aprende de ejemplos ya etiquetados; agrupar (no supervisado) descubre patrones sin saber las clases de antemano.",
    };
    c232.resources = {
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
    };
  }

  /* ---------- 2.3.3 Evaluación y Matriz de Confusión ---------- */
  const c233 = window.LESSON_CONTENT_A["2.3.3"];
  if (c233) {
    c233.concept = [
      "Un modelo puede fallar de dos maneras opuestas: puede ser demasiado simple y no capturar el patrón (subajuste o underfitting), o puede ser demasiado complejo y memorizar los datos de entrenamiento en vez de aprender a generalizar (sobreajuste o overfitting). La diferencia se revela al comparar el error en Train y en Test.",
      "En subajuste, el error es alto tanto en Train como en Test: el modelo no aprendió nada útil. En sobreajuste, el error es bajísimo en Train pero alto en Test: memorizó los datos, incluido su ruido. La Matriz de Confusión te ayuda a ver exactamente qué tipo de errores comete: aciertos, falsos positivos y falsos negativos, para clases reales vs. predichas.",
      "Esta lección te enseña a construir y leer una Matriz de Confusión dinámica en Excel con Accuracy, Precision y Recall, y a decidir si tu modelo está listo o necesita ajuste.",
      "Accuracy te dice cuántos acertaste en total, pero puede engañar si las clases están desbalanceadas. Precision te dice: de todos los que dije 'positivo', ¿cuántos lo eran realmente? Recall te dice: de todos los que realmente eran positivos, ¿cuántos encontré? Métricas distintas para preguntas distintas.",
    ];
    c233.mechanics = [
      "Subajuste: error alto en Train y en Test.",
      "Sobreajuste: error bajo en Train, alto en Test.",
      "Matriz de Confusión: tabla de reales vs. predichos (TP, FP, TN, FN).",
      "Accuracy, Precision y Recall: métricas derivadas de la matriz.",
    ];
    c233.example = {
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
    };
    c233.exercise = {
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
    };
    c233.lab = {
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
    };
    c233.evaluation = {
      question: "¿Cómo distingues en la práctica entre un modelo con subajuste (underfitting) y uno con sobreajuste (overfitting) al comparar su error en Train y en Test?",
      options: [
        "Subajuste: error bajo en ambos; sobreajuste: error alto en ambos.",
        "Subajuste: error alto en Train y Test; sobreajuste: error bajo en Train pero alto en Test.",
        "Sobreajuste: error bajo en Test pero alto en Train.",
        "No se pueden distinguir solo con Train y Test.",
      ],
      answer: 1,
      explanation: "Subajuste significa que ni siquiera aprende los datos de entrenamiento (error alto en ambos); sobreajuste significa que los memorizó (bajo en Train, alto en Test).",
    };
    c233.resources = {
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
    };
  }

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-10.js cargado: lecciones 2.3.1, 2.3.2, 2.3.3 expandidas"); }
})();
