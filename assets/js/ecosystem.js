// Renders the "Wellness universe, connected" diagram: nodes ringed around
// Wellnaq, with particles continuously flowing inward along curved paths.
(function () {
  const target = document.getElementById('ecosystem-svg-target');
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Two categories so the diagram reads at a glance: who travels, and what wellness covers.
  const travelNodes = ['Travellers', 'Hotels', 'Resorts', 'Airlines', 'Travel Companies', 'Destinations'];
  const wellnessNodes = ['Spa', 'Fitness', 'Nutrition', 'Sleep', 'Recovery', 'Mindfulness', 'Nature', 'Practitioners'];
  const nodes = travelNodes.map(n => ({ label: n, kind: 'travel' }))
    .concat(wellnessNodes.map(n => ({ label: n, kind: 'wellness' })));

  const isMobile = window.innerWidth < 640;
  const size = isMobile ? 380 : 660;
  const cx = size / 2, cy = size / 2;
  const radius = isMobile ? 148 : 262;
  const centerR = isMobile ? 44 : 62;

  const colors = {
    travel: { dot: '#2F41DD', ring: '#B9C2F5', text: '#55575C', stroke: 'none' },
    wellness: { dot: '#CCF179', ring: '#E3F5B4', text: '#55575C', stroke: '#8FB84B' }
  };

  let paths = '';
  let particles = '';
  let dots = '';
  let labels = '';

  nodes.forEach((node, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    // Gentle curve toward the center rather than a straight line — feels less mechanical.
    const midAngle = angle - 0.05;
    const midR = radius * 0.55;
    const mx = cx + midR * Math.cos(midAngle);
    const my = cy + midR * Math.sin(midAngle);

    const pathId = `eco-path-${i}`;
    const c = colors[node.kind];
    const d = `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${cx} ${cy}`;
    paths += `<path id="${pathId}" d="${d}" fill="none" stroke="${c.ring}" stroke-width="1" opacity="0.55"/>`;

    if (!prefersReduced) {
      const dur = 3.2 + (i % 4) * 0.3;
      const particleCount = 2;
      for (let p = 0; p < particleCount; p++) {
        const begin = ((i * 0.18) + p * (dur / particleCount)).toFixed(2);
        particles += `
          <circle r="${isMobile ? 2.6 : 3.2}" fill="${c.dot}" ${c.stroke !== 'none' ? `stroke="${c.stroke}" stroke-width="1"` : ''}>
            <animateMotion dur="${dur}s" repeatCount="indefinite" begin="${begin}s" rotate="auto">
              <mpath href="#${pathId}"/>
            </animateMotion>
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="${dur}s" repeatCount="indefinite" begin="${begin}s"/>
          </circle>`;
      }
    }

    // Label pill, offset outward from the node so text never collides with lines.
    const anchor = Math.cos(angle) > 0.2 ? 'start' : Math.cos(angle) < -0.2 ? 'end' : 'middle';
    const dx = Math.cos(angle) * (isMobile ? 15 : 18);
    const dy = Math.sin(angle) * (isMobile ? 15 : 18) + 3.5;
    const fontSize = isMobile ? 9 : 10.5;
    const textWidth = node.label.length * fontSize * 0.62 + 14;
    const pillX = anchor === 'end' ? x + dx - textWidth : anchor === 'middle' ? x + dx - textWidth / 2 : x + dx;

    dots += `<circle class="eco-node-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isMobile ? 4 : 5}" fill="${c.dot}" stroke="${c.stroke}" stroke-width="${c.stroke === 'none' ? 0 : 1.4}"/>`;
    labels += `
      <g>
        <rect class="eco-node-pill" x="${(pillX - 2).toFixed(1)}" y="${(y + dy - fontSize - 3).toFixed(1)}" width="${(textWidth + 4).toFixed(1)}" height="${fontSize + 8}" rx="8"/>
        <text class="eco-node-label" x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" font-size="${fontSize}" fill="${c.text}">${node.label}</text>
      </g>`;
  });

  const centerGlowR = centerR + (isMobile ? 14 : 20);

  const svg = `
  <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img"
       aria-label="Diagram showing Wellnaq at the centre of a connected network. Travel and hospitality nodes — travellers, hotels, resorts, airlines, travel companies and destinations — and wellness nodes — spa, fitness, nutrition, sleep, recovery, mindfulness, nature and practitioners — sit around the edge, each with a line flowing inward to Wellnaq.">
    <g>${paths}</g>
    <g>${particles}</g>
    <circle class="eco-center-glow" cx="${cx}" cy="${cy}" r="${centerGlowR}" fill="#CCF179" opacity="0.45"/>
    <g>${dots}</g>
    <g>${labels}</g>
    <circle cx="${cx}" cy="${cy}" r="${centerR}" fill="#2F41DD"/>
    <circle cx="${cx}" cy="${cy}" r="${centerR + 10}" fill="none" stroke="#CCF179" stroke-width="1.5" opacity="0.7"/>
    <text x="${cx}" y="${cy + (isMobile ? 4 : 5)}" text-anchor="middle" font-family="Lora, serif" font-weight="700" font-size="${isMobile ? 13 : 16}" fill="#FFFFFF" letter-spacing="0">WELLNAQ</text>
  </svg>`;

  target.innerHTML = `<div class="eco-canvas">${svg}</div>`;

  const legend = document.createElement('div');
  legend.className = 'eco-legend';
  legend.innerHTML = `
    <span class="eco-legend-item"><span class="eco-legend-swatch" style="background:#2F41DD;"></span>Travel &amp; hospitality</span>
    <span class="eco-legend-item"><span class="eco-legend-swatch" style="background:#CCF179; border:1px solid #8FB84B;"></span>Wellness</span>`;
  target.parentElement.insertBefore(legend, target.nextSibling);
})();
