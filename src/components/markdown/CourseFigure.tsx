import * as React from 'react';

// All coordinates, including label sizes, scale together in a 460 × 236 viewBox.
// Arrows are paths, so multiple illustrations never share an SVG marker id.
const ink = 'currentColor',
  blue = '#3685da',
  warm = '#e5782b',
  sea = '#14a390';
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke = ink,
  dash = false,
  width = 1.8
) => (
  <line
    {...{ x1, y1, x2, y2, stroke }}
    strokeWidth={width}
    strokeDasharray={dash ? '6 5' : undefined}
  />
);
const curve = (d: string, stroke = ink, fill = 'none', strokeWidth = 2) => (
  <path {...{ d, stroke, fill, strokeWidth }} />
);
const box = (
  x: number,
  y: number,
  width: number,
  height: number,
  fill = blue,
  opacity = 0.18
) => <rect {...{ x, y, width, height, fill, opacity }} />;
const text = (
  x: number,
  y: number,
  value: string,
  anchor: 'start' | 'middle' | 'end' = 'middle',
  size = 15
) => (
  <text {...{ x, y }} textAnchor={anchor} fill={ink} fontSize={size}>
    {value}
  </text>
);
const dot = (cx: number, cy: number, fill = blue, r = 4) => (
  <circle {...{ cx, cy, r, fill }} />
);
const ring = (
  cx: number,
  cy: number,
  r: number,
  stroke = ink,
  dash = false
) => (
  <circle
    {...{ cx, cy, r, stroke }}
    fill="none"
    strokeWidth={2}
    strokeDasharray={dash ? '5 4' : undefined}
  />
);
function arrow(x: number, y: number, a: number, b: number, stroke = ink) {
  const L = Math.hypot(a - x, b - y),
    i = (a - x) / L,
    j = (b - y) / L;
  return (
    <>
      {line(x, y, a, b, stroke, false, 2.2)}
      {curve(
        'M' +
          a +
          ' ' +
          b +
          ' l' +
          (-9 * i + 4 * j) +
          ' ' +
          (-9 * j - 4 * i) +
          ' l' +
          -8 * j +
          ' ' +
          8 * i +
          ' Z',
        stroke,
        stroke,
        1
      )}
    </>
  );
}
function plot(fn: (t: number) => [number, number], stroke = blue, n = 100) {
  return (
    <polyline
      points={seq(n + 1)
        .map(i => fn(i / n).join(','))
        .join(' ')}
      fill="none"
      strokeWidth="2.6"
      stroke={stroke}
    />
  );
}
const diagrams = {
  basis: {
    caption:
      'Вляво вторият център е в центъра на равностранния триъгълник. Вдясно първите шест максимума са по-слаби от следващите шест при еднакви разсейващи центрове.',
    draw: () => {
      const hex = (r: number, angle: number, size: number) =>
        seq(6).map(i => {
          const t = angle + (i * Math.PI) / 3;
          return (
            <g key={i}>
              {dot(346 + r * Math.cos(t), 106 + r * Math.sin(t), blue, size)}
            </g>
          );
        });
      return (
        <>
          {line(226, 20, 226, 186, ink, true)}
          {curve('M31 161L105 32.83L179 161Z', blue, 'rgba(54,133,218,.08)')}
          {arrow(31, 161, 105, 118.28, warm)}
          {dot(31, 161, blue, 5)}
          {dot(179, 161, blue, 5)}
          {dot(105, 32.83, blue, 5)}
          {dot(105, 118.28, warm, 5)}
          {text(106, 181, 'a₁')}
          {text(48, 91, 'a₂')}
          {text(73, 124, 'b')}
          {hex(46, Math.PI / 6, 3.7)}
          {hex(46 * Math.sqrt(3), 0, 7.4)}
          {dot(346, 106, ink, 7.4)}
          {text(107, 218, 'Елементарна група')}
          {text(347, 218, 'Дифракционни петна')}
        </>
      );
    },
  },
  beach: {
    caption:
      'Подвижната точка P определя двата прави участъка. Ъглите в условието за минимум се измерват спрямо нормалата към брега.',
    draw: () => {
      return (
        <>
          {box(20, 115, 420, 112, blue, 0.16)}
          {line(20, 115, 440, 115, blue)}
          {line(250, 14, 250, 222, ink, true)}
          {line(72, 40, 250, 115, warm, false, 3)}
          {line(250, 115, 344, 196, sea, false, 3)}
          {line(72, 40, 72, 115, ink, true)}
          {line(344, 115, 344, 196, ink, true)}
          {text(58, 78, 'a')}
          {text(361, 157, 'b')}
          {text(132, 61, 'v₁')}
          {text(319, 157, 'v₂')}
          {curve('M250 72A43 43 0 0 0 210.37 98.3', ink)}
          {curve('M250 157A42 42 0 0 0 281.81 142.41', ink)}
          {text(221, 69, 'θ₁')}
          {text(276, 172, 'θ₂')}
          {dot(72, 40, warm)}
          {dot(250, 115, ink)}
          {dot(344, 196, sea)}
          {text(72, 28, 'A')}
          {text(269, 108, 'P')}
          {text(344, 219, 'B')}
          {text(156, 138, 'x')}
          {text(309, 105, 'L − x')}
          {text(54, 206, 'вода')}
        </>
      );
    },
  },
  braking: {
    caption:
      'Площите от 0 до 2 s и от 2 до 2,5 s дават общо −6 N·s. Тогава импулсът става нула, макар силата да остава насочена наляво.',
    draw: () => {
      return (
        <>
          {arrow(50, 47, 432, 47)}
          {arrow(50, 195, 50, 12)}
          {text(41, 19, 'F, N', 'end')}
          {text(435, 34, 't, s', 'end')}
          {curve('M50 47L218 175V47Z', 'none', 'rgba(54,133,218,.27)', 0)}
          {box(218, 47, 42, 128, blue, 0.5)}
          {box(260, 47, 126, 128, warm, 0.2)}
          {curve('M50 47L218 175H386V47', ink)}
          {line(260, 47, 260, 175, ink, true)}
          {line(50, 175, 218, 175, ink, true)}
          {text(33, 181, '−4')}
          {text(217, 34, '2')}
          {text(260, 34, '2,5')}
          {text(386, 34, '4')}
          {text(158, 82, '−4')}
          {text(239, 103, '−2')}
          {text(323, 103, '−6')}
          {text(260, 209, 'v = 0')}
          {line(260, 177, 260, 191)}
        </>
      );
    },
  },
  cap: {
    caption:
      'Силите по нормалата са радиални. Вертикалната им сума се намира чрез проекция върху кръга с радиус R sin θ₀.',
    draw: () => {
      return (
        <>
          {ring(212, 124, 98, ink, true)}
          {curve(
            'M133.6 65.2A98 98 0 0 1 290.4 65.2',
            blue,
            'rgba(54,133,218,.15)',
            3
          )}
          {line(133.6, 65.2, 290.4, 65.2, blue)}
          {line(212, 13, 212, 124, ink, true)}
          {line(212, 124, 290.4, 65.2)}
          {dot(212, 124)}
          {curve('M212 89A35 35 0 0 1 240 103', warm)}
          {text(231, 84, 'θ₀')}
          {text(266, 107, 'R')}
          {text(212, 147, 'O')}
          {line(212, 26, 352, 26, ink, true)}
          {line(290.4, 65.2, 352, 65.2, ink, true)}
          {line(341, 26, 341, 65.2)}
          {text(359, 51, 'h')}
          {arrow(290.4, 65.2, 324, 40, warm)}
          {arrow(133.6, 65.2, 89.6, 32.2, warm)}
          {text(75, 32, 'n')}
          {text(249, 60, 'R sin θ₀', 'middle', 13)}
        </>
      );
    },
  },
  capacitor: {
    caption:
      'Напрежението върху резистора спада линейно с пренесения заряд. Оцветеното лице е отделената топлина.',
    draw: () => {
      return (
        <>
          {arrow(59, 186, 436, 186)}
          {arrow(59, 186, 59, 14)}
          {curve('M59 45L376 186H59Z', 'none', 'rgba(54,133,218,.19)')}
          {line(59, 45, 376, 186, blue, false, 3)}
          {text(30, 49, '9 V')}
          {text(78, 25, 'Uᵣ', 'start')}
          {text(438, 212, 'q', 'end')}
          {text(362, 211, '12 μC')}
          {text(158, 150, '54 μJ')}
          {text(47, 205, '0')}
          {dot(59, 45, warm)}
          {dot(376, 186, warm)}
        </>
      );
    },
  },
  cars: {
    caption:
      'До третата секунда задната кола е по-бърза. Тогава разстоянието е най-малко. Разликата на изминатите пътища е лицето между двете графики.',
    draw: () => {
      return (
        <>
          {arrow(50, 198, 434, 198)}
          {arrow(50, 198, 50, 15)}
          {text(62, 21, 'v, m/s', 'start')}
          {text(453, 218, 't, s', 'end')}
          {curve('M50 48H120L260 138Z', 'none', 'rgba(225,120,36,.32)')}
          {curve('M260 138L353.33 198H400Z', 'none', 'rgba(54,133,218,.3)')}
          {line(50, 48, 400, 198, blue, false, 2.8)}
          {curve('M50 48H120L353.33 198', warm, 'none', 2.8)}
          {dot(260, 138, sea, 5)}
          {line(260, 138, 260, 198, ink, true)}
          {line(50, 138, 260, 138, ink, true)}
          {text(37, 54, '20', 'end')}
          {text(37, 143, '8', 'end')}
          {text(119, 218, '1')}
          {text(260, 218, '3')}
          {text(350, 218, '4⅓')}
          {text(401, 218, '5')}
          {line(247, 40, 272, 40, warm, false, 3)}
          {text(283, 45, 'задна кола', 'start')}
          {line(247, 69, 272, 69, blue, false, 3)}
          {text(283, 74, 'предна кола', 'start')}
        </>
      );
    },
  },
  catenary: {
    caption:
      'Двата клона на кабела се срещат под ъгъл. При лампата вертикалните съставки на двата опъна са по 5 N. При всяка опора вертикалната съставка е 16 N.',
    draw: () => {
      const b = Math.asinh(5 / 12),
        a = Math.asinh(16 / 12) - b;
      return (
        <>
          {[-1, 1].map(k => (
            <g key={k}>
              {plot(t => [
                230 + 148 * k * t,
                171 - (148 / a) * (Math.cosh(b + t * a) - Math.cosh(b)),
              ])}
              {line(230 + 148 * k, 22, 230 + 148 * k, 210, ink, false, 4)}
              {dot(
                230 + 148 * k,
                171 - (148 / a) * (Math.cosh(b + a) - Math.cosh(b)),
                ink,
                4
              )}
              {arrow(230, 171, 230 + 84 * k, 136, warm)}
            </g>
          ))}
          {line(230, 171, 314, 171, sea, true)}
          {line(314, 171, 314, 136, sea, true)}
          {arrow(230, 171, 230, 222, ink)}
          {dot(230, 171, warm, 7)}
          {text(247, 218, '10 N', 'start')}
          {text(279, 190, '12 N')}
          {text(321, 161, '5 N', 'start')}
          {text(230, 46, 'H = 12 N')}
          {text(230, 72, 'V₁ = 16 N')}
          {text(230, 108, 'V₀ = 5 N')}
        </>
      );
    },
  },
  clocks: {
    caption:
      'Двата часовника вървят еднакво бързо. Сигналите пътуват по 8 s, а числата на един и същ хоризонтален ред се различават с 5 s.',
    draw: () => {
      return (
        <>
          {arrow(112, 12, 112, 224)}
          {arrow(345, 12, 345, 224)}
          {text(50, 22, 'А')}
          {text(408, 22, 'Б')}
          {[12, 20, 26, 34].map((t, i) => {
            const y = 25 + (t - 12) * 8;
            return (
              <g key={t}>
                {text(88, y + 5, String(t), 'end')}
                {text(366, y + 5, String(t + 5), 'start')}
                {line(105, y, 353, y, ink, true)}
                {dot(112, y, i === 0 || i === 3 ? blue : ink, 3.8)}
                {dot(345, y, i === 1 || i === 2 ? warm : ink, 3.8)}
              </g>
            );
          })}
          {arrow(112, 25, 345, 89, blue)}
          {arrow(345, 137, 112, 201, blue)}
          {line(345, 89, 345, 137, warm, false, 4)}
          {text(243, 45, '8 s')}
          {text(242, 193, '8 s')}
          {text(245, 119, 'изчакване 6 s')}
        </>
      );
    },
  },
  coil: {
    caption:
      'Осем навивки имат осем диаметъра между външните ръбове и седем между центровете на първата и последната.',
    draw: () => {
      return (
        <>
          {box(20, 89, 422, 56, ink, 0.07)}
          {line(20, 89, 442, 89)}
          {line(20, 145, 442, 145)}
          {seq(8).map(i => (
            <g key={i}>
              <rect
                x={87 + 36 * i}
                y={68}
                width={36}
                height={99}
                rx={17}
                fill="#3685da22"
                stroke={blue}
                strokeWidth={2}
              />
            </g>
          ))}
          {[87, 375].map(x => (
            <g key={x}>{line(x, 30, x, 104, ink, true)}</g>
          ))}
          {line(87, 41, 375, 41, warm)}
          {arrow(122, 41, 87, 41, warm)}
          {arrow(340, 41, 375, 41, warm)}
          {text(230, 28, '8d')}
          {[105, 357].map(x => (
            <g key={x}>
              {dot(x, 150, sea)}
              {line(x, 150, x, 207, ink, true)}
            </g>
          ))}
          {line(105, 196, 357, 196, sea)}
          {arrow(156, 196, 105, 196, sea)}
          {arrow(309, 196, 357, 196, sea)}
          {text(231, 219, '7d')}
        </>
      );
    },
  },
  cone: {
    caption:
      'Всеки фронт е окръжност в сечението на конуса. Радиусът към точката на допиране е перпендикулярен на общата допирателна.',
    draw: () => {
      return (
        <>
          {[194, 136, 78].map(d => (
            <g key={d}>
              {ring(356 - d, 116, d / 2, blue)}
              {dot(356 - d, 116, blue, 3)}
            </g>
          ))}
          {line(36, 116, 354, 116, ink, true)}
          {arrow(356, 116, 435, 116)}
          {text(410, 105, 'v')}
          {line(356, 116, 166, 6.3, warm, false, 2.4)}
          {line(356, 116, 166, 225.7, warm, false, 2.4)}
          {line(162, 116, 210.5, 200, ink)}
          {dot(210.5, 200, warm)}
          {curve('M204.5 189.6l10.4 -6l6 10.4', ink, 'none', 1.3)}
          {text(145, 165, 'cτ')}
          {text(162, 105, 'O')}
          {text(355, 101, 'S')}
          {text(387, 193, 'OS = vτ')}
          {curve('M317 116A39 39 0 0 0 322.22 135.5')}
          {text(299, 135, 'α')}
        </>
      );
    },
  },
  cool: {
    caption:
      'За всеки пет минути остава ¾ от разликата спрямо стайната температура. Пунктирът вдясно е предсказание.',
    draw: () => {
      const pt = (t: number): [number, number] => [
        53 + 22 * t,
        187 - 144 * Math.pow(0.75, t / 5),
      ];
      return (
        <>
          {arrow(53, 199, 443, 199)}
          {arrow(53, 199, 53, 14)}
          {text(96, 23, 't, °C', 'start')}
          {text(440, 221, 'min', 'end')}
          {line(53, 187, 429, 187, ink, true)}
          {text(40, 192, '20', 'end')}
          {plot(x => pt(10 * x))}
          <g strokeDasharray="5 5">{plot(x => pt(10 + 5 * x), warm)}</g>
          {[0, 5, 10, 15].map((n, i) => {
            const [x, y] = pt(n);
            return (
              <g key={n}>
                {line(x, y, x, 199, ink, true)}
                {dot(x, y, i < 3 ? blue : warm, 4.5)}
                {text(x + 11, y - 9, ['68', '56', '47', '40,25'][i], 'start')}
                {text(x, 220, String(n))}
              </g>
            );
          })}
        </>
      );
    },
  },
  cycles: {
    caption:
      'Графиките се пресичат при срещата. Вертикалният отрязък между тях дава разстоянието в избран момент.',
    draw: () => {
      return (
        <>
          {arrow(44, 195, 440, 195)}
          {arrow(44, 195, 44, 14)}
          {text(33, 23, 'x, m', 'end')}
          {text(440, 215, 't, s', 'end')}
          {line(44, 195, 386, 33, blue, false, 3)}
          {curve('M44 114L272 60L386 87', warm, 'none', 3)}
          {line(272, 60, 272, 195, ink, true)}
          {line(310, 69, 310, 195, ink, true)}
          {dot(310, 69, sea, 5)}
          {text(308, 53, 'среща', 'end')}
          {text(273, 218, '20')}
          {text(312, 218, '23⅓')}
          {text(387, 218, '30')}
          {line(158, 87, 158, 141, sea, false, 3)}
          {dot(158, 87, warm)}
          {dot(158, 141, blue)}
          {text(150, 121, '40 m', 'end')}
          {text(158, 218, '10')}
          {text(34, 119, '60', 'end')}
          {text(390, 34, 'I', 'start')}
          {text(394, 94, 'II', 'start')}
        </>
      );
    },
  },
  echo: {
    caption:
      'Наблюдателят получава директния импулс по синия път. По-дългият оранжев път през праха определя закъснението на светлинното ехо.',
    draw: () => {
      return (
        <>
          {box(165, 14, 14, 198, sea, 0.25)}
          {line(172, 14, 172, 212, sea, true)}
          {arrow(51, 146, 414, 146, blue)}
          {arrow(51, 146, 172, 47, warm)}
          {arrow(172, 47, 414, 146, warm)}
          {dot(51, 146, blue, 6)}
          {dot(172, 47, warm, 5)}
          {dot(414, 146, ink)}
          {text(51, 168, 'звезда')}
          {text(391, 168, 'наблюдател')}
          {text(158, 109, 'r')}
          {text(172, 228, 'прах')}
          {text(258, 32, 'разсейване')}
          {text(110, 134, 'z')}
          {text(287, 134, 'D − z')}
          {line(51, 190, 414, 190)}
          {line(51, 184, 51, 196)}
          {line(414, 184, 414, 196)}
          {text(235, 211, 'D')}
        </>
      );
    },
  },
  ellipse: {
    caption:
      'Отражение във вътрешността на елипса. Лъчът от F₁ минава през F₂ след удара. Пунктираната права е допирателната в P.',
    draw: () => {
      return (
        <>
          <ellipse
            cx="221"
            cy="122"
            rx="130"
            ry="104"
            stroke={blue}
            strokeWidth="2.2"
            fill="none"
          />
          {line(59, 122, 399, 122, ink, true)}
          {line(242, 4.6, 402, 100.6, ink, true)}
          {arrow(143, 122, 299, 38.8, warm)}
          {arrow(299, 38.8, 299, 122, sea)}
          {dot(143, 122, ink)}
          {dot(299, 122, ink)}
          {dot(299, 38.8, ink)}
          {text(143, 146, 'F₁')}
          {text(299, 146, 'F₂')}
          {text(315, 29, 'P')}
          {text(192, 72, '6,8 m')}
          {text(311, 88, '3,2 m', 'start')}
          {text(222, 192, 'a = 5 m      b = 4 m')}
        </>
      );
    },
  },
  errors: {
    caption:
      'Неопределеността на средната стойност е най-малка в центъра на серията. Вдясно от последната измерена точка тя нараства бързо.',
    draw: () => {
      const pt = (x: number, k: number): [number, number] => [
        54 + x * 52,
        165 - x * 16 - k * 21 * Math.sqrt(0.2 + (x - 2) ** 2 / 10),
      ];
      return (
        <>
          {arrow(38, 195, 442, 195)}
          {arrow(54, 201, 54, 10)}
          {box(262, 16, 156, 179, blue, 0.09)}
          {[1, -1].map(k => (
            <g key={k}>{plot(t => pt(7 * t, k), blue)}</g>
          ))}
          {line(...pt(0, 0), ...pt(7, 0), ink)}
          {seq(5).map(x => (
            <g key={x}>
              {dot(...pt(x, 0), warm, 5)}
              {text(54 + x * 52, 216, String(x))}
            </g>
          ))}
          {line(158, 135, 158, 195, ink, true)}
          {line(418, 19, 418, 195, ink, true)}
          {text(418, 216, '7')}
          {text(75, 21, 'ŷ')}
          {text(445, 216, 'x')}
          {text(345, 158, 'екстраполация')}
          {text(152, 55, 'ŷ + u')}
          {text(203, 171, 'ŷ − u')}
        </>
      );
    },
  },
  euler: {
    caption:
      'Фазова равнина за един период с 40 стъпки на Ойлер. Точното движение е по окръжността, а изчислените положения се отдалечават от нея.',
    draw: () => {
      const h = (2 * Math.PI) / 40;
      const node = (i: number): [number, number] => [
        228 + 64 * Math.pow(1 + h * h, i / 2) * Math.cos(i * Math.atan(h)),
        117 + 64 * Math.pow(1 + h * h, i / 2) * Math.sin(i * Math.atan(h)),
      ];
      return (
        <>
          {arrow(85, 117, 379, 117)}
          {arrow(228, 225, 228, 7)}
          {ring(228, 117, 64, blue)}
          {seq(40).map(i => (
            <g key={i}>
              {line(...node(i), ...node(i + 1), warm)}
              {dot(...node(i), warm, 2.5)}
            </g>
          ))}
          {dot(...node(40), warm, 5)}
          {dot(...node(0), blue, 5)}
          {text(210, 19, 'v/ω')}
          {text(385, 112, 'x')}
          {text(347, 92, '40')}
          {text(278, 142, '0')}
          {text(64, 43, 'точно')}
          {line(91, 48, 180, 69, blue)}
          {text(387, 48, 'Ойлер')}
          {line(354, 52, 308, 56, warm)}
        </>
      );
    },
  },
  exchange: {
    caption:
      'Двете оцветени лица са равни. Всяко представя 18 900 J, защото умножаваме масата и температурната разлика по един и същ специфичен топлинен капацитет.',
    draw: () => {
      return (
        <>
          {arrow(49, 198, 438, 198)}
          {arrow(49, 198, 49, 15)}
          {text(37, 23, 'Δt', 'end')}
          {text(448, 223, 'm, g', 'end')}
          {box(63, 54, 75, 144, warm, 0.25)}
          {box(161, 150, 225, 48, blue, 0.25)}
          {curve('M63 198V54H138V198', warm)}
          {curve('M161 198V150H386V198', blue)}
          {text(101, 42, '45 °C')}
          {text(101, 221, '100')}
          {text(274, 221, '300')}
          {text(274, 139, '15 °C')}
          {text(101, 132, '−Q')}
          {text(274, 180, '+Q')}
          {text(285, 63, '80 °C → 35 °C')}
          {line(186, 58, 211, 58, warm, false, 4)}
          {text(285, 94, '20 °C → 35 °C')}
          {line(186, 89, 211, 89, blue, false, 4)}
        </>
      );
    },
  },
  filters: {
    caption:
      'Между кръстосани идеални поляризатори поставяме трети под 45°. От интензитета непосредствено след първия остава една четвърт.',
    draw: () => {
      return (
        <>
          {[76, 230, 384].map((x, i) => {
            const t = (i * Math.PI) / 4,
              dx = 43 * Math.cos(t),
              dy = 43 * Math.sin(t);
            return (
              <g key={x}>
                {ring(x, 109, 51, blue)}
                {line(x - dx, 109 + dy, x + dx, 109 - dy, warm, false, 4)}
                {text(x, 36, String(45 * i) + '°')}
                {text(x, 197, ['I₀', 'I₀/2', 'I₀/4'][i])}
              </g>
            );
          })}
          {arrow(136, 109, 171, 109, sea)}
          {arrow(289, 109, 324, 109, sea)}
        </>
      );
    },
  },
  gap: {
    caption:
      'Преместването x е положително към неподвижния електрод. Междината намалява от d на d − x, а пружината дърпа в обратната посока.',
    draw: () => {
      return (
        <>
          {line(40, 58, 40, 152, ink, false, 5)}
          {curve(
            'M40 105H65l8 -19 14 38 14 -38 14 38 14 -38 14 38 14 -38 14 38 10 -19H234'
          )}
          {line(176, 30, 176, 179, ink, true)}
          {line(234, 46, 234, 161, blue, false, 7)}
          {line(394, 46, 394, 161, blue, false, 7)}
          {arrow(232, 28, 178, 28, warm)}
          {arrow(238, 28, 298, 28, blue)}
          {text(155, 32, 'Kx')}
          {text(317, 32, 'F')}
          {arrow(176, 179, 234, 179, warm)}
          {text(205, 169, 'x')}
          {line(234, 179, 394, 179)}
          {line(394, 174, 394, 184)}
          {text(314, 170, 'd − x')}
          {line(176, 208, 394, 208)}
          {line(176, 203, 176, 213)}
          {line(394, 203, 394, 213)}
          {text(285, 226, 'd')}
          {[68, 105, 142].map(y => (
            <g key={y}>
              {text(255, y, '+')}
              {text(373, y, '−')}
            </g>
          ))}
        </>
      );
    },
  },
  ice: {
    caption:
      'Половината от топлината за затопляне на леда идва от охлаждането на водата. Другата половина се отделя при замръзването на 10 g вода.',
    draw: () => {
      return (
        <>
          {text(230, 26, 'Затопляне на леда от −16 °C до 0 °C')}
          {box(28, 40, 404, 47, blue, 0.25)}
          {curve('M28 40H432V87H28Z', blue)}
          {text(230, 70, '6720 J')}
          {arrow(129, 125, 129, 94, warm)}
          {arrow(331, 125, 331, 94, sea)}
          {box(28, 132, 202, 47, warm, 0.25)}
          {box(230, 132, 202, 47, sea, 0.25)}
          {curve('M28 132H230V179H28Z', warm)}
          {curve('M230 132H432V179H230Z', sea)}
          {text(129, 161, '3360 J')}
          {text(331, 161, '3360 J')}
          {text(129, 201, '100 g вода')}
          {text(129, 223, '8 °C → 0 °C')}
          {text(331, 201, '10 g вода → лед')}
          {text(331, 223, '0 °C')}
        </>
      );
    },
  },
  images: {
    caption:
      'Един реален заряд в горния десен квадрант и три огледални заряда. Върху всяка заземена стена приносите се унищожават по двойки.',
    draw: () => {
      return (
        <>
          {box(221, 9, 180, 108, blue, 0.1)}
          {line(36, 117, 411, 117, ink, true)}
          {line(221, 9, 221, 226, ink, true)}
          {line(221, 117, 411, 117, ink, false, 4)}
          {line(221, 117, 221, 9, ink, false, 4)}
          {curve('M117 54H325V180H117Z', 'rgba(134,146,162,.6)', 'none', 1.2)}
          {[
            [325, 54, 1],
            [117, 54, -1],
            [117, 180, 1],
            [325, 180, -1],
          ].map(([x, y, q]) => (
            <g key={x + '-' + y}>
              {dot(x, y, q > 0 ? blue : warm, 6)}
              {text(
                x + (x < 221 ? -39 : 15),
                y + 5,
                q > 0 ? '+q' : '−q',
                'start'
              )}
              {text(
                x,
                y < 117 ? y - 18 : y + 28,
                '(' + (x < 221 ? '−' : '') + 'a, ' + (y > 117 ? '−' : '') + 'b)'
              )}
            </g>
          ))}
          {text(270, 106, 'V = 0')}
          {text(211, 87, 'V = 0', 'end')}
          {text(428, 122, 'x')}
          {text(206, 20, 'y')}
        </>
      );
    },
  },
  kettle: {
    caption:
      'Допълнителни 0,50 kg изискват още 100 s. Пресечната точка при 10 s е приносът на каната в линейния модел.',
    draw: () => {
      return (
        <>
          {arrow(57, 192, 438, 192)}
          {arrow(57, 192, 57, 13)}
          {text(34, 19, 'τ, s')}
          {text(437, 221, 'm, kg', 'end')}
          {line(57, 185, 393, 24, blue, false, 3)}
          {line(203, 115, 203, 191, ink, true)}
          {line(349, 45, 349, 192, ink, true)}
          {line(57, 115, 203, 115, ink, true)}
          {line(57, 45, 349, 45, ink, true)}
          {line(203, 115, 349, 115, warm)}
          {line(349, 115, 349, 45, warm)}
          {text(43, 190, '10', 'end')}
          {text(43, 120, '110', 'end')}
          {text(43, 50, '210', 'end')}
          {text(203, 215, '0,50')}
          {text(349, 215, '1,00')}
          {text(362, 87, '100 s', 'start')}
          {text(276, 139, '0,50 kg')}
          {dot(57, 185, blue)}
          {dot(203, 115, warm, 5)}
          {dot(349, 45, warm, 5)}
        </>
      );
    },
  },
  lapse: {
    caption:
      'При издигане с 1 km сухият въздушен обем изстива с около 9,8 K. Той е по-студен и по-плътен от околната среда при същото налягане.',
    draw: () => {
      return (
        <>
          {arrow(50, 190, 434, 190)}
          {arrow(50, 190, 50, 12)}
          {text(66, 19, 'z, km', 'start')}
          {text(442, 213, 'T, K', 'end')}
          {line(50, 52, 380, 52, ink, true)}
          {text(37, 58, '1')}
          {line(380, 190, 86, 52, blue, false, 3)}
          {line(380, 190, 200, 52, warm, false, 3)}
          {[86, 200, 380].map((x, i) => (
            <g key={x}>
              {line(x, 52, x, 190, ink, true)}
              {dot(x, i === 2 ? 190 : 52, i === 1 ? warm : blue, 4)}
              {text(x, 212, ['280,2', '284', '290'][i])}
            </g>
          ))}
          {text(139, 39, '3,8 K')}
          {line(89, 47, 196, 47)}
          {text(276, 44, 'околна среда')}
          {text(161, 158, 'сух въздух')}
          {line(186, 141, 199, 111, blue)}
        </>
      );
    },
  },
  layers: {
    caption:
      'При топене границата вода–олио се вдига с 4 mm, а горната повърхност спада с 1 mm. Промените са показани увеличени.',
    draw: () => {
      return (
        <>
          {[34, 282].map((x, i) => {
            const top = 49 + i * 5,
              mid = 126 - i * 20;
            return (
              <g key={x}>
                {box(x, top, 144, mid - top, warm, 0.22)}
                {box(x, mid, 144, 196 - mid, blue, 0.23)}
                {curve('M' + x + ' 33v163h144V33')}
                {line(x, top, x + 144, top, warm)}
                {line(x, mid, x + 144, mid, blue)}
                {text(x + 72, 21, i ? 'След топенето' : 'Преди топенето')}
                {text(x + 72, top + 28, 'олио')}
                {text(x + 72, 182, 'вода')}
              </g>
            );
          })}
          {box(80, 100, 52, 52, '#d6eefb', 1)}
          {curve('M80 100h52v52H80Z', blue)}
          <text
            x="106"
            y="131"
            fill="#164e76"
            fontSize={15}
            textAnchor="middle"
          >
            лед
          </text>
          {line(178, 126, 282, 126, ink, true)}
          {line(178, 49, 282, 49, ink, true)}
          {line(237, 106, 282, 106, blue, true)}
          {arrow(228, 126, 228, 106, blue)}
          {text(228, 152, '+4 mm')}
          {text(227, 39, '−1 mm')}
          {arrow(218, 49, 218, 65, warm)}
        </>
      );
    },
  },
  lenspair: {
    caption:
      'Двете положения на лещата са на 20 cm и на 80 cm от предмета. При размяна на разстоянията увеличението се заменя с реципрочната му стойност.',
    draw: () => {
      return (
        <>
          {[0, 1].map(i => {
            const x = i ? 338 : 122,
              y = i ? 174 : 67,
              h = i ? 40 : 10,
              g = i ? 10 : 40;
            return (
              <g key={i}>
                {line(32, y, 427, y, ink, true)}
                {line(x, y - 48, x, y + 47, blue, false, 3)}
                {curve(
                  'M' +
                    (x - 6) +
                    ' ' +
                    (y - 42) +
                    'l6 -6l6 6M' +
                    (x - 6) +
                    ' ' +
                    (y + 41) +
                    'l6 6l6 -6',
                  blue
                )}
                {line(50, y - h, x, y - h, warm)}
                {line(x, y - h, 410, y + g, warm)}
                {line(50, y - h, 410, y + g, sea)}
                {arrow(50, y, 50, y - h)}
                {arrow(410, y, 410, y + g)}
                {text(i ? 188 : 271, y - (i ? 52 : 23), '80 cm')}
                {text(i ? 381 : 76, y - (i ? 52 : 24), '20 cm')}
              </g>
            );
          })}
        </>
      );
    },
  },
  modes: {
    caption:
      'Едновременно преместване и двете собствени трептения на свободна верига от три маси. Стрелките са отклонения в един и същ момент.',
    draw: () => {
      return (
        <>
          {[
            [1, 1, 1],
            [1, 0, -1],
            [1, -2, 1],
          ].map((row, i) => {
            const y = 47 + 71 * i;
            return (
              <g key={i}>
                {text(
                  16,
                  y + 5,
                  ['ω = 0', 'ω² = k/m', 'ω² = 3k/m'][i],
                  'start'
                )}
                {line(128, y + 14, 429, y + 14, ink)}
                {[169, 280].map(x => (
                  <g key={x}>
                    {curve(
                      'M' +
                        (x + 17) +
                        ' ' +
                        y +
                        'h10l5 -7 10 14 10 -14 10 14 10 -14 10 14 4 -7h8',
                      ink,
                      'none',
                      1.6
                    )}
                  </g>
                ))}
                {row.map((d, j) => {
                  const x = 169 + 111 * j;
                  return (
                    <g key={x}>
                      {box(x - 17, y - 13, 34, 26, blue, 0.22)}
                      {curve(
                        'M' + (x - 17) + ' ' + (y - 13) + 'h34v26h-34Z',
                        blue
                      )}
                      {text(x, y + 5, 'm')}
                      {d
                        ? arrow(
                            x,
                            y - 23,
                            x + 30 * d,
                            y - 23,
                            d > 0 ? blue : warm
                          )
                        : dot(x, y - 23, ink, 3)}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </>
      );
    },
  },
  pendulum: {
    caption:
      'При приближаване към крайната точка скоростта намалява. Еднакви дъги от траекторията съответстват на различни времена.',
    draw: () => {
      const point = (a: number): [number, number] => [
        187 + 170 * Math.sin(a),
        29 + 170 * Math.cos(a),
      ];
      return (
        <>
          {line(142, 22, 232, 22, ink, false, 3)}
          {dot(187, 29, ink)}
          {line(187, 29, 187, 207, ink, true)}
          {plot(t => point(t * 1.04), blue)}
          {line(187, 29, ...point(1.04), warm)}
          {dot(...point(1.04), warm, 7)}
          {line(187, 29, ...point(0.48))}
          {dot(...point(0.48), blue, 8)}
          {plot(
            t => [187 + 61 * Math.sin(t * 0.48), 29 + 61 * Math.cos(t * 0.48)],
            ink
          )}
          {plot(
            t => [187 + 97 * Math.sin(t * 1.04), 29 + 97 * Math.cos(t * 1.04)],
            warm
          )}
          {text(202, 108, 'θ')}
          {text(273, 109, 'θ₀')}
          {text(212, 64, 'l')}
          {text(161, 223, 'θ = 0')}
          {text(382, 120, 'v = 0')}
          {arrow(255, 169, 299, 146, blue)}
          {text(330, 158, 'v')}
          {text(115, 183, 'v = vₘₐₓ')}
          {dot(187, 199, blue)}
        </>
      );
    },
  },
  piston: {
    caption:
      'Топлопроводното бутало поддържа обща температура. При преместване наляво двата газа заемат равни обеми въпреки различните си количества.',
    draw: () => {
      return (
        <>
          {[0, 1].map(i => {
            const x = i ? 216 : 273,
              y = i ? 144 : 32;
            return (
              <g key={y}>
                {box(45, y, x - 45, 66, blue)}
                {box(x, y, 387 - x, 66, warm)}
                {curve('M45 ' + y + 'h342v66H45Z')}
                {line(x, y, x, y + 66, ink, false, 6)}
                {line(x + 3, y + 58, 442, y + 58, ink, false, 3)}
                {text((45 + x) / 2, y + 28, '2 mol')}
                {text((387 + x) / 2, y + 28, '1 mol')}
                {text((45 + x) / 2, y + 49, i ? 'V/2' : '2V/3')}
                {text((387 + x) / 2, y + 48, i ? 'V/2' : 'V/3')}
              </g>
            );
          })}
          {arrow(273, 119, 216, 119, warm)}
          {text(202, 124, 'ход', 'end')}
          {line(273, 101, 273, 140, ink, true)}
          {line(216, 102, 216, 140, ink, true)}
        </>
      );
    },
  },
  plane: {
    caption:
      'Сечение на конуса от посоки, за които частицата попада в брояча. При a = d половината от ъгъла при върха е 45°.',
    draw: () => {
      return (
        <>
          {curve('M163 116L258 21V211Z', blue, '#3685da22', 1.5)}
          {line(258, 21, 258, 211, warm, false, 4)}
          {line(163, 116, 258, 116, ink, true)}
          {arrow(163, 116, 258, 68, blue)}
          {arrow(163, 116, 200, 20, ink)}
          {arrow(163, 116, 72, 168, ink)}
          {arrow(163, 116, 67, 86, ink)}
          {arrow(163, 116, 256, 178, blue)}
          {dot(163, 116, warm, 6)}
          {curve('M205.4 158.4A60 60 0 0 0 223 116', ink)}
          {text(238, 141, 'θ₀')}
          {text(275, 70, 'a')}
          {text(239, 110, 'd')}
          {text(101, 121, 'източник')}
          {text(321, 121, 'брояч')}
          {text(139, 214, 'пропуск')}
        </>
      );
    },
  },
  probes: {
    caption:
      'Токът влиза през A и излиза през D. Контактите B и C измерват потенциалната разлика. Двата образа имат същите знаци като източниците.',
    draw: () => {
      return (
        <>
          {box(30, 13, 401, 116, blue, 0.07)}
          {line(30, 129, 431, 129, ink, false, 3)}
          {text(231, 152, 'изолиращ ръб')}
          {line(78, 66, 78, 192, ink, true)}
          {line(381, 66, 381, 192, ink, true)}
          {line(78, 66, 381, 66, ink, true)}
          {[78, 179, 280, 381].map((x, i) => (
            <g key={x}>
              {dot(x, 66, i === 0 ? blue : i === 3 ? warm : sea, 6)}
              {text(x, 51, 'ABCD'[i])}
              {i < 3 && text(x + 50, 58, 's')}
            </g>
          ))}
          {[78, 381].map((x, i) => (
            <g key={x}>
              {ring(x, 192, 7, i ? warm : blue, true)}
              {text(x + 16, 199, i ? '−I' : '+I', 'start')}
              {text(x + 16, 89, i ? '−I' : '+I', 'start')}
            </g>
          ))}
          {line(44, 66, 44, 129)}
          {line(40, 66, 48, 66)}
          {text(31, 105, 'h')}
          {text(230, 192, 'огледални източници')}
        </>
      );
    },
  },
  pulley: {
    caption:
      'При слизане на товара M се удължават двата клона, които крепят подвижната макара. Свободният край се издига с двойно по-голямо разстояние.',
    draw: () => {
      return (
        <>
          {line(45, 20, 385, 20, ink, false, 4)}
          {line(243, 20, 243, 62)}
          {ring(243, 62, 31)}
          {ring(181, 133, 31)}
          {dot(243, 62, ink)}
          {dot(181, 133, ink)}
          {curve(
            'M150 20V133A31 31 0 0 0 212 133V62A31 31 0 0 1 274 62V126',
            blue,
            'none',
            3
          )}
          {dot(150, 20, blue)}
          {line(181, 133, 181, 178)}
          {box(147, 178, 68, 39, warm, 0.3)}
          {curve('M147 178h68v39h-68Z')}
          {text(181, 204, 'M')}
          {box(252, 126, 44, 30, blue, 0.2)}
          {curve('M252 126h44v30h-44Z')}
          {text(274, 147, 'm')}
          {arrow(136, 124, 136, 72, sea)}
          {arrow(198, 124, 198, 72, sea)}
          {text(116, 84, 'T')}
          {text(181, 84, 'T')}
          {arrow(97, 176, 97, 208, warm)}
          {text(79, 199, 's')}
          {arrow(331, 154, 331, 90, blue)}
          {text(355, 127, '2s')}
        </>
      );
    },
  },
  radar: {
    caption:
      'Двата импулса по диаграмата имат наклони ±1 при еднаква скала за t и x/c. Двете точки на отражение определят движението на целта.',
    draw: () => {
      return (
        <>
          {arrow(142, 215, 142, 9)}
          {arrow(142, 215, 335, 215)}
          {text(113, 21, 't, s')}
          {text(383, 220, 'x/c, s')}
          {[1, 4, 5, 14].map(n => (
            <g key={n}>
              {dot(142, 215 - 13 * n, ink, 3)}
              {text(n === 4 ? 114 : 130, 219 - 13 * n, String(n), 'end', 13)}
            </g>
          ))}
          {curve('M142 202L168 176L142 150', blue)}
          {curve('M142 163L207 98L142 33', warm)}
          {line(155, 202, 246, 20, sea)}
          {dot(168, 176, blue)}
          {dot(207, 98, warm)}
          {text(183, 184, '(2, 3)', 'start')}
          {text(222, 107, '(5, 9)', 'start')}
          {text(258, 33, 'цел', 'start')}
          {text(40, 123, 'станция', 'start')}
        </>
      );
    },
  },
  rainbow: {
    caption:
      'Първична дъга при n = 4/3. Минималното отклонение D₁ е около 138° при ъгъл на падане 59,4°. Близки ъгли на падане дават почти еднакви изходни посоки.',
    draw: () => {
      const D = (i: number) =>
        180 +
        2 * i -
        ((4 * 180) / Math.PI) * Math.asin(0.75 * Math.sin((i * Math.PI) / 180));
      const y = (a: number) => 190 - (a - 135) * 3.5;
      return (
        <>
          {arrow(59, 190, 430, 190)}
          {arrow(59, 190, 59, 10)}
          {text(43, 21, 'D₁', 'end')}
          {text(436, 195, 'i')}
          {[140, 160, 180].map(a => (
            <g key={a}>
              {text(50, y(a) + 4, a + '°', 'end')}
              {line(59, y(a), 407, y(a), ink, true, 1)}
            </g>
          ))}
          {plot(t => [59 + 348 * t, y(D(90 * t))])}
          {[0, 30, 60, 90].map(n => (
            <g key={n}>{text(59 + (348 * n) / 90, 213, n + '°')}</g>
          ))}
          {line(288.7, 179.2, 288.7, 190, warm)}
          {dot(288.7, 179.2, warm, 5)}
          {text(288, 122, 'минимум')}
          {arrow(288, 131, 288.7, 170, warm)}
        </>
      );
    },
  },
  river: {
    caption:
      'При течение 5 m/s и собствена скорост 4 m/s лъчът от O до точката на допиране дава най-големия ъгъл спрямо брега.',
    draw: () => {
      return (
        <>
          {arrow(66, 123, 417, 123)}
          {ring(213, 123, 108, blue)}
          {arrow(78, 123, 126.6, 58.2, warm)}
          {arrow(213, 123, 126.6, 58.2, sea)}
          {curve('M120.6 66.2l8 6 6 -8')}
          {dot(78, 123, ink)}
          {dot(126.6, 58.2, warm)}
          {dot(213, 123, blue)}
          {text(66, 144, 'O')}
          {text(215, 145, '5 m/s')}
          {text(114, 43, '(1,8; 2,4)')}
          {text(200, 79, '4 m/s')}
          {text(370, 112, 'течение')}
          {text(79, 84, 'v')}
        </>
      );
    },
  },
  roots: {
    caption:
      'Пресечните точки с хоризонталата при 0,14 са двете равновесия. Стрелките показват знака на силата от всяка страна.',
    draw: () => {
      return (
        <>
          {arrow(42, 187, 440, 187)}
          {arrow(42, 187, 42, 14)}
          {plot(t => [42 + 378 * t, 187 - 1020 * t * t * (1 - t)])}
          {line(42, 44.2, 421, 44.2, warm)}
          {text(51, 33, 'α = 0,14', 'start')}
          {text(437, 211, 'x')}
          {text(418, 211, '1')}
          {line(294, 35.9, 294, 187, ink, true)}
          {text(294, 212, '2/3')}
          {[0.571786, 0.753262].map(t => (
            <g key={t}>{dot(42 + 378 * t, 44.2, warm, 5)}</g>
          ))}
          {arrow(189, 65, 138, 65, warm)}
          {arrow(270, 65, 316, 65, warm)}
          {arrow(386, 65, 347, 65, warm)}
          {text(167, 170, 'x²(1 − x)')}
          {text(117, 93, 'неустойчиво')}
          {text(335, 151, 'устойчиво')}
          {line(170, 80, 258, 52, ink, true)}
          {line(341, 130, 327, 53, ink, true)}
        </>
      );
    },
  },
  rubber: {
    caption:
      'Външната сила върши повече работа при опъването, отколкото ластикът връща при свиването. Оцветената площ е 0,30 J.',
    draw: () => {
      return (
        <>
          {arrow(66, 206, 66, 8)}
          {arrow(47, 199, 437, 199)}
          {curve('M66 199L228 97L390 29L228 148Z', 'none', '#14a39040')}
          {curve('M66 199L228 97L390 29', warm, 'none', 3)}
          {curve('M66 199L228 148L390 29', blue, 'none', 3)}
          {arrow(131, 158, 168, 134.79, warm)}
          {arrow(352, 56.9, 312, 86.3, blue)}
          {line(228, 199, 228, 97, ink, true)}
          {line(390, 199, 390, 29, ink, true)}
          {[3, 6, 10].map((n, i) => (
            <g key={n}>
              {line(
                66,
                199 - 17 * n,
                i === 2 ? 390 : 228,
                199 - 17 * n,
                ink,
                true
              )}
              {text(54, 204 - 17 * n, String(n), 'end')}
            </g>
          ))}
          {text(34, 20, 'F, N')}
          {text(55, 219, '0')}
          {text(228, 219, '10')}
          {text(389, 219, '20')}
          {text(454, 220, 'x, cm', 'end')}
          {text(159, 69, 'опъване')}
          {text(317, 146, 'връщане')}
        </>
      );
    },
  },
  signal: {
    caption:
      'Всяко от първите две еха изминава два пъти разстоянието до съответната стена. Долният път минава последователно през двете стени.',
    draw: () => {
      return (
        <>
          {line(45, 35, 45, 203, ink, false, 5)}
          {line(419, 35, 419, 203, ink, false, 5)}
          {line(181, 29, 181, 207, ink, true)}
          {dot(181, 89, ink, 6)}
          {arrow(176, 80, 48, 64, blue)}
          {arrow(48, 64, 175, 94, blue)}
          {arrow(188, 80, 417, 58, warm)}
          {arrow(417, 58, 188, 94, warm)}
          {text(110, 34, '13,6 m')}
          {text(296, 34, '23,8 m')}
          {text(184, 120, 'микрофон')}
          {arrow(181, 143, 48, 171, sea)}
          {arrow(48, 171, 417, 171, sea)}
          {arrow(417, 171, 181, 143, sea)}
          {text(229, 204, '74,8 m за 0,22 s')}
        </>
      );
    },
  },
  slab: {
    caption:
      'Лявата плоча излъчва 16 единици, дясната 1. Екранът излъчва по 8,5 единици от всяка страна. Нетният поток в двете междини е еднакъв.',
    draw: () => {
      return (
        <>
          {[
            [49, warm],
            [222, sea],
            [396, blue],
          ].map(([x, c]) => (
            <g key={x}>
              {box(Number(x), 44, 13, 143, String(c), 0.5)}
              {line(Number(x), 44, Number(x), 187, String(c), false, 3)}
            </g>
          ))}
          {arrow(66, 79, 217, 79, warm)}
          {arrow(240, 79, 391, 79, sea)}
          {arrow(217, 142, 66, 142, sea)}
          {arrow(391, 142, 240, 142, blue)}
          {text(55, 28, '600 K')}
          {text(228, 28, '512 K')}
          {text(404, 28, '300 K')}
          {text(143, 66, '16')}
          {text(313, 66, '8,5')}
          {text(143, 131, '8,5')}
          {text(313, 131, '1')}
          {arrow(86, 204, 205, 204, ink)}
          {arrow(253, 204, 372, 204, ink)}
          {text(144, 225, '7,5')}
          {text(314, 225, '7,5')}
        </>
      );
    },
  },
  spectrum: {
    caption:
      'Прекъснатите линии дават приносите на двата цвята. Над 1 V остава само линията с по-висока честота.',
    draw: () => {
      return (
        <>
          {arrow(63, 196, 435, 196)}
          {arrow(63, 207, 63, 9)}
          {line(63, 36, 177, 132, ink, false, 2.7)}
          {line(177, 132, 405, 196, ink, false, 2.7)}
          {line(63, 132, 177, 196, warm, true, 2.3)}
          {line(63, 100, 405, 196, blue, true, 2.2)}
          {line(177, 132, 177, 196, ink, true)}
          {[2, 4, 6, 10].map(v => (
            <g key={v}>
              {line(57, 196 - v * 16, 63, 196 - v * 16)}
              {text(48, 201 - v * 16, String(v), 'end')}
            </g>
          ))}
          {text(32, 21, 'I, μA')}
          {text(48, 217, '0')}
          {text(177, 218, '1')}
          {text(291, 218, '2')}
          {text(405, 218, '3')}
          {text(433, 181, 'U, V')}
          {dot(177, 132, ink)}
          {dot(291, 164, blue)}
          {text(305, 64, 'общ ток')}
          {line(260, 68, 137, 98, ink)}
          {text(271, 142, '2 μA')}
          {text(111, 180, 'I₁')}
          {text(99, 99, 'I₂')}
        </>
      );
    },
  },
  step: {
    caption:
      'Стъпало в дъното на канал. При преминаване към по-плитката част скоростта и дължината на вълната намаляват, а честотата се запазва.',
    draw: () => {
      return (
        <>
          {curve('M27 77H436V92H240V212H27Z', 'none', 'rgba(54,133,218,.15)')}
          {line(27, 77, 436, 77, ink, true)}
          {curve('M27 212H240V92H436')}
          {plot(t => [
            27 + 213 * t,
            77 - 7.5 * Math.cos((t - 1) * 3 * Math.PI),
          ])}
          {plot(t => [
            240 + 196 * t,
            77 - 7.5 * Math.cos(((t * 196) / 142) * 6 * Math.PI),
          ])}
          {arrow(55, 31, 144, 31, blue)}
          {arrow(215, 48, 154, 48, warm)}
          {arrow(274, 31, 386, 31, blue)}
          {text(96, 20, 'падаща')}
          {text(181, 35, 'отразена')}
          {text(331, 20, 'преминала')}
          {line(53, 81, 53, 211)}
          {text(66, 153, '9 m', 'start')}
          {line(280, 78, 280, 92)}
          {text(282, 116, '1 m')}
          {text(148, 188, 'c₁ = √(gH₁)')}
          {text(325, 172, 'c₂ = c₁/3')}
        </>
      );
    },
  },
  tangent: {
    caption:
      'За m = 2M центърът на окръжността е на 2u/3 от началото, а радиусът е u/3. Крайният допустим лъч е допирателна.',
    draw: () => {
      return (
        <>
          {arrow(33, 132, 432, 132)}
          {ring(264, 132, 96, blue)}
          {arrow(72, 132, 216, 48.86, warm)}
          {line(264, 132, 216, 48.86, sea, false, 2.5)}
          {curve('M205.61 54.86l6 10.39 10.39 -6', ink)}
          {line(72, 132, 216, 215.14, ink, true)}
          {curve('M118 132A46 46 0 0 0 111.84 109', warm)}
          {dot(72, 132, ink)}
          {dot(264, 132, blue)}
          {dot(216, 48.86, warm)}
          {text(66, 153, 'O')}
          {text(267, 155, 'V = 2u/3')}
          {text(263, 76, 'u/3')}
          {text(133, 125, '30°')}
          {text(131, 79, 'v')}
          {text(375, 155, 'u')}
        </>
      );
    },
  },
  tracks: {
    caption:
      'Едно и също поле при две начални скорости. Бързата частица излиза вдясно под 30°, а бавната описва половин окръжност и се връща вляво.',
    draw: () => {
      return (
        <>
          {box(175, 16, 100, 202, blue, 0.12)}
          {line(175, 16, 175, 219, ink, true)}
          {line(275, 16, 275, 219, ink, true)}
          {arrow(48, 190, 175, 190)}
          {curve('M175 190A200 200 0 0 0 275 163.205', blue, 'none', 3)}
          {arrow(275, 163.205, 423, 77.756, blue)}
          {line(275, 163.205, 390, 163.205, ink, true)}
          {curve('M319 163.205A44 44 0 0 0 313.105 141.205', ink)}
          {text(344, 151, '30°')}
          {curve('M175 190A66.667 66.667 0 0 0 175 56.667', warm, 'none', 3)}
          {arrow(175, 56.667, 49, 56.667, warm)}
          {line(175, 123.33, 241.667, 123.33, ink, true)}
          {dot(175, 123.33, warm)}
          {text(207, 114, '2d/3')}
          {text(104, 45, 'v/3')}
          {text(104, 177, 'вход')}
          {text(397, 73, 'v')}
          {line(178, 209, 272, 209)}
          {text(225, 229, 'd')}
          {[
            [204, 40],
            [246, 40],
            [246, 76],
            [203, 76],
          ].map(([x, y]) => (
            <g key={x + '-' + y}>
              {ring(x, y, 7, blue)}
              {line(x - 4, y - 4, x + 4, y + 4, blue)}
              {line(x - 4, y + 4, x + 4, y - 4, blue)}
            </g>
          ))}
        </>
      );
    },
  },
  triangle: {
    caption:
      'Сферичен триъгълник с върхове северния небесен полюс P, зенита Z и звездата S. Ъгълът при полюса е часовият ъгъл H.',
    draw: () => {
      return (
        <>
          {ring(220, 116, 106, '#8893a4')}
          <ellipse
            cx="220"
            cy="133"
            rx="104"
            ry="32"
            stroke="#8893a4"
            strokeDasharray="5 5"
            fill="none"
          />
          {curve(
            'M205 34Q140 75 146 145Q215 224 302 113Q294 46 205 34Z',
            blue,
            'rgba(54,133,218,.11)'
          )}
          {dot(205, 34, ink)}
          {dot(146, 145, ink)}
          {dot(302, 113, ink)}
          {curve('M174 61Q204 77 244 45', warm)}
          {text(215, 28, 'P')}
          {text(130, 158, 'Z')}
          {text(315, 112, 'S')}
          {text(209, 54, 'H')}
          {text(105, 81, '90° − φ', 'end')}
          {line(112, 78, 158, 78, ink, true)}
          {text(327, 62, '90° − δ', 'start')}
          {line(275, 61, 319, 59, ink, true)}
          {text(231, 199, '90° − h')}
        </>
      );
    },
  },
  tube: {
    caption:
      'Еднакво увеличение с 20 °C измества края на стълбчето с 40 mm в тясната част и с 20 mm в широката.',
    draw: () => {
      return (
        <>
          {curve('M26 124H244V110H390V166H244V152H26Z')}
          {box(27, 126, 217, 24, blue, 0.27)}
          {box(245, 112, 99, 52, warm, 0.25)}
          {[44, 144, 244, 294, 344].map((x, i) => (
            <g key={x}>
              {line(x, 105, x, 180, ink, true)}
              {text(x, 201, ['12', '32', '52', '62', '72'][i])}
              {text(x, 91, ['10', '20', '30', '40', '50'][i])}
            </g>
          ))}
          {text(396, 91, '°C', 'start')}
          {text(396, 201, 'mm', 'start')}
          {arrow(45, 47, 244, 47, blue)}
          {arrow(244, 47, 344, 47, warm)}
          {text(145, 33, '40 mm')}
          {text(294, 33, '20 mm')}
          {text(168, 144, 'S')}
          {text(319, 144, '2S')}
        </>
      );
    },
  },
  waterline: {
    caption:
      'Едни и същи 600 cm³ дават 12 cm покачване в тясната част и само 4 cm в широката. Пречупването при 10 s съвпада с ръба на съда.',
    draw: () => {
      return (
        <>
          {box(80, 76, 44, 120)}
          {box(36, 36, 132, 40, warm, 0.3)}
          {curve('M36 16V76H80V196H124V76H168V16')}
          {line(36, 36, 168, 36, warm)}
          {line(80, 76, 124, 76, blue)}
          {text(103, 62, '600 cm³')}
          {text(102, 132, '600')}
          {text(102, 151, 'cm³')}
          {text(177, 41, '16', 'start')}
          {text(177, 81, '12', 'start')}
          {arrow(258, 196, 258, 8)}
          {arrow(246, 196, 445, 196)}
          {text(233, 18, 'h, cm')}
          {text(423, 223, 't, s', 'start')}
          {line(258, 76, 333, 76, ink, true)}
          {line(258, 36, 408, 36, ink, true)}
          {line(333, 196, 333, 76, ink, true)}
          {line(408, 196, 408, 36, ink, true)}
          {line(258, 196, 333, 76, blue, false, 3)}
          {line(333, 76, 408, 36, warm, false, 3)}
          {text(246, 41, '16', 'end')}
          {text(246, 81, '12', 'end')}
          {text(246, 216, '0')}
          {text(333, 216, '10')}
          {text(408, 216, '20')}
          {dot(333, 76, blue)}
          {dot(408, 36, warm)}
        </>
      );
    },
  },
  wedge: {
    caption:
      'Поглед отгоре. При x = 52,5 cm центърът G стига страната BC. По-нататък опората A би трябвало да дърпа плота надолу.',
    draw: () => {
      return (
        <>
          {box(57, 24, 292, 181, blue, 0.05)}
          {curve('M72 195H324L72 27Z', blue, 'rgba(54,133,218,.12)')}
          {line(72, 69, 324, 69, warm, true)}
          {arrow(198, 69, 292.5, 69, warm)}
          {dot(292.5, 69, warm, 5)}
          {text(298, 45, 'товар')}
          {text(341, 73, 'y = 30', 'start')}
          {line(72, 119.4, 210.6, 119.4, ink, true)}
          {line(210.6, 119.4, 210.6, 195, ink, true)}
          {dot(210.6, 119.4, sea, 6)}
          {text(230, 113, 'G')}
          {dot(72, 195, ink)}
          {dot(324, 195, ink)}
          {dot(72, 27, ink)}
          {text(64, 219, 'A (0, 0)')}
          {text(323, 219, 'B (60, 0)')}
          {text(85, 18, 'C (0, 40)')}
          {text(211, 216, '33')}
          {text(54, 124, '18')}
        </>
      );
    },
  },
};
export default function CourseFigure({
  kind,
}: {
  kind: keyof typeof diagrams;
}) {
  const { caption, draw } = diagrams[kind];
  return (
    <figure className="mx-auto my-7 max-w-lg">
      <svg
        className="block w-full h-auto text-gray-800 dark:text-gray-100"
        viewBox="0 0 460 236"
        role="img"
        aria-label={caption}
        fontFamily="system-ui, sans-serif"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {draw()}
      </svg>
      <figcaption className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        {caption}
      </figcaption>
    </figure>
  );
}
