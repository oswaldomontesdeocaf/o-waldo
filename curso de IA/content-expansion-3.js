/* =========================================================
   EXPANSIÓN DE CONTENIDO — Lección 0.2.2 Referencias relativas y absolutas
   ========================================================= */

(function () {
  "use strict";

  const c = window.LESSON_CONTENT_A["0.2.2"];
  if (!c) return;

  c.concept = [
    "Una de las fuentes más comunes de errores en Excel es arrastrar una fórmula y darte cuenta de que los parámetros se desplazaron con ella. Si tu peso está en H2 y arrastras la fórmula hacia abajo, Excel puede convertir H2 en H3, H4... y tu modelo deja de usar el peso correcto.",
    "La solución es la referencia absoluta: el símbolo $ fija una celda para que no se mueva al copiar o arrastrar. $H$2 siempre apunta a la celda H2, sin importar dónde pegues la fórmula. Las referencias relativas (sin $) sí se ajustan fila por fila, lo cual es útil para las entradas pero peligroso para los parámetros.",
    "Dominar este concepto te permite proyectar un mismo cálculo a cientos o miles de filas de forma confiable, sin que las fórmulas se rompan por el camino.",
    "Imagina que tienes una receta de cocina: los ingredientes cambian por cada plato (referencias relativas), pero el tiempo de cocción es el mismo para todos (referencia absoluta). Mezclar ambos es lo que hace que una hoja de cálculo sea potente y segura.",
    "En el contexto de IA, los pesos y sesgos son parámetros absolutos: no deben cambiar al predecir para cada fila de datos. Las entradas sí cambian fila por fila. Entender esta diferencia es la base de todo modelo que implementes en Excel.",
  ];

  c.mechanics = [
    "Referencia relativa (A2): se ajusta al arrastrar (A3, A4...).",
    "Referencia absoluta ($A$2): se mantiene fija al arrastrar.",
    "Referencia mixta ($A2 o A$2): fija solo columna o solo fila.",
    "Uso del símbolo $ para bloquear parámetros clave.",
    "Proyección segura de fórmulas a lo largo de múltiples filas.",
  ];

  c.example = {
    title: "Proyectar un precio con impuesto fijo",
    steps: [
      "En A2:A11 pon 10 precios de producto.",
      "En B1 pon el impuesto: 0.21 (21%).",
      "En C2 escribe =A2*(1+$B$1) y arrástralo hasta C11.",
      "Prueba ahora sin el $: =A2*(1+B1) y arrástralo. Observa que B1 se desplaza y da errores.",
      "Vuelve a la versión con $ y verás que todos los precios usan el mismo impuesto.",
      "Cambia el impuesto en B1 a 0.16 y observa cómo se actualizan todos los precios de una vez.",
    ],
    result: "Una tabla de 10 filas donde el impuesto fijo en B1 se aplica correctamente a todos los precios.",
  };

  c.exercise = {
    title: "Prueba de referencias absolutas",
    goal: "Ver la diferencia entre arrastrar con y sin $.",
    steps: [
      "En A1 pon un parámetro fijo (p. ej. 0.15).",
      "En B2:B11 pon 10 valores de entrada.",
      "En C2 escribe =B2*$A$1 y arrástralo hasta C11.",
      "En D2 escribe =B2*A1 (sin $) y arrástralo hasta D11.",
      "Compara C y D: observa cómo D se rompe al desplazarse el parámetro.",
      "Añade una nota en E1 explicando qué pasaría si tuvieras 1000 filas en vez de 10.",
    ],
    deliverable: "Una hoja con dos columnas de resultados: una con referencia absoluta (correcta) y otra con referencia relativa (errónea).",
  };

  c.lab = {
    title: "Hoja de práctica de referencias",
    excel: [
      "A1: parámetro fijo (p. ej. 0.2).",
      "A3:A12: 10 valores de entrada.",
      "B3: =A3*$A$1, arrástrate hasta B12.",
      "C3: =A3*A1 (sin $), arrástrate hasta C12.",
      "Compara B y C para ver el desplazamiento.",
      "En E1 escribe una conclusión de una línea sobre por qué conviene usar $ en parámetros.",
    ],
    colab: [],
  };

  c.evaluation = {
    question: "Si fijas la celda de un peso o sesgo con referencia absoluta ($) y arrastras la fórmula hacia abajo en 100 filas, ¿qué logras evitar y qué ocurre con las celdas de entrada de cada fila si usas referencia relativa?",
    options: [
      "Evitas que el peso se desplace; las entradas se ajustan fila por fila.",
      "Evitas que las entradas cambien; el peso se desplaza con cada fila.",
      "Ambos se desplazan igualmente y no hay diferencia.",
      "Nada cambia: Excel no permite arrastrar fórmulas con $.",
    ],
    answer: 0,
    explanation: "Con $ el parámetro se queda fijo en su celda; sin $ la referencia de entrada se ajusta fila por fila, que es justo lo que quieres para los datos de cada fila.",
  };

  c.resources = {
    readings: [
      { title: "Referencias relativas y absolutas en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Referencia oficial de Microsoft sobre $ en fórmulas." },
      { title: "Arrastrar fórmulas en Excel", url: "https://support.microsoft.com/es-es/office/copiar-una-f%C3%B3rmula-a-otras-celdas", note: "Cómo copiar fórmulas a celdas adyacentes." },
      { title: "Referencia mixta en Excel", url: "https://support.microsoft.com/es-es/excel", note: "Fijar solo columna o solo fila con $." },
    ],
    videos: [
      { title: "Referencia absoluta vs relativa Excel", url: "https://www.youtube.com/results?search_query=referencia+absoluta+vs+relativa+excel+dolar", note: "Busca una demostración visual de 3-5 minutos." },
      { title: "Simbolo dolar en formulas Excel", url: "https://www.youtube.com/results?search_query=simbolo+dolar+formulas+excel+referencia+absoluta", note: "Explicación visual del uso de $." },
    ],
    tools: [
      { title: "Excel", url: "https://support.microsoft.com/es-es/excel", note: "Para practicar arrastrar fórmulas con y sin $." },
    ],
    sites: [
      { title: "Soporte Microsoft Excel", url: "https://support.microsoft.com/es-es/excel", note: "Documentación oficial de fórmulas y referencias." },
    ],
  };

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") { console.log("content-expansion-3.js cargado: lección 0.2.2 expandida"); }
})();
