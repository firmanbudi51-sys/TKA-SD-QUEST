import { DiagramId } from '../data/questions';

interface MathDiagramProps {
  id: DiagramId;
}

export function MathDiagram({ id }: MathDiagramProps) {
  if (id === 'tepung') {
    return (
      <svg viewBox="0 0 360 116" className="w-full max-w-[380px] h-auto" role="img" aria-label="Ilustrasi 4 1/2 kg tepung, 2/3 dipakai roti, sisa dibagi ke 3 wadah">
        <rect x="6" y="8" width="348" height="100" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Full flour bar */}
        <text x="20" y="30" fontSize="11.5" fontWeight="700" fill="#334155">Total tepung: 4 1/2 kg</text>
        <rect x="20" y="38" width="210" height="26" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
        <line x1="90" y1="38" x2="90" y2="64" stroke="#1D4ED8" strokeDasharray="3 3" />
        <line x1="160" y1="38" x2="160" y2="64" stroke="#1D4ED8" strokeDasharray="3 3" />
        <rect x="20" y="38" width="140" height="26" rx="7" fill="#3B82F6" />
        <text x="90" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">2/3 dipakai roti</text>
        <text x="195" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">sisa</text>
        {/* Arrow */}
        <path d="M238 51 L258 51" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <path d="M252 46 L259 51 L252 56" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* 3 bowls */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${266 + i * 28}, 36)`}>
            <path d="M2 18 Q12 34 22 18 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <ellipse cx="12" cy="18" rx="10" ry="3.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
            <text x="12" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">?</text>
          </g>
        ))}
        <text x="20" y="92" fontSize="11" fill="#64748B">Sisa tepung dibagi sama rata ke dalam 3 wadah.</text>
      </svg>
    );
  }

  if (id === 'bandingkan') {
    const cards = [
      { label: 'Desimal', value: '0,65', bg: '#EFF6FF', stroke: '#2563EB', ink: '#1E3A8A' },
      { label: 'Pecahan', value: '5/8', bg: '#ECFDF5', stroke: '#059669', ink: '#065F46' },
      { label: 'Persen', value: '64%', bg: '#FFFBEB', stroke: '#D97706', ink: '#92400E' },
    ];
    return (
      <svg viewBox="0 0 360 100" className="w-full max-w-[380px] h-auto" role="img" aria-label="Tiga kartu bilangan: 0,65, 5/8, dan 64%">
        {cards.map((c, i) => (
          <g key={c.value} transform={`translate(${12 + i * 116}, 10)`}>
            <rect width="104" height="80" rx="14" fill={c.bg} stroke={c.stroke} strokeWidth="2" />
            <text x="52" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill={c.ink}>{c.label}</text>
            <text x="52" y="58" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="22" fontWeight="600" fill="#0F172A">
              {c.value}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'lampu') {
    const lamps = [
      { name: 'Lampu A', interval: '6 mnt', color: '#EF4444', bg: '#FEE2E2' },
      { name: 'Lampu B', interval: '8 mnt', color: '#F59E0B', bg: '#FEF3C7' },
      { name: 'Lampu C', interval: '12 mnt', color: '#10B981', bg: '#D1FAE5' },
    ];
    return (
      <svg viewBox="0 0 360 112" className="w-full max-w-[380px] h-auto" role="img" aria-label="Tiga lampu A 6 menit, B 8 menit, C 12 menit menyala bersamaan pukul 07.15">
        <rect x="6" y="6" width="348" height="100" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {lamps.map((l, i) => (
          <g key={l.name} transform={`translate(${24 + i * 94}, 18)`}>
            <circle cx="34" cy="24" r="18" fill={l.bg} stroke={l.color} strokeWidth="2.5" />
            <circle cx="34" cy="24" r="9" fill={l.color} />
            <text x="34" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{l.name}</text>
            <text x="34" y="74" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#475569">tiap {l.interval}</text>
          </g>
        ))}
        <line x1="296" y1="22" x2="296" y2="90" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="325" y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">Mulai</text>
        <text x="325" y="64" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13.5" fontWeight="700" fill="#1D4ED8">07.15</text>
      </svg>
    );
  }

  if (id === 'paket') {
    const items = [
      { label: 'Buku', qty: '48', color: '#1D4ED8', bg: '#DBEAFE' },
      { label: 'Pulpen', qty: '72', color: '#059669', bg: '#D1FAE5' },
      { label: 'Kotak Susu', qty: '96', color: '#D97706', bg: '#FEF3C7' },
    ];
    return (
      <svg viewBox="0 0 360 100" className="w-full max-w-[380px] h-auto" role="img" aria-label="48 buku, 72 pulpen, dan 96 kotak susu dibagi rata">
        {items.map((it, i) => (
          <g key={it.label} transform={`translate(${12 + i * 116}, 10)`}>
            <rect width="104" height="80" rx="14" fill={it.bg} stroke={it.color} strokeWidth="2" />
            <text x="52" y="42" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="24" fontWeight="700" fill={it.color}>
              {it.qty}
            </text>
            <text x="52" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
              {it.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'bak') {
    return (
      <svg viewBox="0 0 360 148" className="w-full max-w-[380px] h-auto" role="img" aria-label="Bak air balok 90 cm x 50 cm x 60 cm terisi 3/5 bagian">
        <rect x="6" y="6" width="348" height="136" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Tank isometric box */}
        <g transform="translate(52, 22)">
          {/* Empty back top */}
          <polygon points="0,24 44,0 172,0 128,24" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          {/* Left side empty */}
          <polygon points="0,24 0,94 128,94 128,24" fill="#F1F5F9" stroke="#475569" strokeWidth="1.5" />
          {/* Right side empty */}
          <polygon points="128,24 172,0 172,70 128,94" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          {/* Water 3/5 filled (height = 42 of 70) */}
          <polygon points="0,52 44,28 172,28 128,52" fill="#7DD3FC" fillOpacity="0.85" stroke="#0284C7" strokeWidth="1.2" />
          <polygon points="0,52 0,94 128,94 128,52" fill="#38BDF8" fillOpacity="0.78" stroke="#0284C7" strokeWidth="1.5" />
          <polygon points="128,52 172,28 172,70 128,94" fill="#0EA5E9" fillOpacity="0.85" stroke="#0284C7" strokeWidth="1.5" />
          {/* Labels */}
          <text x="64" y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0C4A6E">Terisi 3/5</text>
          <text x="64" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Kosong: ? L</text>
          <text x="64" y="112" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#0F172A">90 cm</text>
          <text x="164" y="96" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#0F172A">50 cm</text>
          <text x="-10" y="64" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#0F172A">60 cm</text>
        </g>
        <text x="275" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Target</text>
        <text x="275" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">1 liter =</text>
        <text x="275" y="88" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#0F172A">1.000 cm³</text>
      </svg>
    );
  }

  if (id === 'taman') {
    return (
      <svg viewBox="0 0 360 148" className="w-full max-w-[380px] h-auto" role="img" aria-label="Taman persegi panjang 24 m x 16 m dengan kolam persegi 6 m di tengah">
        <rect x="6" y="6" width="348" height="136" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Garden */}
        <rect x="74" y="24" width="212" height="98" rx="8" fill="#BBF7D0" stroke="#15803D" strokeWidth="2.2" />
        {/* Center square pond */}
        <rect x="155" y="48" width="50" height="50" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <text x="180" y="71" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0C4A6E">Kolam</text>
        <text x="180" y="84" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#0C4A6E">6 × 6 m</text>
        {/* Outer labels */}
        <text x="180" y="136" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" fill="#166534">24 m</text>
        <text x="64" y="77" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" fill="#166534">16 m</text>
        <text x="112" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#14532D">Taman (?)</text>
      </svg>
    );
  }

  if (id === 'bus') {
    return (
      <svg viewBox="0 0 360 112" className="w-full max-w-[380px] h-auto" role="img" aria-label="Rute bus 180 km dari Kota X pukul 06.00 ke Kota Y dengan istirahat 30 menit">
        <rect x="6" y="6" width="348" height="100" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Road line */}
        <line x1="56" y1="62" x2="304" y2="62" stroke="#1D4ED8" strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="62" x2="304" y2="62" stroke="#DBEAFE" strokeWidth="2" strokeDasharray="8 8" />
        {/* Kota X */}
        <circle cx="56" cy="62" r="10" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="56" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Kota X</text>
        <text x="56" y="88" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#1D4ED8">06.00</text>
        {/* Rest stop */}
        <rect x="138" y="28" width="84" height="22" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <text x="180" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">Istirahat 30 mnt</text>
        <text x="180" y="88" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" fill="#334155">180 km</text>
        {/* Kota Y */}
        <circle cx="304" cy="62" r="10" fill="#059669" stroke="#FFFFFF" strokeWidth="2.5" />
        <text x="304" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Kota Y</text>
        <text x="304" y="88" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#059669">Tiba ?</text>
      </svg>
    );
  }

  if (id === 'segitiga') {
    return (
      <svg viewBox="0 0 360 144" className="w-full max-w-[380px] h-auto" role="img" aria-label="Segitiga dengan sudut 48 derajat, 57 derajat, dan sudut ketiga belum diketahui">
        <rect x="6" y="6" width="348" height="132" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <polygon points="82,114 278,114 196,26" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Angle arcs */}
        <text x="116" y="106" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700" fill="#1E3A8A">48°</text>
        <text x="234" y="106" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700" fill="#1E3A8A">57°</text>
        <text x="193" y="56" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13" fontWeight="700" fill="#DC2626">?°</text>
        <text x="180" y="130" textAnchor="middle" fontSize="10.5" fill="#64748B">Jumlah sudut dalam segitiga = 180°</text>
      </svg>
    );
  }

  if (id === 'nilai_rina') {
    const scores = [
      { label: 'U1', val: 78 },
      { label: 'U2', val: 84 },
      { label: 'U3', val: 90 },
      { label: 'U4', val: 76 },
      { label: 'x', val: 83, mystery: true },
    ];
    return (
      <svg viewBox="0 0 360 146" className="w-full max-w-[380px] h-auto" role="img" aria-label="Nilai ulangan Rina 78, 84, 90, 76, dan x dengan target rata-rata 83">
        <rect x="6" y="6" width="348" height="134" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Target average line at 83 */}
        <line x1="28" y1="54" x2="332" y2="54" stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="330" y="48" textAnchor="end" fontSize="10" fontWeight="700" fill="#B45309">Rata-rata 83</text>
        {scores.map((s, i) => {
          const barH = Math.max(20, (s.val - 50) * 1.65);
          const x = 44 + i * 58;
          const y = 112 - barH;
          return (
            <g key={s.label}>
              <rect
                x={x}
                y={y}
                width="36"
                height={barH}
                rx="6"
                fill={s.mystery ? '#FEF3C7' : '#3B82F6'}
                stroke={s.mystery ? '#D97706' : '#1D4ED8'}
                strokeWidth="1.8"
                strokeDasharray={s.mystery ? '4 3' : undefined}
              />
              <text x={x + 18} y={y - 6} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill={s.mystery ? '#B45309' : '#0F172A'}>
                {s.mystery ? '?' : s.val}
              </text>
              <text x={x + 18} y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">{s.label}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (id === 'perpustakaan') {
    const days = [
      { label: 'Sen', val: 28, color: '#3B82F6' },
      { label: 'Sel', val: 34, color: '#2563EB' },
      { label: 'Rab', val: 22, color: '#60A5FA' },
      { label: 'Kam', val: 36, color: '#1D4ED8' },
    ];
    return (
      <svg viewBox="0 0 360 144" className="w-full max-w-[380px] h-auto" role="img" aria-label="Grafik batang pengunjung perpustakaan Senin 28, Selasa 34, Rabu 22, Kamis 36">
        <rect x="6" y="6" width="348" height="132" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="24" y="26" fontSize="11.5" fontWeight="700" fill="#334155">Pengunjung Perpustakaan (orang)</text>
        <line x1="36" y1="108" x2="324" y2="108" stroke="#CBD5E1" strokeWidth="1.5" />
        {days.map((d, i) => {
          const barH = d.val * 1.9;
          const x = 58 + i * 68;
          const y = 108 - barH;
          return (
            <g key={d.label}>
              <rect x={x} y={y} width="42" height={barH} rx="7" fill={d.color} />
              <text x={x + 21} y={y - 6} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="700" fill="#0F172A">
                {d.val}
              </text>
              <text x={x + 21} y="125" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // akuarium_bonus
  return (
    <svg viewBox="0 0 360 152" className="w-full max-w-[380px] h-auto" role="img" aria-label="Akuarium 80 cm x 40 cm x 50 cm dengan tinggi air 40 cm">
      <rect x="6" y="6" width="348" height="140" rx="14" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1.5" />
      <g transform="translate(52, 24)">
        {/* Glass top */}
        <polygon points="0,22 44,0 176,0 132,22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        {/* Empty front */}
        <polygon points="0,22 0,94 132,94 132,22" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
        {/* Empty side */}
        <polygon points="132,22 176,0 176,72 132,94" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        {/* Water filled 40 of 50 cm (4/5 = 58px of 72px) */}
        <polygon points="0,36 44,14 176,14 132,36" fill="#7DD3FC" fillOpacity="0.88" stroke="#0369A1" strokeWidth="1.2" />
        <polygon points="0,36 0,94 132,94 132,36" fill="#38BDF8" fillOpacity="0.72" stroke="#0369A1" strokeWidth="1.5" />
        <polygon points="132,36 176,14 176,72 132,94" fill="#0EA5E9" fillOpacity="0.82" stroke="#0369A1" strokeWidth="1.5" />
        {/* Two cute tiny fish */}
        <g transform="translate(38, 66)">
          <ellipse cx="0" cy="0" rx="7" ry="4" fill="#F59E0B" />
          <polygon points="-6,0 -11,-4 -11,4" fill="#D97706" />
          <circle cx="3" cy="-1" r="1" fill="#0F172A" />
        </g>
        <g transform="translate(92, 54)">
          <ellipse cx="0" cy="0" rx="6" ry="3.5" fill="#F97316" />
          <polygon points="5,0 10,-3.5 10,3.5" fill="#EA580C" />
          <circle cx="-2.5" cy="-1" r="0.9" fill="#0F172A" />
        </g>
        {/* Dimension labels */}
        <text x="66" y="112" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="700" fill="#0C4A6E">80 cm</text>
        <text x="166" y="96" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700" fill="#0C4A6E">40 cm</text>
        <text x="-10" y="64" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="700" fill="#0C4A6E">50 cm</text>
        {/* Water height marker */}
        <text x="66" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#082F49">Tinggi air: 40 cm</text>
      </g>
      <text x="282" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">Soal Bonus</text>
      <text x="282" y="70" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0C4A6E">Akuarium</text>
      <text x="282" y="90" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#334155">1 L = 1.000 cm³</text>
    </svg>
  );
}
