import * as React from 'react';

// Each graph uses the same SVG viewBox, so that lengths and angles survive resizing.
const blue = '#4283ee';
const warm = '#df7829';
const ink = 'currentColor';
const fmt = (n: number, precision = 1) =>
  n.toFixed(precision).replace('.', ',');
const rad = Math.PI / 180;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = ink,
  dashed = false,
  weight = 2
) => (
  <line
    {...{ x1, y1, x2, y2 }}
    stroke={color}
    strokeWidth={weight}
    strokeDasharray={dashed ? '6 5' : undefined}
  />
);
const label = (
  x: number,
  y: number,
  text: string,
  anchor: 'start' | 'end' | 'middle' = 'middle'
) => (
  <text x={x} y={y} textAnchor={anchor} fill={ink}>
    {text}
  </text>
);
const dot = (cx: number, cy: number, fill = blue, r = 5) => (
  <circle {...{ cx, cy, r, fill }} />
);
function plot(
  fn: (x: number) => [number, number],
  color = blue,
  dashed = false
) {
  return (
    <polyline
      stroke={color}
      strokeDasharray={dashed ? '7 5' : undefined}
      strokeWidth={3}
      fill="none"
      points={range(241)
        .map(i =>
          fn(i / 240)
            .map(n => n.toFixed(2))
            .join(',')
        )
        .join(' ')}
    />
  );
}

type Experiment = {
  title: string;
  prompt: string;
  variable: string;
  min: number;
  max: number;
  step: number;
  start: number;
  draw: (value: number) => {
    picture: React.ReactNode;
    readout: string;
    setting: string;
  };
};

function defineExperiments<K extends string>(registry: Record<K, Experiment>) {
  return registry;
}

const experiments = defineExperiments({
  distance: {
    title: 'Път и средна скорост',
    prompt:
      'Проследи наклона на пунктира. Защо не се променя от шестата до осмата секунда?',
    variable: 'Време',
    min: 1,
    max: 10,
    start: 5,
    step: 0.1,
    draw(t) {
      const travel = (u: number) =>
        u <= 4 ? u : u <= 6 ? 4 + 4 * (u - 4) : u <= 8 ? 12 + 2 * (u - 6) : 16;
      const x = (u: number) => 54 + 36 * u;
      const y = (s: number) => 208 - 10 * s;
      const s = travel(t);
      return {
        setting: fmt(t) + ' s',
        readout:
          'Изминати са ' +
          fmt(s) +
          ' m. Средната скорост дотук е ' +
          fmt(s / t, 2) +
          ' m/s.',
        picture: (
          <>
            {line(54, 24, 54, 208)}
            {line(54, 208, 464, 208)}
            {label(14, 22, 's, m', 'start')}
            {label(475, 191, 't, s', 'end')}
            {[0, 4, 8, 12, 16].map(u => (
              <g key={u}>
                {label(38, y(u) + 6, String(u), 'end')}
                {line(54, y(u), 414, y(u), ink, true, 0.5)}
              </g>
            ))}
            {[0, 2, 4, 6, 8, 10].map(u => (
              <g key={u}>
                {label(x(u), 230, String(u))}
                {dot(x(u), y(travel(u)), blue, 4)}
              </g>
            ))}
            {plot(a => [x(10 * a), y(travel(10 * a))])}
            {line(54, 208, x(t), y(s), warm, true, 3)}
            {line(x(t), 208, x(t), y(s), ink, true, 1)}
            {dot(x(t), y(s), warm, 7)}
          </>
        ),
      };
    },
  },
  throw: {
    title: 'Докъде стига топката?',
    prompt:
      'Началната скорост е 14 m/s, височината е 2 m, а g = 9,8 m/s². Потърси най-далечното падане. Пунктирът огражда всички достижими точки при тези условия.',
    variable: 'Ъгъл',
    min: 0,
    max: 85,
    start: 55,
    step: 0.1,
    draw(angle) {
      const a = angle * rad,
        vx = 14 * Math.cos(a),
        vy = 14 * Math.sin(a);
      const time = (vy + Math.sqrt(vy * vy + 39.2)) / 9.8;
      const dist = time * vx;
      const x = (u: number) => 50 + 16 * u,
        y = (v: number) => 218 - 16 * v;
      return {
        setting: fmt(angle) + '°',
        readout:
          'Полет за ' +
          fmt(time, 2) +
          ' s до ' +
          fmt(dist, 2) +
          ' m по хоризонтала.',
        picture: (
          <>
            {line(50, 26, 50, 218)}
            {line(39, 218, 454, 218)}
            {label(43, 18, 'm', 'end')}
            {label(448, 239, 'm')}
            {[0, 5, 10, 15, 20].map(u => (
              <g key={u}>
                {label(x(u), 240, String(u))}
                {line(x(u), 218, x(u), 222)}
              </g>
            ))}
            {[2, 5, 10].map(u => (
              <g key={u}>
                {label(37, y(u) + 6, String(u), 'end')}
                {line(45, y(u), 50, y(u))}
              </g>
            ))}
            {plot(f => [x(f * Math.sqrt(480)), y(12 - 12 * f * f)], warm, true)}
            {plot(f => [
              x(dist * f),
              y(2 + vy * time * f - 4.9 * (time * f) ** 2),
            ])}
            {dot(x(0), y(2))}
            {dot(x(dist), y(0))}
          </>
        ),
      };
    },
  },
  fit: {
    title: 'Коя права минава най-близо до деветте точки?',
    prompt:
      'НОФ 2024, областен кръг, 12. клас. По осите са x = ln(V / 1000 L) и y = ln(p / 1 atm). При всяко γ правата минава през средната точка. Намали сумата от квадратите на остатъците. Долу отклоненията са показани в по-едър мащаб.',
    variable: 'Показател γ',
    min: 1.4,
    max: 1.9,
    start: 1.5,
    step: 0.001,
    draw(gamma) {
      const data = [0.96, 1.15, 1.53, 1.83, 2.27, 3.25, 4.43, 7.51, 14.3].map(
        (p, i) => [Math.log((10 - i) / 5), Math.log(p)]
      );
      const b = data.reduce((s, [u, v]) => s + v + gamma * u, 0) / data.length;
      const residuals = data.map(([u, v]) => v - b + gamma * u);
      const x = (u: number) => 275 + 220 * u;
      const y = (v: number) => 126 - 35 * v;
      return {
        setting: fmt(gamma, 3),
        readout:
          'Сума от квадратите ' +
          fmt(
            residuals.reduce((s, r) => s + r * r, 0),
            5
          ) +
          '. Свободен член b = ' +
          fmt(b, 3) +
          '.',
        picture: (
          <>
            {line(62, 126, 444, 126)}
            {line(275, 16, 275, 142)}
            {label(35, 24, 'y')}
            {label(455, 132, 'x')}
            {label(35, 201, 'r')}
            {line(62, 195, 444, 195)}
            {plot(f => {
              const u = f * 1.65 - 0.94;
              return [x(u), y(b - gamma * u)];
            })}
            {data.map(([u, v], i) => (
              <g key={i}>
                {dot(x(u), y(v), warm, 4)}
                {line(x(u), 195, x(u), 195 - 145 * residuals[i], warm)}
                {dot(x(u), 195 - 145 * residuals[i], warm, 4)}
              </g>
            ))}
            {[-0.8, -0.4, 0, 0.4].map(u => (
              <g key={u}>{label(x(u), 155, fmt(u))}</g>
            ))}
          </>
        ),
      };
    },
  },
  lever: {
    title: 'Равновесие на лост',
    prompt:
      'Лостът е лек, деленията са през 10 cm. Премести дясната тежест. Преди да погледнеш числата, предвиди в коя посока ще се завърти лостът, ако го пуснеш.',
    variable: 'Дясно рамо',
    min: 10,
    max: 60,
    step: 5,
    start: 25,
    draw(d) {
      return {
        setting: d + ' cm',
        readout:
          'Моменти около опората 1,80 N·m и ' +
          fmt((4 * d) / 100, 2) +
          ' N·m. ' +
          (d === 45
            ? 'Равновесие.'
            : d < 45
            ? 'Левият край тръгва надолу.'
            : 'Десният край тръгва надолу.'),
        picture: (
          <>
            <path
              d="M225 103 L190 180 H260 Z"
              stroke={ink}
              fill="none"
              strokeWidth="2"
            />
            {line(151, 180, 302, 180)}
            {line(20, 100, 465, 100, ink, false, 5)}
            {range(12).map(i => (
              <g key={i}>{line(35 + 38 * i, 89, 35 + 38 * i, 100)}</g>
            ))}
            {label(168, 71, '30 cm')}
            {label(225 + 1.9 * d, 71, String(d) + ' cm')}
            {[
              [111, 6, blue],
              [225 + 3.8 * d, 4, warm],
            ].map(([pos, w, c]: [number, number, string]) => (
              <g key={pos}>
                {line(pos, 100, pos, 145)}
                <rect
                  x={pos - 19}
                  y={145}
                  width="38"
                  height={w * 8}
                  rx="3"
                  fill={c}
                />
                {label(pos, 221, w + ' N')}
              </g>
            ))}
            {dot(225, 101, ink)}
          </>
        ),
      };
    },
  },
  lens: {
    title: 'Два лъча през събирателна леща',
    prompt:
      'Фокусното разстояние е 10 cm. Премести предмета от 30 cm до 15 cm. Кога образът е също толкова голям, колкото предмета?',
    variable: 'Разстояние до лещата',
    min: 15,
    max: 30,
    step: 0.5,
    start: 25,
    draw(u) {
      const v = (10 * u) / (u - 10),
        left = 240 - u * 7,
        right = 240 + v * 7,
        bottom = 117 + (40 * v) / u;
      return {
        setting: fmt(u) + ' cm',
        readout:
          'Образът е обърнат, на ' +
          fmt(v) +
          ' cm зад лещата. Размерът му е ' +
          fmt(v / u, 2) +
          ' пъти този на предмета.',
        picture: (
          <>
            {line(12, 117, 468, 117)}
            <path
              d="M240 16 Q266 117 240 226 Q214 117 240 16"
              stroke={blue}
              strokeWidth="2"
              fill={blue}
              fillOpacity={0.1}
            />
            {line(left, 77, 240, 77, warm)}
            {line(240, 77, right, bottom, warm)}
            {line(left, 77, right, bottom, blue)}
            {line(left, 117, left, 78, ink, false, 3)}
            {line(right, 117, right, bottom, ink, false, 3)}
            <path
              d={
                'M' +
                (left - 6) +
                ' 86 l6 -11 6 11 M' +
                (right - 6) +
                ' ' +
                (bottom - 9) +
                ' l6 11 6 -11'
              }
              fill={ink}
            />
            {label(left, 59, 'A')}
            {label(right, bottom + 23, 'A′')}
            {[170, 310].map(p => (
              <g key={p}>
                {dot(p, 117, ink, 3)}
                {label(p, p < 240 ? 142 : 105, 'F')}
              </g>
            ))}
          </>
        ),
      };
    },
  },
  mix: {
    title: 'Къде ще спре термометърът?',
    prompt:
      'Смеси 200 g вода при 20 °C с вода при 80 °C в идеално изолиран съд с пренебрежим топлинен капацитет. Кога крайната температура е точно 50 °C?',
    variable: 'Маса на горещата вода',
    min: 50,
    max: 600,
    step: 10,
    start: 100,
    draw(m) {
      const t = (200 * 20 + m * 80) / (200 + m);
      const points: [number, number, string, string][] = [
        [72, 20, blue, '200 g'],
        [224, 80, warm, m + ' g'],
        [395, t, '#9981de', 200 + m + ' g'],
      ];
      return {
        setting: m + ' g',
        readout:
          'Студената вода се затопля с ' +
          fmt(t - 20) +
          ' °C, а горещата се охлажда с ' +
          fmt(80 - t) +
          ' °C.',
        picture: (
          <>
            {points.map(([x, v, c, mass], i) => (
              <g key={i}>
                <rect
                  x={x - 30}
                  y={191 - 1.6 * v}
                  width="60"
                  height={1.6 * v}
                  rx="2"
                  fill={c}
                  fillOpacity={0.75}
                />
                {label(x, 179 - 1.6 * v, fmt(v) + ' °C')}
                {label(x, 223, mass)}
              </g>
            ))}
            {line(23, 191, 444, 191)}
            {label(146, 118, '+')}
            {label(307, 118, '→')}
          </>
        ),
      };
    },
  },
  cycle: {
    title: 'Работа за един цикъл',
    prompt:
      'Газът се разширява от 1 L до 4 L при по-високото налягане и се свива при 100 kPa. Сравни площта с разликата между двете работи. Един kPa·L е един джаул.',
    variable: 'Горно налягане',
    min: 100,
    max: 400,
    step: 10,
    start: 300,
    draw(p) {
      const top = 216 - p * 0.43;
      return {
        setting: p + ' kPa',
        readout:
          'Газът извършва ' +
          3 * p +
          ' J при разширението и −300 J при свиването. Общо ' +
          3 * (p - 100) +
          ' J.',
        picture: (
          <>
            {line(68, 32, 68, 216)}
            {line(68, 216, 455, 216)}
            {label(17, 21, 'p, kPa', 'start')}
            {label(466, 239, 'V, L', 'end')}
            {[100, 200, 300, 400].map(v => (
              <g key={v}>
                {label(55, 222 - 0.43 * v, String(v), 'end')}
                {line(68, 216 - 0.43 * v, 425, 216 - 0.43 * v, ink, true, 0.6)}
              </g>
            ))}
            {[1, 2, 3, 4].map(v => (
              <g key={v}>
                {label(68 + 80 * v, 238, String(v))}
                {line(68 + 80 * v, 216, 68 + 80 * v, 40, ink, true, 0.5)}
              </g>
            ))}
            <rect
              x={148}
              y={top}
              width={240}
              height={173 - top}
              fill={blue}
              fillOpacity={0.13}
              stroke={blue}
              strokeWidth={2}
            />
            {line(148, top, 388, top, warm, false, 3)}
            <path d={'M253 ' + (top - 6) + ' l14 6 -14 6 Z'} fill={warm} />
            <path d="M253 167 l-14 6 14 6 Z" fill={blue} />
          </>
        ),
      };
    },
  },
  divider: {
    title: 'Два резистора и един източник',
    prompt:
      'Източникът е идеален. Първият резистор е 20 Ω. Предвиди какво става с тока и напрежението върху втория резистор, ако удвоиш съпротивлението му.',
    variable: 'Второ съпротивление',
    min: 5,
    max: 100,
    step: 5,
    start: 40,
    draw(r) {
      const i = 12 / (20 + r);
      return {
        setting: r + ' Ω',
        readout:
          'Токът е ' +
          fmt(1000 * i, 1) +
          ' mA. Сборът на падовете на напрежение е 12 V.',
        picture: (
          <>
            <path
              d="M61 79 H420 V167 H61 Z"
              stroke={ink}
              strokeWidth="2"
              fill="none"
            />
            <rect
              x={53}
              y={113}
              width={16}
              height={20}
              fill="white"
              className="dark:fill-gray-900"
            />
            {line(35, 113, 87, 113, ink, false, 3)}
            {line(49, 133, 73, 133, ink, false, 3)}
            {label(24, 111, '+')}
            {label(105, 130, '12 V')}
            <rect x={122} y={65} width={92} height={28} fill={blue} />
            <rect x={259} y={65} width={92} height={28} fill={warm} />
            {label(168, 49, '20 Ω')}
            {label(305, 49, r + ' Ω')}
            {label(168, 121, fmt(20 * i, 2) + ' V')}
            {label(305, 121, fmt(r * i, 2) + ' V')}
            <rect
              x={61}
              y={199}
              width={(359 * 20) / (20 + r)}
              height={15}
              rx="2"
              fill={blue}
            />
            <rect
              x={61 + (359 * 20) / (20 + r)}
              y={199}
              width={(359 * r) / (20 + r)}
              height={15}
              rx="2"
              fill={warm}
            />
          </>
        ),
      };
    },
  },
  capacitor: {
    title: 'Зареждане през резистор',
    prompt:
      'Свържи мислено незареден кондензатор от 100 μF през 10 kΩ към идеален източник от 6 V. Сравни напрежението на кондензатора с оставащия пад върху резистора.',
    variable: 'Време',
    min: 0,
    max: 5,
    step: 0.01,
    start: 1,
    draw(t) {
      const x = (a: number) => 50 + 78 * a,
        y = (v: number) => 211 - 28 * v,
        u = 6 * Math.exp(-t);
      return {
        setting: fmt(t, 2) + ' s',
        readout:
          'На кондензатора има ' +
          fmt(6 - u, 2) +
          ' V, а на резистора ' +
          fmt(u, 2) +
          ' V. Токът е ' +
          fmt(u / 10, 3) +
          ' mA.',
        picture: (
          <>
            {line(50, 27, 50, 211)}
            {line(50, 211, 454, 211)}
            {label(12, 21, 'U, V', 'start')}
            {label(476, 236, 't, s', 'end')}
            {[0, 2, 4, 6].map(v => (
              <g key={v}>
                {label(32, y(v) + 6, String(v))}
                {line(50, y(v), 440, y(v), ink, true, 0.5)}
              </g>
            ))}
            {range(6).map(v => (
              <g key={v}>{label(x(v), 234, String(v))}</g>
            ))}
            {plot(a => [x(a * 5), y(6 - 6 * Math.exp(-a * 5))])}
            {plot(a => [x(a * 5), y(6 * Math.exp(-a * 5))], warm, true)}
            {line(x(t), 42, x(t), 211, ink, true, 1)}
            {dot(x(t), y(6 - u))}
            {dot(x(t), y(u), warm)}
            {label(355, 30, 'кондензатор')}
            {label(349, 186, 'резистор')}
          </>
        ),
      };
    },
  },
  modes: {
    title: 'Възли на опъната струна',
    prompt:
      'Двата края на струна с дължина 1,2 m са закрепени. Скоростта на вълните е 60 m/s. Преброй полувълните между краищата. Пунктирът е другото крайно положение.',
    variable: 'Номер на трептенето',
    min: 1,
    max: 8,
    step: 1,
    start: 3,
    draw(n) {
      return {
        setting: String(n),
        readout:
          'Вътрешни възли ' +
          (n - 1) +
          '. Дължина на вълната ' +
          fmt(2.4 / n, 3) +
          ' m. Честота ' +
          25 * n +
          ' Hz.',
        picture: (
          <>
            {line(30, 119, 450, 119, ink, true, 1)}
            {line(30, 80, 30, 158, ink, false, 5)}
            {line(450, 80, 450, 158, ink, false, 5)}
            {plot(a => [30 + 420 * a, 119 - 69 * Math.sin(Math.PI * n * a)])}
            {plot(
              a => [30 + 420 * a, 119 + 69 * Math.sin(Math.PI * n * a)],
              warm,
              true
            )}
            {range(n + 1).map(i => (
              <g key={i}>{dot(30 + (420 * i) / n, 119, ink, 4)}</g>
            ))}
            {line(30, 212, 450, 212)}
            {line(30, 207, 30, 217)}
            {line(450, 207, 450, 217)}
            {label(240, 236, '1,2 m')}
          </>
        ),
      };
    },
  },
  resonance: {
    title: 'Къде е максимумът на амплитудата?',
    prompt:
      'При постоянна амплитуда на силата сравни отклонението със статичното отклонение. Променяй ζ = γ/ω₀. Пунктирът е при честотата на незатихващия осцилатор.',
    variable: 'Относително затихване ζ',
    min: 0.1,
    max: 1,
    step: 0.01,
    start: 0.26,
    draw(d) {
      const mag = (r: number) => 1 / Math.hypot(1 - r * r, 2 * d * r);
      const peak = Math.sqrt(Math.max(0, 1 - 2 * d * d));
      return {
        setting: fmt(d, 2),
        readout:
          'Максимум при ω/ω₀ = ' +
          fmt(peak, 3) +
          '. Амплитудата там е ' +
          fmt(mag(peak), 2) +
          ' пъти статичното отклонение.',
        picture: (
          <>
            {line(51, 29, 51, 212)}
            {line(51, 212, 450, 212)}
            {line(231, 28, 231, 212, warm, true)}
            {label(16, 21, 'A/A₀', 'start')}
            {label(470, 236, 'ω/ω₀', 'end')}
            {[0, 1, 2, 3, 4, 5].map(v => (
              <g key={v}>
                {label(35, 218 - 34 * v, String(v))}
                {line(51, 212 - 34 * v, 411, 212 - 34 * v, ink, true, 0.5)}
              </g>
            ))}
            {[0, 0.5, 1, 1.5, 2].map(w => (
              <g key={w}>
                {label(51 + 180 * w, 236, String(w).replace('.', ','))}
              </g>
            ))}
            {plot(a => [51 + 360 * a, 212 - 34 * mag(2 * a)])}
            {dot(51 + 180 * peak, 212 - 34 * mag(peak), warm)}
          </>
        ),
      };
    },
  },
  ellipse: {
    title: 'Звездата е във фокуса',
    prompt:
      'Голямата полуос остава 1 астрономическа единица. Проследи как се променят двете крайни разстояния, когато орбитата се издължава. Може ли сборът им да се промени?',
    variable: 'Ексцентрицитет',
    min: 0,
    max: 0.92,
    step: 0.01,
    start: 0.55,
    draw(e) {
      const fx = 240 - 105 * e,
        b = 105 * Math.sqrt(1 - e * e);
      return {
        setting: fmt(e, 2),
        readout:
          'Най-близката точка е на ' +
          fmt(1 - e, 2) +
          ' а.е., а най-далечната на ' +
          fmt(1 + e, 2) +
          ' а.е. Отношението на скоростите там е ' +
          fmt((1 + e) / (1 - e), 2) +
          '.',
        picture: (
          <>
            <ellipse
              cx="240"
              cy="124"
              rx="105"
              ry={b}
              stroke={blue}
              strokeWidth="2.5"
              fill={blue}
              fillOpacity={0.06}
            />
            {line(135, 124, 345, 124, ink, true, 1)}
            {line(240, 124 - b, 240, 124 + b, ink, true, 1)}
            {dot(fx, 124, warm, 6)}
            {dot(135, 124, blue, 4)}
            {dot(345, 124, blue, 4)}
            {label(120, 130, 'перицентър', 'end')}
            {label(361, 130, 'апоцентър', 'start')}
            {label(fx, 105, 'F')}
          </>
        ),
      };
    },
  },
  moon: {
    title: 'Каква част от лунния диск е светла?',
    prompt:
      'Слънчевите лъчи идват отдясно. Вляво виждаш орбитата от север, вдясно диска от Земята в идеализиран модел. Намери двете положения с половин осветен диск.',
    variable: 'Ъгъл от новолуние',
    min: 0,
    max: 360,
    step: 1,
    start: 65,
    draw(a) {
      const c = Math.cos(a * rad),
        s = Math.sin(a * rad),
        lit = (1 - c) / 2;
      const dark = '#243450',
        light = '#f4c754';
      const edge = a <= 180 ? 1 : -1;
      const points = (side: number, offset: number) =>
        range(81).map(i => {
          const phi = Math.PI * (i / 80 + offset);
          return (
            371 + 72 * side * Math.sin(phi) + ',' + (122 - 72 * Math.cos(phi))
          );
        });
      const mx = 120 + 86 * c,
        my = 122 - 86 * s;
      return {
        setting: a + '°',
        readout:
          'Осветена част от видимия диск ' +
          fmt(lit * 100, 1) +
          '%. ' +
          (a === 0 || a === 360
            ? 'Новолуние.'
            : a === 180
            ? 'Пълнолуние.'
            : a < 180
            ? 'Луната расте.'
            : 'Луната намалява.'),
        picture: (
          <>
            <circle
              cx="120"
              cy="122"
              r="86"
              stroke={ink}
              strokeDasharray="4 4"
              fill="none"
              opacity={0.4}
            />
            {line(120, 122, mx, my, ink, true, 1)}
            {dot(120, 122, blue, 13)}
            {label(120, 154, 'Земя')}
            {dot(mx, my, dark, 11)}
            <path
              d={'M' + mx + ' ' + (my - 11) + ' a11 11 0 0 1 0 22 Z'}
              fill={light}
            />
            {[77, 122, 167].map(y => (
              <g key={y}>
                {line(278, y, 234, y, warm)}
                <path d={'M244 ' + (y - 5) + ' l-12 5 12 5 Z'} fill={warm} />
              </g>
            ))}
            {dot(371, 122, dark, 72)}
            <polygon
              points={[...points(edge, 0), ...points(-edge * c, 1)].join(' ')}
              fill={light}
            />
            {label(371, 230, 'От Земята')}
          </>
        ),
      };
    },
  },
  clock: {
    title: 'Два хода на светлинния часовник',
    prompt:
      'Огледалата са на 1,5 m едно от друго. В системата на часовника светлината се връща за 10 ns при c ≈ 3·10⁸ m/s. Сравни пътя ѝ в лабораторията при различни скорости на часовника.',
    variable: 'Скорост v/c',
    min: 0,
    max: 0.94,
    step: 0.01,
    start: 0.8,
    draw(beta) {
      const g = 1 / Math.sqrt(1 - beta * beta),
        h = 73,
        dx = h * beta * g;
      return {
        setting: fmt(beta, 2),
        readout:
          'Лабораторно време ' +
          fmt(10 * g, 2) +
          ' ns. Изминат път на светлината ' +
          fmt(3 * g, 2) +
          ' m, преместване на часовника ' +
          fmt(3 * g * beta, 2) +
          ' m.',
        picture: (
          <>
            {line(240 - dx, 155, 240 + dx, 155, ink, true, 1)}
            {line(240 - dx, 155, 240, 82, blue, false, 3)}
            {line(240, 82, 240 + dx, 155, warm, true, 3)}
            {line(240, 82, 240, 155, ink, true, 1)}
            {line(222, 82, 258, 82, ink, false, 4)}
            {[240 - dx, 240 + dx].map((x, i) => (
              <g key={i}>
                {line(x - 17, 155, x + 17, 155, ink, false, 4)}
                {dot(x, 155, i ? warm : blue)}
              </g>
            ))}
            {label(240, 56, 'отражение')}
            {label(240, 192, 'излъчване и връщане')}
            {line(22, 82, 22, 155)}
            {line(18, 82, 26, 82)}
            {line(18, 155, 26, 155)}
            {label(30, 124, '1,5 m', 'start')}
          </>
        ),
      };
    },
  },
  refraction: {
    title: 'Лъч от вода към въздух',
    prompt:
      'Ъглите се мерят от нормалата. За водата приеми показател на пречупване 4/3. Увеличи ъгъла до момента, в който няма преминаващ лъч. Дължините на линиите не показват интензитета.',
    variable: 'Ъгъл на падане',
    min: 0,
    max: 89,
    step: 0.1,
    start: 40,
    draw(a) {
      const s = (4 * Math.sin(a * rad)) / 3,
        dx = 104 * Math.sin(a * rad),
        dy = 104 * Math.cos(a * rad);
      return {
        setting: fmt(a) + '°',
        readout:
          s > 1
            ? 'Пълно вътрешно отражение. Ъгълът на отражение е ' + fmt(a) + '°.'
            : 'Ъгъл на пречупване ' +
              fmt(Math.asin(s) / rad) +
              '°. Ъгъл на отражение ' +
              fmt(a) +
              '°.',
        picture: (
          <>
            <rect
              x="14"
              y="124"
              width="452"
              height="118"
              fill={blue}
              fillOpacity={0.11}
            />
            {line(14, 124, 466, 124)}
            {line(240, 10, 240, 242, ink, true, 1)}
            {line(240 - dx, 124 + dy, 240, 124, blue, false, 3)}
            {line(240, 124, 240 + dx, 124 + dy, warm, true, 3)}
            {s <= 1 &&
              line(
                240,
                124,
                240 + 104 * s,
                124 - 104 * Math.sqrt(1 - s * s),
                blue,
                false,
                3
              )}
            {dot(240 - dx, 124 + dy, blue)}
            {label(37, 99, 'въздух', 'start')}
            {label(37, 152, 'вода', 'start')}
            {label(230, 26, 'нормала', 'end')}
          </>
        ),
      };
    },
  },
});

export default function HandoutLab({
  kind,
}: {
  kind: keyof typeof experiments;
}): JSX.Element {
  const { title, prompt, variable, min, max, start, step, draw } =
    experiments[kind];
  const [value, setValue] = React.useState(start);
  const { picture, readout, setting } = draw(value);
  return (
    <figure className="my-7 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 sm:p-5 text-gray-800 dark:text-gray-100 text-sm leading-6">
      <figcaption className="text-left">
        <div className="font-semibold text-base mb-1">{title}</div>
        {prompt}
      </figcaption>
      <svg
        role="img"
        aria-label={title + ' · ' + setting}
        viewBox="0 0 480 250"
        className="mx-auto w-full max-w-lg my-2"
        fontSize="18"
      >
        {picture}
      </svg>
      <label className="block font-medium">
        <span className="flex items-center justify-between gap-2">
          <span>{variable}</span>
          <span className="tabular-nums text-blue-700 dark:text-blue-300">
            {setting}
          </span>
        </span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={event => setValue(event.currentTarget.valueAsNumber)}
          aria-label={variable}
          aria-valuetext={setting}
          className="block w-full h-9 cursor-pointer accent-blue-600"
        />
      </label>
      <output
        className="block text-sm tabular-nums leading-5"
        aria-live="polite"
      >
        {readout}
      </output>
    </figure>
  );
}
