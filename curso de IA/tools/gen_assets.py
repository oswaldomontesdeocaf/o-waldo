"""Genera ilustraciones SVG, datasets CSV y plantillas XLSX para el curso."""
import csv
import html
import os
import zipfile
from xml.sax.saxutils import escape as xesc

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "assets", "img")
DATA = os.path.join(ROOT, "assets", "datos")
XLSX = os.path.join(ROOT, "assets", "excel")
for folder in (IMG, DATA, XLSX):
    os.makedirs(folder, exist_ok=True)

L = "#ccff00"
C = "#00e5ff"
W = "#fafafa"
G = "#a1a1aa"
S = "#18181f"


def frame(title, tag, body, caption):
    t, tag2, cap = html.escape(title), html.escape(tag), html.escape(caption)
    grid = "".join(f'<line x1="{x}" y1="64" x2="{x}" y2="450" stroke="#ffffff" stroke-opacity=".035"/>' for x in range(0, 801, 40))
    grid += "".join(f'<line x1="0" y1="{y}" x2="800" y2="{y}" stroke="#ffffff" stroke-opacity=".035"/>' for y in range(64, 451, 40))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-label="{t}" preserveAspectRatio="xMidYMid meet">
<rect width="800" height="450" fill="#111115"/>{grid}
<rect width="800" height="64" fill="#0b0b0e"/>
<rect x="0" y="62" width="800" height="2" fill="{L}"/>
<text x="24" y="39" fill="{W}" font-family="Arial,sans-serif" font-size="24" font-weight="700">{t}</text>
<text x="776" y="38" text-anchor="end" fill="{L}" font-family="monospace" font-size="13">{tag2}</text>
{body}
<text x="24" y="430" fill="{G}" font-family="Arial,sans-serif" font-size="14">{cap}</text>
</svg>'''


def cells_body():
    out = []
    heads = [(60, "ENTRADAS"), (330, "PESOS / PARÁMETROS"), (620, "SALIDA")]
    for x, label in heads:
        out.append(f'<text x="{x}" y="100" fill="{C}" font-family="monospace" font-size="13">{label}</text>')
    for r in range(4):
        for x in (60, 330, 620):
            out.append(f'<rect x="{x}" y="{120+r*58}" width="120" height="44" fill="{S}" stroke="#4b4b55"/>')
            out.append(f'<text x="{x+60}" y="{148+r*58}" text-anchor="middle" fill="{W}" font-family="monospace" font-size="15">x{r+1}</text>' if x == 60 else '')
            out.append(f'<text x="{x+60}" y="{148+r*58}" text-anchor="middle" fill="{L}" font-family="monospace" font-size="15">w{r+1}</text>' if x == 330 else '')
            out.append(f'<text x="{x+60}" y="{148+r*58}" text-anchor="middle" fill="{C}" font-family="monospace" font-size="15">y</text>' if x == 620 and r == 0 else '')
    out.append(f'<path d="M190 190 H320" stroke="{L}" stroke-width="2"/><path d="M460 190 H610" stroke="{L}" stroke-width="2"/>')
    out.append('<path d="M315 184 l8 6 -8 6" fill="none" stroke="#ccff00" stroke-width="2"/><path d="M605 184 l8 6 -8 6" fill="none" stroke="#ccff00" stroke-width="2"/>')
    return "".join(out)


def vectors_body():
    out = [f'<text x="70" y="100" fill="{C}" font-family="monospace" font-size="14">VECTOR x (columna)</text>',
           f'<text x="380" y="100" fill="{C}" font-family="monospace" font-size="14">MATRIZ W</text>',
           f'<text x="680" y="100" fill="{L}" font-family="monospace" font-size="14">RESULTADO</text>']
    for r in range(4):
        out.append(f'<rect x="70" y="{120+r*56}" width="90" height="42" fill="{S}" stroke="#4b4b55"/><text x="115" y="{147+r*56}" text-anchor="middle" fill="{W}" font-family="monospace" font-size="15">x{r+1}</text>')
    for r in range(4):
        for c in range(3):
            x = 380 + c * 70
            out.append(f'<rect x="{x}" y="{120+r*56}" width="62" height="42" fill="{S}" stroke="#4b4b55"/><text x="{x+31}" y="{147+r*56}" text-anchor="middle" fill="{G}" font-family="monospace" font-size="13">w{r}{c}</text>')
    out.append(f'<rect x="670" y="170" width="100" height="46" fill="#ccff00" opacity=".15" stroke="{L}"/><text x="720" y="199" text-anchor="middle" fill="{L}" font-family="monospace" font-size="15">Σx·w</text>')
    out.append(f'<path d="M180 210 H360 M600 210 H660" stroke="{C}" stroke-width="2"/>')
    return "".join(out)


def campana_body():
    pts = " ".join(f"{100+i*8},{300-150*__import__('math').exp(-((i-35)/12)**2)}" for i in range(72))
    return f'''<line x1="80" y1="300" x2="720" y2="300" stroke="{G}"/>
<polyline points="{pts}" fill="none" stroke="{C}" stroke-width="3"/>
<line x1="380" y1="150" x2="380" y2="300" stroke="{L}" stroke-width="2" stroke-dasharray="6 5"/>
<line x1="410" y1="150" x2="410" y2="300" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="4 4"/>
<text x="380" y="140" text-anchor="middle" fill="{L}" font-family="monospace" font-size="14">MEDIA</text>
<text x="425" y="140" fill="#ff6b6b" font-family="monospace" font-size="14">MEDIANA</text>
<text x="100" y="340" fill="{G}" font-family="Arial" font-size="14">La media se mueve con valores extremos; la mediana, no</text>'''


def recta_body():
    dots = "".join(f'<circle cx="{120+x*26+(x%3)*9}" cy="{300-y*22+(x%2)*8}" r="5" fill="{C}" opacity=".85"/>' for x, y in enumerate([1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9, 9, 10, 11, 12]))
    return f'''<line x1="100" y1="320" x2="700" y2="320" stroke="{G}"/><line x1="100" y1="320" x2="100" y2="100" stroke="{G}"/>
{dots}<line x1="120" y1="296" x2="560" y2="120" stroke="{L}" stroke-width="3"/>
<text x="250" y="200" fill="{L}" font-family="monospace" font-size="17">y = w·x + b</text>
<text x="600" y="120" fill="{C}" font-family="monospace" font-size="13">w = pendiente</text>
<text x="600" y="150" fill="{C}" font-family="monospace" font-size="13">b = intercepto</text>'''


def gradiente_body():
    pts = " ".join(f"{110+i*12},{330-2.2*(i-22)**2/22}" for i in range(46))
    steps = "".join(f'<circle cx="{110+i*12}" cy="{330-2.2*(i-22)**2/22}" r="4" fill="{L}"/>' for i in range(4, 20, 2))
    return f'''<polyline points="{pts}" fill="none" stroke="{C}" stroke-width="3"/>{steps}
<text x="330" y="120" fill="{L}" font-family="monospace" font-size="16">PÉRDIDA ↓</text>
<path d="M560 190 C 600 190 620 250 620 300" fill="none" stroke="{L}" stroke-width="2"/>
<path d="M612 292 l8 8 8-8" fill="none" stroke="{L}" stroke-width="2"/>
<text x="545" y="160" fill="{W}" font-family="Arial" font-size="14">α controla el tamaño del paso</text>'''


def confusion_body():
    cells = [(320, 130, "TP", L), (480, 130, "FP", "#ff6b6b"), (320, 250, "FN", "#ff6b6b"), (480, 250, "TN", L)]
    out = [f'<text x="400" y="105" text-anchor="middle" fill="{C}" font-family="monospace" font-size="13">PREDICHO SÍ</text>',
           f'<text x="680" y="200" fill="{C}" font-family="monospace" font-size="13">REAL</text>']
    for x, y, label, color in cells:
        out.append(f'<rect x="{x}" y="{y}" width="140" height="100" fill="{color}" opacity=".16" stroke="{color}"/><text x="{x+70}" y="{y+58}" text-anchor="middle" fill="{color}" font-family="monospace" font-size="22">{label}</text>')
    out.append('<text x="200" y="190" fill="#a1a1aa" font-family="Arial" font-size="14">Accuracy = (TP+TN)/total</text>')
    out.append('<text x="200" y="220" fill="#a1a1aa" font-family="Arial" font-size="14">Precision = TP/(TP+FP)</text>')
    out.append('<text x="200" y="250" fill="#a1a1aa" font-family="Arial" font-size="14">Recall = TP/(TP+FN)</text>')
    return "".join(out)


def neurona_body():
    out = []
    for i in range(3):
        y = 130 + i * 80
        out.append(f'<circle cx="130" cy="{y}" r="28" fill="{S}" stroke="{C}"/><text x="130" y="{y+6}" text-anchor="middle" fill="{W}" font-family="monospace">x{i+1}</text>')
        out.append(f'<path d="M160 {y} H330" stroke="{G}"/><text x="240" y="{y-8}" text-anchor="middle" fill="{L}" font-family="monospace" font-size="13">w{i+1}</text>')
    out.append(f'<rect x="330" y="140" width="130" height="150" fill="{S}" stroke="{L}"/><text x="395" y="200" text-anchor="middle" fill="{L}" font-family="monospace" font-size="20">Σ + b</text><text x="395" y="228" text-anchor="middle" fill="{G}" font-family="monospace" font-size="13">z</text>')
    out.append(f'<rect x="520" y="175" width="120" height="80" fill="{S}" stroke="{C}"/><text x="580" y="225" text-anchor="middle" fill="{C}" font-family="monospace" font-size="14">f(z)</text>')
    out.append(f'<circle cx="700" cy="215" r="30" fill="#ccff00" opacity=".18" stroke="{L}"/><text x="700" y="221" text-anchor="middle" fill="{L}" font-family="monospace">y</text>')
    out.append('<path d="M460 215 H515 M640 215 H668" stroke="{L}" stroke-width="2"/>'.replace("{L}", L))
    return "".join(out)


def activaciones_body():
    import math
    sig = " ".join(f"{90+i*7},{300-150/(1+math.exp(-(i-35)/6))}" for i in range(70))
    tan = " ".join(f"{90+i*7},{225-150*math.tanh((i-35)/9)}" for i in range(70))
    rel = " ".join(f"{90+i*7},{300-2.2*max(0,(i-35))*2.1}" for i in range(70))
    return f'''<line x1="90" y1="300" x2="590" y2="300" stroke="{G}"/><line x1="390" y1="100" x2="390" y2="340" stroke="{G}"/>
<polyline points="{sig}" fill="none" stroke="{L}" stroke-width="3"/><polyline points="{tan}" fill="none" stroke="{C}" stroke-width="3"/><polyline points="{rel}" fill="none" stroke="#ff6b6b" stroke-width="3"/>
<text x="620" y="180" fill="{L}" font-family="monospace" font-size="15">SIGMOIDE 0..1</text><text x="620" y="220" fill="{C}" font-family="monospace" font-size="15">TANH −1..1</text><text x="620" y="260" fill="#ff6b6b" font-family="monospace" font-size="15">ReLU 0..∞</text>'''


def xor_body():
    return f'''<rect x="180" y="110" width="220" height="220" fill="{S}" stroke="{G}"/>
<rect x="420" y="110" width="220" height="220" fill="{S}" stroke="{G}"/>
<text x="290" y="180" text-anchor="middle" fill="{C}" font-family="monospace" font-size="30">●</text>
<text x="530" y="180" text-anchor="middle" fill="{L}" font-family="monospace" font-size="30">✕</text>
<text x="290" y="290" text-anchor="middle" fill="{L}" font-family="monospace" font-size="30">✕</text>
<text x="530" y="290" text-anchor="middle" fill="{C}" font-family="monospace" font-size="30">●</text>
<path d="M420 110 L420 330 M180 220 H640" stroke="{G}" stroke-dasharray="5 5"/>
<path d="M250 250 Q400 90 560 250" fill="none" stroke="{L}" stroke-width="3"/>
<text x="130" y="380" fill="{W}" font-family="Arial" font-size="14">Una sola recta no separa: hace falta una capa oculta</text>'''


def backprop_body():
    out = []
    for i, x in enumerate((130, 330, 530, 700)):
        out.append(f'<circle cx="{x}" cy="180" r="24" fill="{S}" stroke="{C}"/><text x="{x}" y="186" text-anchor="middle" fill="{W}" font-family="monospace" font-size="13">n{i}</text>')
        if i < 3:
            out.append(f'<path d="M{x+26} 180 H{x+[330,530,700][i]-28}" stroke="{L}" stroke-width="2"/>')
    for i, x in enumerate((130, 330, 530)):
        out.append(f'<path d="M{x+26} 280 H{x+[330,530,700][i]-28}" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="6 4"/>')
    out.append(f'<text x="400" y="120" text-anchor="middle" fill="{L}" font-family="monospace" font-size="14">FORWARD: predicción</text>')
    out.append(f'<text x="400" y="330" text-anchor="middle" fill="#ff6b6b" font-family="monospace" font-size="14">BACKWARD: repartir el error</text>')
    return "".join(out)


def xls_python_body():
    cells = "".join(f'<rect x="{70+c*55}" y="{120+r*40}" width="50" height="34" fill="{S}" stroke="#4b4b55"/>' for r in range(5) for c in range(4))
    code = "df = pd.read_csv('datos.csv')<br/>w = 0.5; b = 0<br/>y = w*x + b<br/>loss = ((y - y_true)**2).mean()"
    return f'''{cells}<text x="90" y="100" fill="{C}" font-family="monospace" font-size="13">EXCEL</text>
<path d="M320 220 H470" stroke="{L}" stroke-width="3"/><path d="M462 212 l10 8 -10 8" fill="none" stroke="{L}" stroke-width="3"/>
<rect x="490" y="120" width="250" height="210" fill="{S}" stroke="{L}"/>
<text x="510" y="100" fill="{L}" font-family="monospace" font-size="13">PYTHON / COLAB</text>
<text x="510" y="165" fill="{W}" font-family="monospace" font-size="14">df = pd.read_csv('datos.csv')</text>
<text x="510" y="200" fill="{W}" font-family="monospace" font-size="14">w = 0.5; b = 0</text>
<text x="510" y="235" fill="{W}" font-family="monospace" font-size="14">y = w*x + b</text>
<text x="510" y="270" fill="{W}" font-family="monospace" font-size="14">loss = ((y-y_true)**2).mean()</text>'''


def cnn_body():
    grid = "".join(f'<rect x="{100+c*44}" y="{110+r*44}" width="40" height="40" fill="{"#ccff00" if 1<=r<=3 and 1<=c<=3 else S}" stroke="#4b4b55" opacity="{.45 if 1<=r<=3 and 1<=c<=3 else 1}"/>' for r in range(5) for c in range(5))
    out = [grid, f'<text x="150" y="95" fill="{C}" font-family="monospace" font-size="13">IMAGEN (píxeles)</text>',
           f'<path d="M340 220 H430" stroke="{L}" stroke-width="2"/>',
           f'<rect x="450" y="150" width="130" height="130" fill="{S}" stroke="{L}"/>',
           f'<text x="515" y="135" text-anchor="middle" fill="{L}" font-family="monospace" font-size="13">KERNEL 3×3</text>',
           f'<path d="M590 215 H650" stroke="{L}" stroke-width="2"/>',
           f'<rect x="665" y="160" width="90" height="90" fill="{S}" stroke="{C}"/>',
           f'<text x="710" y="145" text-anchor="middle" fill="{C}" font-family="monospace" font-size="13">MAPA</text>']
    return "".join(out)


def rnn_body():
    out = []
    for i in range(4):
        x = 120 + i * 150
        out.append(f'<rect x="{x}" y="160" width="100" height="80" fill="{S}" stroke="{C}"/><text x="{x+50}" y="207" text-anchor="middle" fill="{W}" font-family="monospace">t{i+1}</text>')
        if i < 3:
            out.append(f'<path d="M{x+102} 200 H{x+146}" stroke="{L}" stroke-width="2"/>')
    out.append('<path d="M250 160 Q270 100 200 100 Q170 100 170 160" fill="none" stroke="#ff6b6b" stroke-width="2"/>')
    out.append('<text x="400" y="320" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">El estado oculto lleva memoria del pasado</text>')
    return "".join(out)


def atencion_body():
    tokens = ["El", "gato", "se", "sienta", "en", "la", "silla"]
    out = []
    for i, tok in enumerate(tokens):
        x = 60 + i * 100
        out.append(f'<rect x="{x}" y="150" width="86" height="46" fill="{S}" stroke="{C}"/><text x="{x+43}" y="179" text-anchor="middle" fill="{W}" font-family="monospace" font-size="13">{tok}</text>')
    out.append(f'<path d="M110 200 Q200 300 510 200" fill="none" stroke="{L}" stroke-width="4"/>')
    out.append(f'<path d="M210 200 Q300 280 410 200" fill="none" stroke="{L}" stroke-width="2" opacity=".6"/>')
    out.append('<text x="400" y="330" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">Cada token decide a qué otros atender</text>')
    return "".join(out)


def token_body():
    parts = [("Ins", L), ("truc", C), ("tura", L), ("mien", C), ("to", L), ("s", C)]
    out, x = [], 70
    for text, color in parts:
        w = 40 + len(text) * 15
        out.append(f'<rect x="{x}" y="170" width="{w}" height="60" fill="{color}" opacity=".18" stroke="{color}"/><text x="{x+w/2}" y="207" text-anchor="middle" fill="{color}" font-family="monospace" font-size="16">{text}</text>')
        x += w + 8
    out.append('<text x="400" y="300" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">El texto se divide en piezas: el modelo predice la siguiente</text>')
    return "".join(out)


def embeddings_body():
    import random
    random.seed(7)
    out = [f'<line x1="100" y1="350" x2="700" y2="350" stroke="{G}"/><line x1="100" y1="350" x2="100" y2="90" stroke="{G}"/>']
    for cluster, (cx, cy, color) in enumerate([(230, 200, L), (500, 160, C), (560, 300, "#ff6b6b")]):
        for _ in range(7):
            x = cx + random.randint(-45, 45)
            y = cy + random.randint(-40, 40)
            out.append(f'<circle cx="{x}" cy="{y}" r="7" fill="{color}" opacity=".8"/>')
        out.append(f'<text x="{cx}" y="{cy-65}" text-anchor="middle" fill="{color}" font-family="monospace" font-size="13">CONCEPTO {cluster+1}</text>')
    out.append('<text x="400" y="390" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">Significados cercanos → vectores cercanos</text>')
    return "".join(out)


def rag_body():
    boxes = [(60, "PREGUNTA", C), (250, "BUSCAR", L), (440, "DOCUMENTOS", C), (630, "RESPUESTA", L)]
    out = []
    for x, label, color in boxes:
        out.append(f'<rect x="{x}" y="170" width="130" height="70" fill="{S}" stroke="{color}"/><text x="{x+65}" y="211" text-anchor="middle" fill="{color}" font-family="monospace" font-size="13">{label}</text>')
        if x < 600:
            out.append(f'<path d="M{x+132} 205 H{x+246}" stroke="{L}" stroke-width="2"/>')
    out.append('<text x="400" y="310" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">Recuperar contexto primero, generar después</text>')
    return "".join(out)


def agente_body():
    out = [f'<circle cx="400" cy="220" r="62" fill="#ccff00" opacity=".12" stroke="{L}"/><text x="400" y="228" text-anchor="middle" fill="{L}" font-family="monospace" font-size="16">LLM</text>']
    for x, y, label in [(140, 140, "HERRAMIENTAS"), (640, 140, "MEMORIA"), (140, 320, "DATOS"), (640, 320, "ACCIÓN")]:
        out.append(f'<rect x="{x-55}" y="{y-25}" width="110" height="50" fill="{S}" stroke="{C}"/><text x="{x}" y="{y+5}" text-anchor="middle" fill="{C}" font-family="monospace" font-size="11">{label}</text>')
        out.append(f'<path d="M{x+(-55 if x<400 else 55)} {y} L400 220" stroke="{L}" stroke-width="1.5" stroke-dasharray="5 4"/>')
    out.append('<text x="400" y="380" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">Decide → ejecuta → observa → repite</text>')
    return "".join(out)


def drift_body():
    import math
    a = " ".join(f"{80+i*7},{320-130*math.exp(-((i-25)/10)**2)}" for i in range(60))
    b = " ".join(f"{80+i*7},{320-130*math.exp(-((i-38)/10)**2)}" for i in range(60))
    return f'''<polyline points="{a}" fill="none" stroke="{C}" stroke-width="3"/><polyline points="{b}" fill="none" stroke="#ff6b6b" stroke-width="3"/>
<text x="140" y="180" fill="{C}" font-family="monospace" font-size="14">ENTRENAMIENTO</text><text x="520" y="180" fill="#ff6b6b" font-family="monospace" font-size="14">PRODUCCIÓN</text>
<text x="400" y="380" text-anchor="middle" fill="#a1a1aa" font-family="Arial" font-size="14">Los datos cambian: el modelo se degrada en silencio</text>'''


def matriz_body():
    out = [f'<text x="120" y="110" fill="{C}" font-family="monospace" font-size="14">PESOS W</text>', f'<text x="520" y="110" fill="{L}" font-family="monospace" font-size="14">SESBOS b</text>']
    for r in range(4):
        for c in range(3):
            x, y = 120 + c * 90, 130 + r * 60
            out.append(f'<rect x="{x}" y="{y}" width="80" height="48" fill="{S}" stroke="#4b4b55"/><text x="{x+40}" y="{y+30}" text-anchor="middle" fill="{W}" font-family="monospace" font-size="14">w{r}{c}</text>')
    for r in range(4):
        y = 130 + r * 60
        out.append(f'<rect x="520" y="{y}" width="80" height="48" fill="#ccff00" opacity=".15" stroke="{L}"/><text x="560" y="{y+30}" text-anchor="middle" fill="{L}" font-family="monospace" font-size="14">b{r}</text>')
    return "".join(out)


def kmeans_body():
    import random
    random.seed(3)
    out = []
    for cluster, (cx, cy, color) in enumerate([(220, 180, L), (520, 200, C), (380, 340, "#ff6b6b")]):
        for _ in range(8):
            out.append(f'<circle cx="{cx+random.randint(-60,60)}" cy="{cy+random.randint(-50,50)}" r="6" fill="{color}" opacity=".75"/>')
        out.append(f'<circle cx="{cx}" cy="{cy}" r="14" fill="none" stroke="{color}" stroke-width="3"/><text x="{cx}" y="{cy+5}" text-anchor="middle" fill="{color}" font-family="monospace" font-size="11">μ{cluster+1}</text>')
    return "".join(out)


IMAGES = {
    "celdas": ("Anatomía mecánica en celdas", "NIVEL 00", cells_body(), "Entradas, parámetros y salida viven en bloques separados y auditables."),
    "vectores": ("Vectores, matrices y producto punto", "NIVEL 01", vectors_body(), "SUMAPRODUCTO y MMULT combinan estructuras sin arrastrar fórmulas."),
    "campana": ("Media, mediana y dispersión", "NIVEL 01", campana_body(), "La desviación estándar mide qué tan ancha es la campana."),
    "recta": ("La ecuación de la recta", "NIVEL 02", recta_body(), "y = w·x + b: inclinación y altura controlan la predicción."),
    "gradiente": ("Descenso del gradiente", "NIVEL 02", gradiente_body(), "La pendiente indica hacia dónde bajar; α define el tamaño del paso."),
    "confusion": ("Matriz de confusión", "NIVEL 02", confusion_body(), "Accuracy, precision y recall se leen desde cuatro celdas."),
    "neurona": ("Anatomía de una neurona", "NIVEL 03", neurona_body(), "Suma ponderada más sesgo, y después función de activación."),
    "activaciones": ("Funciones de activación", "NIVEL 03", activaciones_body(), "Sigmoide, tanh y ReLU: rango, saturación y pendiente."),
    "xor": ("El problema XOR", "NIVEL 03", xor_body(), "Una sola neurona no traza una frontera no lineal."),
    "backprop": ("Retropropagación", "NIVEL 04", backprop_body(), "El error viaja hacia atrás para saber qué aportó cada peso."),
    "xls-python": ("De Excel a Python", "BLOQUE II", xls_python_body(), "Celdas → arrays; fórmulas arrastradas → operaciones vectorizadas."),
    "cnn": ("Red convolucional", "NIVEL 06", cnn_body(), "Un kernel desliza sobre la imagen y resalta patrones locales."),
    "rnn": ("Red recurrente", "NIVEL 06", rnn_body(), "El estado oculto conserva memoria de pasos anteriores."),
    "atencion": ("Mecanismo de atención", "NIVEL 06", atencion_body(), "Cada token decide qué otros tokens son relevantes."),
    "token": ("Tokenización", "NIVEL 07", token_body(), "El modelo predice el siguiente token, no consulta respuestas fijas."),
    "embeddings": ("Embeddings semánticos", "NIVEL 07", embeddings_body(), "El significado se representa como cercanía entre vectores."),
    "rag": ("Arquitectura RAG", "NIVEL 08", rag_body(), "Recuperar información propia antes de generar la respuesta."),
    "agente": ("Ciclo de un agente", "NIVEL 08", agente_body(), "Herramientas + memoria + decisiones iterativas."),
    "drift": ("Deriva de datos", "NIVEL 08", drift_body(), "Monitorear después de production no es opcional."),
    "matriz": ("Pesos y sesgos por capa", "NIVEL 03", matriz_body(), "Conexiones entre capas: una matriz de pesos y un vector de sesgos."),
    "kmeans": ("K-Means en acción", "NIVEL 02", kmeans_body(), "Mover centros hasta que las agrupaciones se estabilizan."),
}

for key, (title, tag, body, caption) in IMAGES.items():
    with open(os.path.join(IMG, key + ".svg"), "w", encoding="utf-8") as f:
        f.write(frame(title, tag, body, caption))

# ---------- Datasets CSV ----------
DATASETS = {
    "regresion.csv": [["horas_estudio", "_calificacion"], [1, 52], [2, 55], [3, 61], [4, 64], [5, 70], [6, 72], [7, 78], [8, 82]],
    "xor.csv": [["x1", "x2", "y"], [0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]],
    "kmeans.csv": [["x", "y"], [1.2, 2.1], [1.5, 2.4], [1.1, 1.9], [5.0, 5.2], [5.4, 4.9], [4.8, 5.5], [8.2, 1.5], [8.6, 1.9], [7.9, 1.2]],
    "clasificacion.csv": [["ingresos", "deuda", " aprueba"], [2500, 300, 1], [3100, 500, 1], [1800, 900, 0], [4200, 200, 1], [2200, 1100, 0], [3500, 700, 1], [1500, 1200, 0]],
}
for name, rows in DATASETS.items():
    with open(os.path.join(DATA, name), "w", newline="", encoding="utf-8") as f:
        csv.writer(f).writerows(rows)

# ---------- XLSX mínimo (OOXML) ----------
def col_name(n):
    s = ""
    while n:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s


def make_xlsx(filename, sheets):
    ct = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
          '<Default Extension="xml" ContentType="application/xml"/>',
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>']
    for i in range(len(sheets)):
        ct.append(f'<Override PartName="/xl/worksheets/sheet{i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>')
    ct.append('</Types>')

    rels = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>',
            '</Relationships>']

    wb = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>']
    for i, (name, _) in enumerate(sheets):
        wb.append(f'<sheet name="{xesc(name)}" sheetId="{i+1}" r:id="rId{i+1}"/>')
    wb.append('</sheets></workbook>')

    wbr = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
           '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">']
    for i in range(len(sheets)):
        wbr.append(f'<Relationship Id="rId{i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet{i+1}.xml"/>')
    wbr.append('</Relationships>')

    path = os.path.join(XLSX, filename)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", "".join(ct))
        z.writestr("_rels/.rels", "".join(rels))
        z.writestr("xl/workbook.xml", "".join(wb))
        z.writestr("xl/_rels/workbook.xml.rels", "".join(wbr))
        for i, (_, rows) in enumerate(sheets):
            xml = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>']
            for ri, row in enumerate(rows, start=1):
                xml.append(f'<row r="{ri}">')
                for ci, val in enumerate(row, start=1):
                    ref = f"{col_name(ci)}{ri}"
                    if isinstance(val, str) and val.startswith("="):
                        xml.append(f'<c r="{ref}"><f>{xesc(val[1:])}</f></c>')
                    elif isinstance(val, (int, float)):
                        xml.append(f'<c r="{ref}"><v>{val}</v></c>')
                    else:
                        xml.append(f'<c r="{ref}" t="inlineStr"><is><t>{xesc(str(val))}</t></is></c>')
                xml.append('</row>')
            xml.append('</sheetData></worksheet>')
            z.writestr(f"xl/worksheets/sheet{i+1}.xml", "".join(xml))


make_xlsx("plantilla_base.xlsx", [("Entradas", [
    ["PLANTILLA BASE — IA sin Caja Negra"],
    ["feature_1", "feature_2", "target", "prediccion", "error"],
    [1, 2, 5, "=A3*$H$2+B3*$H$3+$H$4", "=C3-D3"],
    [2, 3, 7, "=A4*$H$2+B4*$H$3+$H$4", "=C4-D4"],
    [3, 1, 6, "=A5*$H$2+B5*$H$3+$H$4", "=C5-D5"],
    [], ["PARÁMETROS"], ["peso_1", 0.5], ["peso_2", 0.8], ["sesgo", 0.1], ["MAE", "=AVERAGE(ABS(E3:E5))"]
])])

epocas = [["época", "w", "b", "pérdida"], [0, 0, 0, ""]]
for i in range(1, 31):
    epocas.append([i, f"=B{i+1}+0.1*(4-B{i+1})", f"=C{i+1}+0.1*(2-C{i+1})", f"=(B{i+1}-4)^2+(C{i+1}-2)^2"])
make_xlsx("descenso_gradiente_30_epocas.xlsx", [("Epocas", epocas), ("Parametros", [["tasa_aprendizaje", 0.1], ["objetivo_w", 4], ["objetivo_b", 2]])])

make_xlsx("neurona_forward.xlsx", [("Neurona", [
    ["FORWARD PASS — 2 entradas, 1 neurona"],
    ["x1", "x2", "w1", "w2", "sesgo", "z", "sigmoide"],
    [0.8, 0.3, 0.5, -0.4, 0.1, "=A3*C3+B3*D3+E3", "=1/(1+EXP(-F3))"],
    [0.2, 0.9, 0.5, -0.4, 0.1, "=A4*C4+B4*D4+E4", "=1/(1+EXP(-F4))"]
])])

make_xlsx("regresion_lineal.xlsx", [("Regresion", [
    ["REGRESIÓN LINEAL — mueve w y b en A12:A13"],
    ["horas(x)", "nota(y)", "prediccion", "error"],
    [1, 52, "=$A$12*A3+$A$13", "=B3-C3"],
    [2, 55, "=$A$12*A4+$A$13", "=B4-C4"],
    [3, 61, "=$A$12*A5+$A$13", "=B5-C5"],
    [4, 64, "=$A$12*A6+$A$13", "=B6-C6"],
    [5, 70, "=$A$12*A7+$A$13", "=B7-C7"],
    [6, 72, "=$A$12*A8+$A$13", "=B8-C8"],
    [7, 78, "=$A$12*A9+$A$13", "=B9-C9"],
    [8, 82, "=$A$12*A10+$A$13", "=B10-C10"],
    [], ["peso w", 6.5], ["sesgo b", 46], ["MAE", "=AVERAGE(ABS(D3:D10))"], ["MSE", "=SUMPRODUCT(D3:D10,D3:D10)/COUNT(D3:D10)"]
])])

print("OK:", len(IMAGES), "SVG,", len(DATASETS), "CSV, 4 XLSX")
