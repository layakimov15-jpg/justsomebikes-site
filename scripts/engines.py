# Generates animated SVG engine diagrams (SMIL) for the engine-layouts guide.
D = 1.0  # seconds per crank revolution (slowed for readability)
CX, CY = 120, 150
Y, Y2, INK, MET, CYL = '#FFCC00', '#FFB000', '#0B0B10', '#C9CBD4', '#2A2B35'

def cyl(angle, offset_x, phase, w=38, h=78, dist=26, fire_phase=None):
    """One cylinder at `angle` degrees from vertical (rotation about the crank), piston phase 0..1 (0 = TDC)."""
    beg = -phase * D
    fbeg = -((fire_phase if fire_phase is not None else phase) * D)
    top = CY - dist - h
    px = CX + offset_x - w / 2 + 4
    pw = w - 8
    return f'''<g transform="rotate({angle} {CX} {CY})">
  <rect x="{CX+offset_x-w/2}" y="{top}" width="{w}" height="{h}" rx="6" fill="{CYL}" stroke="#454756" stroke-width="2"/>
  <circle cx="{CX+offset_x}" cy="{top+8}" r="9" fill="{Y}" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.22;.25;.32;1" dur="{2*D}s" begin="{fbeg}s" repeatCount="indefinite"/></circle>
  <g><animateTransform attributeName="transform" type="translate" values="0 0;0 30;0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="{D}s" begin="{beg}s" repeatCount="indefinite"/>
    <rect x="{px}" y="{top+16}" width="{pw}" height="24" rx="4" fill="{MET}"/>
    <rect x="{px}" y="{top+20}" width="{pw}" height="3" fill="#8E91A0"/><rect x="{px}" y="{top+26}" width="{pw}" height="3" fill="#8E91A0"/>
    <line x1="{CX+offset_x}" y1="{top+40}" x2="{CX+offset_x}" y2="{top+70}" stroke="{MET}" stroke-width="5" stroke-linecap="round"/>
  </g>
</g>'''

def crank():
    return f'''<g><animateTransform attributeName="transform" type="rotate" from="0 {CX} {CY}" to="360 {CX} {CY}" dur="{D}s" repeatCount="indefinite"/>
  <circle cx="{CX}" cy="{CY}" r="24" fill="#1C1D26" stroke="#454756" stroke-width="2"/><circle cx="{CX}" cy="{CY-14}" r="5" fill="{Y}"/><circle cx="{CX}" cy="{CY}" r="4" fill="{MET}"/></g>'''

def svg(body, label):
    return f'<svg viewBox="0 0 240 200" role="img" aria-label="{label}"><rect width="240" height="200" rx="14" fill="{INK}"/>{body}{crank()}</svg>'

E = []
E.append(('Single', '1 cylinder · thump', svg(cyl(0, 0, 0), 'Animated single-cylinder engine')))
E.append(('Parallel twin', '2 cylinders, 270° crank', svg(cyl(0, -24, 0) + cyl(0, 24, .75), 'Animated parallel-twin engine')))
E.append(('V-twin', '2 cylinders in a V', svg(cyl(-38, 0, 0, dist=22) + cyl(38, 0, .21, dist=22), 'Animated V-twin engine')))
E.append(('Boxer', 'flat twin, pistons punch out', svg(cyl(-90, 0, 0, dist=24) + cyl(90, 0, 0, dist=24, fire_phase=1), 'Animated boxer engine')))
E.append(('Triple', '3 cylinders, 120° apart', svg(cyl(0, -40, 0, w=34) + cyl(0, 0, 1/3, w=34) + cyl(0, 40, 2/3, w=34), 'Animated inline-triple engine')))
E.append(('Inline-four', '4 in a row, revs high', svg(cyl(0, -51, 0, w=30) + cyl(0, -17, .5, w=30, fire_phase=.25) + cyl(0, 17, .5, w=30, fire_phase=.75) + cyl(0, 51, 0, w=30, fire_phase=.5), 'Animated inline-four engine')))
E.append(('V4', '2 + 2 cylinders in a V', svg(cyl(-38, -14, 0, w=26, dist=22) + cyl(-38, 14, .5, w=26, dist=22, fire_phase=.75) + cyl(38, -14, .25, w=26, dist=22) + cyl(38, 14, .75, w=26, dist=22, fire_phase=.5), 'Animated V4 engine')))

html = '<div class="engine-grid">\n' + '\n'.join(f'<div class="eng">{s}<b>{n}</b><span>{d}</span></div>' for n, d, s in E) + '\n</div>'
import sys; open(sys.argv[1], 'w').write(html); print('ok', len(html))
