/**
 * Predefined SVG icon generators for KPI Donut Chart
 * All icons are created using safe DOM methods (no innerHTML)
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Helper to create an SVG element with attributes
 */
function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
}

/**
 * Creates a base SVG container
 */
function createSvgContainer(size) {
  return createSvgElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none'
  });
}

/**
 * Creates a checkmark icon (circle with checkmark) - "On Track" style
 */
function checkmarkIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const path = createSvgElement('path', {
    d: 'M7 12.5L10.5 16L17 9',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(circle);
  svg.appendChild(path);
  return svg;
}

/**
 * Creates a gauge/speedometer icon - "Avg Completion" style
 */
function gaugeIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line1 = createSvgElement('path', {
    d: 'M12 7V12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const centerDot = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '2',
    fill: color
  });

  const needle = createSvgElement('path', {
    d: 'M12 12L16 8',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const tick1 = createSvgElement('path', {
    d: 'M6 17L7 16',
    stroke: color,
    'stroke-width': '1.5',
    'stroke-linecap': 'round'
  });

  const tick2 = createSvgElement('path', {
    d: 'M18 17L17 16',
    stroke: color,
    'stroke-width': '1.5',
    'stroke-linecap': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(line1);
  svg.appendChild(centerDot);
  svg.appendChild(needle);
  svg.appendChild(tick1);
  svg.appendChild(tick2);
  return svg;
}

/**
 * Creates a warning triangle icon - "Warning" style
 */
function warningIcon(color, size) {
  const svg = createSvgContainer(size);

  const triangle = createSvgElement('path', {
    d: 'M12 3L22 20H2L12 3Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M12 10V14',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const dot = createSvgElement('circle', {
    cx: '12',
    cy: '17',
    r: '1',
    fill: color
  });

  svg.appendChild(triangle);
  svg.appendChild(line);
  svg.appendChild(dot);
  return svg;
}

/**
 * Creates an alert hexagon icon - "Off Track" / "At Risk" style
 */
function alertIcon(color, size) {
  const svg = createSvgContainer(size);

  const hexagon = createSvgElement('path', {
    d: 'M12 2L20 7V17L12 22L4 17V7L12 2Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M12 8V13',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const dot = createSvgElement('circle', {
    cx: '12',
    cy: '16',
    r: '1',
    fill: color
  });

  svg.appendChild(hexagon);
  svg.appendChild(line);
  svg.appendChild(dot);
  return svg;
}

/**
 * Creates a list icon - "Total Deliverables" style
 */
function listIcon(color, size) {
  const svg = createSvgContainer(size);

  const lines = [
    { d: 'M8 6H18' },
    { d: 'M8 12H18' },
    { d: 'M8 18H18' },
    { d: 'M4 6H5' },
    { d: 'M4 12H5' },
    { d: 'M4 18H5' }
  ];

  lines.forEach(lineData => {
    const path = createSvgElement('path', {
      d: lineData.d,
      stroke: color,
      'stroke-width': '2',
      'stroke-linecap': 'round'
    });
    svg.appendChild(path);
  });

  return svg;
}

/**
 * Creates a star icon
 */
function starIcon(color, size) {
  const svg = createSvgContainer(size);

  const star = createSvgElement('path', {
    d: 'M12 2L14.9 8.6L22 9.3L17 14.1L18.2 21.2L12 17.8L5.8 21.2L7 14.1L2 9.3L9.1 8.6L12 2Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(star);
  return svg;
}

/**
 * Creates an arrow up icon (positive trend)
 */
function arrowUpIcon(color, size) {
  const svg = createSvgContainer(size);

  const arrow = createSvgElement('path', {
    d: 'M12 19V5M12 5L5 12M12 5L19 12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates an arrow down icon (negative trend)
 */
function arrowDownIcon(color, size) {
  const svg = createSvgContainer(size);

  const arrow = createSvgElement('path', {
    d: 'M12 5V19M12 19L5 12M12 19L19 12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates a dollar/money icon
 */
function dollarIcon(color, size) {
  const svg = createSvgContainer(size);

  // Vertical line through the S
  const line = createSvgElement('path', {
    d: 'M12 2V22',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  // S shape for dollar sign
  const sShape = createSvgElement('path', {
    d: 'M17 6C17 6 15.5 4 12 4C8.5 4 7 6 7 8C7 10 8.5 11 12 12C15.5 13 17 14 17 16C17 18 15.5 20 12 20C8.5 20 7 18 7 18',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(line);
  svg.appendChild(sShape);
  return svg;
}

/**
 * Creates a clock/time icon
 */
function clockIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const hands = createSvgElement('path', {
    d: 'M12 6V12L16 14',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(hands);
  return svg;
}

/**
 * Creates a users/people icon (two people side by side)
 */
function usersIcon(color, size) {
  const svg = createSvgContainer(size);

  // Left person head
  const head1 = createSvgElement('circle', {
    cx: '8',
    cy: '7',
    r: '3',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  // Right person head
  const head2 = createSvgElement('circle', {
    cx: '16',
    cy: '7',
    r: '3',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  // Combined body arc for both
  const body = createSvgElement('path', {
    d: 'M2 21C2 17.13 4.69 14 8 14C9.5 14 10.87 14.5 12 15.3C13.13 14.5 14.5 14 16 14C19.31 14 22 17.13 22 21',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(head1);
  svg.appendChild(head2);
  svg.appendChild(body);
  return svg;
}

/**
 * Creates a target/bullseye icon
 */
function targetIcon(color, size) {
  const svg = createSvgContainer(size);

  const outer = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const middle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '6',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const inner = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '2',
    fill: color
  });

  svg.appendChild(outer);
  svg.appendChild(middle);
  svg.appendChild(inner);
  return svg;
}

/**
 * Creates a heart icon
 */
function heartIcon(color, size) {
  const svg = createSvgContainer(size);

  const heart = createSvgElement('path', {
    d: 'M12 21C12 21 3 13.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 12 5C12.09 3.81 13.76 3 15.5 3C18.58 3 21 5.42 21 8.5C21 13.5 12 21 12 21Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(heart);
  return svg;
}

/**
 * Creates a thumbs up icon
 */
function thumbsUpIcon(color, size) {
  const svg = createSvgContainer(size);

  const thumb = createSvgElement('path', {
    d: 'M7 22V11M2 13V20C2 21.1 2.9 22 4 22H17.4C18.4 22 19.2 21.3 19.4 20.3L21 12.3C21.2 11.1 20.3 10 19 10H14V5C14 3.34 12.66 2 11 2L7 11',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(thumb);
  return svg;
}

/**
 * Creates a thumbs down icon
 */
function thumbsDownIcon(color, size) {
  const svg = createSvgContainer(size);

  const thumb = createSvgElement('path', {
    d: 'M17 2V13M22 11V4C22 2.9 21.1 2 20 2H6.6C5.6 2 4.8 2.7 4.6 3.7L3 11.7C2.8 12.9 3.7 14 5 14H10V19C10 20.66 11.34 22 13 22L17 13',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(thumb);
  return svg;
}

/**
 * Creates a trophy icon
 */
function trophyIcon(color, size) {
  const svg = createSvgContainer(size);

  const cup = createSvgElement('path', {
    d: 'M6 9H4C3.45 9 3 8.55 3 8V6C3 5.45 3.45 5 4 5H6M18 9H20C20.55 9 21 8.55 21 8V6C21 5.45 20.55 5 20 5H18M6 5H18V11C18 14.31 15.31 17 12 17C8.69 17 6 14.31 6 11V5ZM9 21H15M12 17V21',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(cup);
  return svg;
}

/**
 * Creates a lightning bolt icon
 */
function lightningIcon(color, size) {
  const svg = createSvgContainer(size);

  const bolt = createSvgElement('path', {
    d: 'M13 2L3 14H12L11 22L21 10H12L13 2Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(bolt);
  return svg;
}

/**
 * Creates a chart/trending icon
 */
function chartIcon(color, size) {
  const svg = createSvgContainer(size);

  const line = createSvgElement('path', {
    d: 'M3 20L9 14L13 18L21 10',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const arrow = createSvgElement('path', {
    d: 'M17 10H21V14',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(line);
  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates a flag icon
 */
function flagIcon(color, size) {
  const svg = createSvgContainer(size);

  const pole = createSvgElement('path', {
    d: 'M4 22V2',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const flag = createSvgElement('path', {
    d: 'M4 2C4 2 5 3 10 3C15 3 16 2 16 2V12C16 12 15 11 10 11C5 11 4 12 4 12V2Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(pole);
  svg.appendChild(flag);
  return svg;
}

/**
 * Creates a percent icon
 */
function percentIcon(color, size) {
  const svg = createSvgContainer(size);

  const line = createSvgElement('path', {
    d: 'M19 5L5 19',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const top = createSvgElement('circle', {
    cx: '6.5',
    cy: '6.5',
    r: '2.5',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const bottom = createSvgElement('circle', {
    cx: '17.5',
    cy: '17.5',
    r: '2.5',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(line);
  svg.appendChild(top);
  svg.appendChild(bottom);
  return svg;
}

/**
 * Creates an info icon (circle with i)
 */
function infoIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const dot = createSvgElement('circle', {
    cx: '12',
    cy: '8',
    r: '1',
    fill: color
  });

  const line = createSvgElement('path', {
    d: 'M12 12V16',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(dot);
  svg.appendChild(line);
  return svg;
}

/**
 * Creates a success icon (filled checkmark)
 */
function successIcon(color, size) {
  const svg = createSvgContainer(size);

  const path = createSvgElement('path', {
    d: 'M5 13L9 17L19 7',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(path);
  return svg;
}

/**
 * Creates an X/error icon
 */
function errorIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line1 = createSvgElement('path', {
    d: 'M15 9L9 15',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const line2 = createSvgElement('path', {
    d: 'M9 9L15 15',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(line1);
  svg.appendChild(line2);
  return svg;
}

/**
 * Creates a question mark icon
 */
function questionIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const question = createSvgElement('path', {
    d: 'M9 9C9 7.34 10.34 6 12 6C13.66 6 15 7.34 15 9C15 10.66 13.66 12 12 12V14',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  const dot = createSvgElement('circle', {
    cx: '12',
    cy: '17',
    r: '1',
    fill: color
  });

  svg.appendChild(circle);
  svg.appendChild(question);
  svg.appendChild(dot);
  return svg;
}

/**
 * Creates a minus/neutral icon
 */
function minusIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M8 12H16',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(line);
  return svg;
}

/**
 * Creates an arrow right icon
 */
function arrowRightIcon(color, size) {
  const svg = createSvgContainer(size);

  const arrow = createSvgElement('path', {
    d: 'M5 12H19M19 12L12 5M19 12L12 19',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates a trending up icon (simple diagonal arrow)
 */
function trendingUpIcon(color, size) {
  const svg = createSvgContainer(size);

  // Simple diagonal line going up
  const line = createSvgElement('path', {
    d: 'M5 17L19 5',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  // Arrow head at top right
  const arrow = createSvgElement('path', {
    d: 'M12 5H19V12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(line);
  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates a trending down icon (simple diagonal arrow)
 */
function trendingDownIcon(color, size) {
  const svg = createSvgContainer(size);

  // Simple diagonal line going down
  const line = createSvgElement('path', {
    d: 'M5 7L19 19',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  // Arrow head at bottom right
  const arrow = createSvgElement('path', {
    d: 'M12 19H19V12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(line);
  svg.appendChild(arrow);
  return svg;
}

/**
 * Creates a bar chart icon
 */
function barChartIcon(color, size) {
  const svg = createSvgContainer(size);

  const bar1 = createSvgElement('path', {
    d: 'M6 20V14',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round'
  });

  const bar2 = createSvgElement('path', {
    d: 'M12 20V8',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round'
  });

  const bar3 = createSvgElement('path', {
    d: 'M18 20V4',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round'
  });

  svg.appendChild(bar1);
  svg.appendChild(bar2);
  svg.appendChild(bar3);
  return svg;
}

/**
 * Creates a pie chart icon
 */
function pieChartIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '9',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const slice = createSvgElement('path', {
    d: 'M12 3V12L19.5 7.5',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(circle);
  svg.appendChild(slice);
  return svg;
}

/**
 * Creates a credit card icon
 */
function creditCardIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('rect', {
    x: '2',
    y: '5',
    width: '20',
    height: '14',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M2 10H22',
    stroke: color,
    'stroke-width': '2'
  });

  svg.appendChild(rect);
  svg.appendChild(line);
  return svg;
}

/**
 * Creates a wallet icon
 */
function walletIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('path', {
    d: 'M3 7C3 5.9 3.9 5 5 5H19C20.1 5 21 5.9 21 7V17C21 18.1 20.1 19 19 19H5C3.9 19 3 18.1 3 17V7Z',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const flap = createSvgElement('path', {
    d: 'M16 12H18',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(rect);
  svg.appendChild(flap);
  return svg;
}

/**
 * Creates a coins icon
 */
function coinsIcon(color, size) {
  const svg = createSvgContainer(size);

  const coin1 = createSvgElement('circle', {
    cx: '9',
    cy: '9',
    r: '6',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const coin2 = createSvgElement('circle', {
    cx: '15',
    cy: '15',
    r: '6',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(coin1);
  svg.appendChild(coin2);
  return svg;
}

/**
 * Creates a mail/email icon
 */
function mailIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('rect', {
    x: '2',
    y: '4',
    width: '20',
    height: '16',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M2 6L12 13L22 6',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(rect);
  svg.appendChild(line);
  return svg;
}

/**
 * Creates a bell/notification icon
 */
function bellIcon(color, size) {
  const svg = createSvgContainer(size);

  const bell = createSvgElement('path', {
    d: 'M18 8C18 6.4 17.4 4.9 16.2 3.8C15.1 2.6 13.6 2 12 2C10.4 2 8.9 2.6 7.8 3.8C6.6 4.9 6 6.4 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const clapper = createSvgElement('path', {
    d: 'M10 21C10.5 21.6 11.2 22 12 22C12.8 22 13.5 21.6 14 21',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(bell);
  svg.appendChild(clapper);
  return svg;
}

/**
 * Creates a phone icon (classic handset)
 */
function phoneIcon(color, size) {
  const svg = createSvgContainer(size);

  // Simple classic phone handset
  const receiver = createSvgElement('path', {
    d: 'M5 4H9L11 9L8.5 10.5C9.57 12.67 11.33 14.43 13.5 15.5L15 13L20 15V19C20 20.1 19.1 21 18 21C9.72 21 3 14.28 3 6C3 4.9 3.9 4 5 4Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(receiver);
  return svg;
}

/**
 * Creates a message/chat icon
 */
function messageIcon(color, size) {
  const svg = createSvgContainer(size);

  const bubble = createSvgElement('path', {
    d: 'M21 11.5C21 16.19 16.97 20 12 20C10.39 20 8.87 19.6 7.55 18.9L3 20L4.1 15.45C3.4 14.13 3 12.61 3 11C3 6.03 7.03 2 12 2C16.97 2 21 6.03 21 11Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(bubble);
  return svg;
}

/**
 * Creates a home icon
 */
function homeIcon(color, size) {
  const svg = createSvgContainer(size);

  const house = createSvgElement('path', {
    d: 'M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.55 5.45 21 6 21H9M19 10L21 12M19 10V20C19 20.55 18.55 21 18 21H15M9 21C9.55 21 10 20.55 10 20V16C10 15.45 10.45 15 11 15H13C13.55 15 14 15.45 14 16V20C14 20.55 14.45 21 15 21M9 21H15',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(house);
  return svg;
}

/**
 * Creates a settings/gear icon (clean cog design)
 */
function settingsIcon(color, size) {
  const svg = createSvgContainer(size);

  // Center circle
  const center = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '3',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  // Gear with 8 teeth - clean standard design
  const gear = createSvgElement('path', {
    d: 'M12 2V4M12 20V22M22 12H20M4 12H2M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66M6.34 6.34L4.93 4.93',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  // Outer circle for gear body
  const outer = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '7',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(gear);
  svg.appendChild(outer);
  svg.appendChild(center);
  return svg;
}

/**
 * Creates a search/magnifying glass icon
 */
function searchIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '11',
    cy: '11',
    r: '8',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line = createSvgElement('path', {
    d: 'M21 21L16.65 16.65',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(line);
  return svg;
}

/**
 * Creates a globe/world icon
 */
function globeIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line1 = createSvgElement('path', {
    d: 'M2 12H22',
    stroke: color,
    'stroke-width': '2'
  });

  const curve = createSvgElement('path', {
    d: 'M12 2C14.5 4.5 16 8 16 12C16 16 14.5 19.5 12 22C9.5 19.5 8 16 8 12C8 8 9.5 4.5 12 2Z',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(circle);
  svg.appendChild(line1);
  svg.appendChild(curve);
  return svg;
}

/**
 * Creates a database icon
 */
function databaseIcon(color, size) {
  const svg = createSvgContainer(size);

  const ellipse1 = createSvgElement('ellipse', {
    cx: '12',
    cy: '5',
    rx: '9',
    ry: '3',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const path1 = createSvgElement('path', {
    d: 'M21 5V12C21 13.66 16.97 15 12 15C7.03 15 3 13.66 3 12V5',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const path2 = createSvgElement('path', {
    d: 'M21 12V19C21 20.66 16.97 22 12 22C7.03 22 3 20.66 3 19V12',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(ellipse1);
  svg.appendChild(path1);
  svg.appendChild(path2);
  return svg;
}

/**
 * Creates a cloud icon
 */
function cloudIcon(color, size) {
  const svg = createSvgContainer(size);

  const cloud = createSvgElement('path', {
    d: 'M18 10H16.74C16.36 7.68 14.37 6 12 6C9.24 6 7 8.24 7 11C7 11.06 7 11.12 7.01 11.18C4.72 11.59 3 13.59 3 16C3 18.76 5.24 21 8 21H18C20.21 21 22 19.21 22 17C22 14.79 20.21 13 18 13C17.67 11.26 16.02 10 18 10Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(cloud);
  return svg;
}

/**
 * Creates a folder icon
 */
function folderIcon(color, size) {
  const svg = createSvgContainer(size);

  const folder = createSvgElement('path', {
    d: 'M22 19C22 20.1 21.1 21 20 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3H9L11 6H20C21.1 6 22 6.9 22 8V19Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(folder);
  return svg;
}

/**
 * Creates a single user icon
 */
function userIcon(color, size) {
  const svg = createSvgContainer(size);

  const head = createSvgElement('circle', {
    cx: '12',
    cy: '8',
    r: '4',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const body = createSvgElement('path', {
    d: 'M4 21C4 17.13 7.58 14 12 14C16.42 14 20 17.13 20 21',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(head);
  svg.appendChild(body);
  return svg;
}

/**
 * Creates a refresh icon (rotate counter-clockwise)
 */
function refreshIcon(color, size) {
  const svg = createSvgContainer(size);

  // Arrow head pointing down-left (top-right corner)
  const arrow = createSvgElement('polyline', {
    points: '23 4 23 10 17 10',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  // Curved path - rotate clockwise visual (counter-clockwise arrow)
  const curve = createSvgElement('path', {
    d: 'M20.49 15a9 9 0 1 1-2.13-9.36L23 10',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(arrow);
  svg.appendChild(curve);
  return svg;
}

/**
 * Creates a download icon
 */
function downloadIcon(color, size) {
  const svg = createSvgContainer(size);

  const arrow = createSvgElement('path', {
    d: 'M12 3V15M12 15L7 10M12 15L17 10',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const base = createSvgElement('path', {
    d: 'M3 17V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V17',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(arrow);
  svg.appendChild(base);
  return svg;
}

/**
 * Creates an upload icon
 */
function uploadIcon(color, size) {
  const svg = createSvgContainer(size);

  const arrow = createSvgElement('path', {
    d: 'M12 15V3M12 3L7 8M12 3L17 8',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const base = createSvgElement('path', {
    d: 'M3 17V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V17',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(arrow);
  svg.appendChild(base);
  return svg;
}

/**
 * Creates a play icon
 */
function playIcon(color, size) {
  const svg = createSvgContainer(size);

  const play = createSvgElement('path', {
    d: 'M5 3L19 12L5 21V3Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(play);
  return svg;
}

/**
 * Creates a pause icon
 */
function pauseIcon(color, size) {
  const svg = createSvgContainer(size);

  const bar1 = createSvgElement('path', {
    d: 'M6 4V20',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round'
  });

  const bar2 = createSvgElement('path', {
    d: 'M18 4V20',
    stroke: color,
    'stroke-width': '3',
    'stroke-linecap': 'round'
  });

  svg.appendChild(bar1);
  svg.appendChild(bar2);
  return svg;
}

/**
 * Creates a gift icon
 */
function giftIcon(color, size) {
  const svg = createSvgContainer(size);

  const box = createSvgElement('rect', {
    x: '3',
    y: '8',
    width: '18',
    height: '13',
    rx: '1',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const ribbon1 = createSvgElement('path', {
    d: 'M12 8V21',
    stroke: color,
    'stroke-width': '2'
  });

  const ribbon2 = createSvgElement('path', {
    d: 'M3 12H21',
    stroke: color,
    'stroke-width': '2'
  });

  const bow = createSvgElement('path', {
    d: 'M12 8C12 8 12 5 9 4C6 3 6 6 6 6C6 6 6 8 8 8H12M12 8C12 8 12 5 15 4C18 3 18 6 18 6C18 6 18 8 16 8H12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(box);
  svg.appendChild(ribbon1);
  svg.appendChild(ribbon2);
  svg.appendChild(bow);
  return svg;
}

/**
 * Creates a package/box icon
 */
function packageIcon(color, size) {
  const svg = createSvgContainer(size);

  const box = createSvgElement('path', {
    d: 'M21 16V8C21 7.45 20.7 6.95 20.2 6.68L12.8 2.68C12.3 2.41 11.7 2.41 11.2 2.68L3.8 6.68C3.3 6.95 3 7.45 3 8V16C3 16.55 3.3 17.05 3.8 17.32L11.2 21.32C11.7 21.59 12.3 21.59 12.8 21.32L20.2 17.32C20.7 17.05 21 16.55 21 16Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const line1 = createSvgElement('path', {
    d: 'M3.27 6.96L12 12L20.73 6.96',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line2 = createSvgElement('path', {
    d: 'M12 22V12',
    stroke: color,
    'stroke-width': '2'
  });

  svg.appendChild(box);
  svg.appendChild(line1);
  svg.appendChild(line2);
  return svg;
}

/**
 * Creates a truck/delivery icon
 */
function truckIcon(color, size) {
  const svg = createSvgContainer(size);

  const body = createSvgElement('path', {
    d: 'M1 3H15V16H1V3Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const cab = createSvgElement('path', {
    d: 'M15 8H19L22 11V16H15V8Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const wheel1 = createSvgElement('circle', {
    cx: '5.5',
    cy: '18.5',
    r: '2.5',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const wheel2 = createSvgElement('circle', {
    cx: '18.5',
    cy: '18.5',
    r: '2.5',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(body);
  svg.appendChild(cab);
  svg.appendChild(wheel1);
  svg.appendChild(wheel2);
  return svg;
}

/**
 * Creates a calendar icon
 */
function calendarIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('rect', {
    x: '3',
    y: '4',
    width: '18',
    height: '18',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const line1 = createSvgElement('path', {
    d: 'M16 2V6',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const line2 = createSvgElement('path', {
    d: 'M8 2V6',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const line3 = createSvgElement('path', {
    d: 'M3 10H21',
    stroke: color,
    'stroke-width': '2'
  });

  svg.appendChild(rect);
  svg.appendChild(line1);
  svg.appendChild(line2);
  svg.appendChild(line3);
  return svg;
}

/**
 * Creates a briefcase icon
 */
function briefcaseIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('rect', {
    x: '2',
    y: '7',
    width: '20',
    height: '14',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const handle = createSvgElement('path', {
    d: 'M16 7V5C16 3.9 15.1 3 14 3H10C8.9 3 8 3.9 8 5V7',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(rect);
  svg.appendChild(handle);
  return svg;
}

/**
 * Creates a rocket icon (clean design)
 */
function rocketIcon(color, size) {
  const svg = createSvgContainer(size);

  // Main rocket body
  const body = createSvgElement('path', {
    d: 'M12 2C12 2 7 7 7 14L12 19L17 14C17 7 12 2 12 2Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  // Window
  const window = createSvgElement('circle', {
    cx: '12',
    cy: '10',
    r: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  // Left fin
  const finL = createSvgElement('path', {
    d: 'M7 14L4 17L7 17',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  // Right fin
  const finR = createSvgElement('path', {
    d: 'M17 14L20 17L17 17',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  // Flame
  const flame = createSvgElement('path', {
    d: 'M10 19L12 22L14 19',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(body);
  svg.appendChild(window);
  svg.appendChild(finL);
  svg.appendChild(finR);
  svg.appendChild(flame);
  return svg;
}

/**
 * Creates a fire icon
 */
function fireIcon(color, size) {
  const svg = createSvgContainer(size);

  const flame = createSvgElement('path', {
    d: 'M12 22C16.42 22 20 18.42 20 14C20 10 17 7 14 4C13 7 11 8 9 7C7 12 4 14 4 14C4 18.42 7.58 22 12 22Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const inner = createSvgElement('path', {
    d: 'M12 22C14.21 22 16 20.21 16 18C16 16 14 14 12 12C10 14 8 16 8 18C8 20.21 9.79 22 12 22Z',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(flame);
  svg.appendChild(inner);
  return svg;
}

/**
 * Creates a medal icon
 */
function medalIcon(color, size) {
  const svg = createSvgContainer(size);

  const ribbon1 = createSvgElement('path', {
    d: 'M7.21 15L4.5 22L9 18.5L12 22L12 15',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const ribbon2 = createSvgElement('path', {
    d: 'M16.79 15L19.5 22L15 18.5L12 22',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '9',
    r: '7',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(ribbon1);
  svg.appendChild(ribbon2);
  svg.appendChild(circle);
  return svg;
}

/**
 * Creates a crown icon
 */
function crownIcon(color, size) {
  const svg = createSvgContainer(size);

  const crown = createSvgElement('path', {
    d: 'M3 18V12L7 15L12 6L17 15L21 12V18H3Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(crown);
  return svg;
}

/**
 * Creates a shield icon
 */
function shieldIcon(color, size) {
  const svg = createSvgContainer(size);

  const shield = createSvgElement('path', {
    d: 'M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(shield);
  return svg;
}

/**
 * Creates a lock icon
 */
function lockIcon(color, size) {
  const svg = createSvgContainer(size);

  const rect = createSvgElement('rect', {
    x: '3',
    y: '11',
    width: '18',
    height: '11',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const arc = createSvgElement('path', {
    d: 'M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    fill: 'none'
  });

  svg.appendChild(rect);
  svg.appendChild(arc);
  return svg;
}

/**
 * Creates an eye icon
 */
function eyeIcon(color, size) {
  const svg = createSvgContainer(size);

  const eye = createSvgElement('path', {
    d: 'M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  const iris = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '3',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  svg.appendChild(eye);
  svg.appendChild(iris);
  return svg;
}

/**
 * Creates a battery/power icon (distinct from lightning)
 */
function zapIcon(color, size) {
  const svg = createSvgContainer(size);

  // Battery body
  const body = createSvgElement('rect', {
    x: '2',
    y: '7',
    width: '18',
    height: '10',
    rx: '2',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  // Battery tip
  const tip = createSvgElement('path', {
    d: 'M22 10V14',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  // Power bolt inside
  const bolt = createSvgElement('path', {
    d: 'M11 9L8 12H12L9 15',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(body);
  svg.appendChild(tip);
  svg.appendChild(bolt);
  return svg;
}

/**
 * Creates an activity/pulse icon
 */
function activityIcon(color, size) {
  const svg = createSvgContainer(size);

  const line = createSvgElement('path', {
    d: 'M22 12H18L15 21L9 3L6 12H2',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(line);
  return svg;
}

/**
 * Creates a bookmark icon
 */
function bookmarkIcon(color, size) {
  const svg = createSvgContainer(size);

  const bookmark = createSvgElement('path', {
    d: 'M19 21L12 16L5 21V5C5 3.9 5.9 3 7 3H17C18.1 3 19 3.9 19 5V21Z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(bookmark);
  return svg;
}

/**
 * Creates an award/ribbon icon
 */
function awardIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '8',
    r: '6',
    stroke: color,
    'stroke-width': '2',
    fill: 'none'
  });

  const ribbon1 = createSvgElement('path', {
    d: 'M8.21 13.89L7 23L12 20L17 23L15.79 13.88',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    fill: 'none'
  });

  svg.appendChild(circle);
  svg.appendChild(ribbon1);
  return svg;
}

/**
 * Creates a custom image element
 */
function customIcon(url, size) {
  const img = document.createElement('img');
  img.crossOrigin = 'anonymous';
  img.src = url;
  img.width = size;
  img.height = size;
  img.alt = 'icon';
  img.style.objectFit = 'contain';
  img.onerror = function() {
    // Hide broken image icon
    this.style.display = 'none';
  };
  return img;
}

/**
 * Returns an icon DOM element based on type
 * @param {string} type - Icon type
 * @param {string} color - Icon color
 * @param {number} size - Icon size in pixels
 * @param {string} customUrl - Custom icon URL (for type="custom")
 * @returns {Element|null} DOM element (SVG or img)
 */
export function getIconElement(type, color, size, customUrl = '') {
  switch (type) {
    // Status icons
    case 'checkmark':
      return checkmarkIcon(color, size);
    case 'warning':
      return warningIcon(color, size);
    case 'alert':
      return alertIcon(color, size);
    case 'info':
      return infoIcon(color, size);
    case 'success':
      return successIcon(color, size);
    case 'error':
      return errorIcon(color, size);
    case 'question':
      return questionIcon(color, size);
    case 'minus':
      return minusIcon(color, size);

    // Trend icons
    case 'arrowUp':
      return arrowUpIcon(color, size);
    case 'arrowDown':
      return arrowDownIcon(color, size);
    case 'arrowRight':
      return arrowRightIcon(color, size);
    case 'trendingUp':
      return trendingUpIcon(color, size);
    case 'trendingDown':
      return trendingDownIcon(color, size);
    case 'chart':
      return chartIcon(color, size);
    case 'barChart':
      return barChartIcon(color, size);
    case 'pieChart':
      return pieChartIcon(color, size);
    case 'activity':
      return activityIcon(color, size);

    // Metrics icons
    case 'gauge':
      return gaugeIcon(color, size);
    case 'target':
      return targetIcon(color, size);
    case 'percent':
      return percentIcon(color, size);

    // Finance icons
    case 'dollar':
      return dollarIcon(color, size);
    case 'creditCard':
      return creditCardIcon(color, size);
    case 'wallet':
      return walletIcon(color, size);
    case 'coins':
      return coinsIcon(color, size);

    // Business icons
    case 'users':
      return usersIcon(color, size);
    case 'user':
      return userIcon(color, size);
    case 'clock':
      return clockIcon(color, size);
    case 'calendar':
      return calendarIcon(color, size);
    case 'briefcase':
      return briefcaseIcon(color, size);
    case 'list':
      return listIcon(color, size);

    // Communication icons
    case 'mail':
      return mailIcon(color, size);
    case 'bell':
      return bellIcon(color, size);
    case 'phone':
      return phoneIcon(color, size);
    case 'message':
      return messageIcon(color, size);

    // Navigation icons
    case 'home':
      return homeIcon(color, size);
    case 'settings':
      return settingsIcon(color, size);
    case 'search':
      return searchIcon(color, size);
    case 'globe':
      return globeIcon(color, size);
    case 'bookmark':
      return bookmarkIcon(color, size);

    // Data icons
    case 'database':
      return databaseIcon(color, size);
    case 'cloud':
      return cloudIcon(color, size);
    case 'folder':
      return folderIcon(color, size);

    // Actions icons
    case 'refresh':
      return refreshIcon(color, size);
    case 'download':
      return downloadIcon(color, size);
    case 'upload':
      return uploadIcon(color, size);
    case 'play':
      return playIcon(color, size);
    case 'pause':
      return pauseIcon(color, size);

    // Objects icons
    case 'gift':
      return giftIcon(color, size);
    case 'package':
      return packageIcon(color, size);
    case 'truck':
      return truckIcon(color, size);

    // Achievement icons
    case 'star':
      return starIcon(color, size);
    case 'trophy':
      return trophyIcon(color, size);
    case 'flag':
      return flagIcon(color, size);
    case 'lightning':
      return lightningIcon(color, size);
    case 'zap':
      return zapIcon(color, size);
    case 'rocket':
      return rocketIcon(color, size);
    case 'fire':
      return fireIcon(color, size);
    case 'medal':
      return medalIcon(color, size);
    case 'crown':
      return crownIcon(color, size);
    case 'award':
      return awardIcon(color, size);
    case 'shield':
      return shieldIcon(color, size);

    // Feedback icons
    case 'heart':
      return heartIcon(color, size);
    case 'thumbsUp':
      return thumbsUpIcon(color, size);
    case 'thumbsDown':
      return thumbsDownIcon(color, size);

    // Security icons
    case 'lock':
      return lockIcon(color, size);
    case 'eye':
      return eyeIcon(color, size);

    // Custom
    case 'custom':
      if (customUrl) {
        return customIcon(customUrl, size);
      }
      return null;
    case 'none':
    default:
      return null;
  }
}
