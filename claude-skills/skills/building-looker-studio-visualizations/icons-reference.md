# SVG Icon Creation Reference

Security-first patterns for creating SVG icons in Looker Studio visualizations.

## Security Rule

**Never inject HTML strings.** Always use `document.createElementNS()` to create SVG elements.

Why: Injecting HTML strings (via innerHTML or similar) opens XSS vulnerabilities. DOM methods are safe.

## Core Helper Functions

### Create SVG Element

```javascript
/**
 * Creates an SVG element with attributes
 * @param {string} tag - Element tag name (path, circle, rect, etc.)
 * @param {Object} attributes - Key-value pairs for attributes
 * @returns {SVGElement}
 */
function createSvgElement(tag, attributes) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
}
```

### Create SVG Container

```javascript
/**
 * Creates the root SVG element
 * @param {number} size - Width and height in pixels
 * @returns {SVGElement}
 */
function createSvgContainer(size) {
  return createSvgElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none'
  });
}
```

## Icon Design Standards

All icons should follow these conventions:

- **ViewBox**: 24x24
- **Stroke-based**: Use strokes, not fills
- **Stroke width**: 2
- **Stroke linecap**: round
- **Stroke linejoin**: round
- **No fill**: `fill="none"`

## Example Icons

### Checkmark Icon

```javascript
function checkmarkIcon(color, size) {
  const svg = createSvgContainer(size);

  const path = createSvgElement('path', {
    d: 'M20 6L9 17L4 12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(path);
  return svg;
}
```

### Arrow Up Icon

```javascript
function arrowUpIcon(color, size) {
  const svg = createSvgContainer(size);

  const line = createSvgElement('line', {
    x1: '12', y1: '19',
    x2: '12', y2: '5',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  const polyline = createSvgElement('polyline', {
    points: '5 12 12 5 19 12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(line);
  svg.appendChild(polyline);
  return svg;
}
```

### Circle with Inner Element (Success Icon)

```javascript
function successIcon(color, size) {
  const svg = createSvgContainer(size);

  const circle = createSvgElement('circle', {
    cx: '12',
    cy: '12',
    r: '10',
    stroke: color,
    'stroke-width': '2'
  });

  const check = createSvgElement('path', {
    d: 'M9 12L11 14L15 10',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(circle);
  svg.appendChild(check);
  return svg;
}
```

### Warning Icon (Triangle)

```javascript
function warningIcon(color, size) {
  const svg = createSvgContainer(size);

  const triangle = createSvgElement('path', {
    d: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  const line1 = createSvgElement('line', {
    x1: '12', y1: '9',
    x2: '12', y2: '13',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const line2 = createSvgElement('line', {
    x1: '12', y1: '17',
    x2: '12.01', y2: '17',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  svg.appendChild(triangle);
  svg.appendChild(line1);
  svg.appendChild(line2);
  return svg;
}
```

### Star Icon

```javascript
function starIcon(color, size) {
  const svg = createSvgContainer(size);

  const star = createSvgElement('polygon', {
    points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(star);
  return svg;
}
```

### Trending Up Icon

```javascript
function trendingUpIcon(color, size) {
  const svg = createSvgContainer(size);

  const polyline = createSvgElement('polyline', {
    points: '23 6 13.5 15.5 8.5 10.5 1 18',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  const arrowHead = createSvgElement('polyline', {
    points: '17 6 23 6 23 12',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(polyline);
  svg.appendChild(arrowHead);
  return svg;
}
```

### Dollar Sign Icon

```javascript
function dollarIcon(color, size) {
  const svg = createSvgContainer(size);

  const line = createSvgElement('line', {
    x1: '12', y1: '1',
    x2: '12', y2: '23',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round'
  });

  const path = createSvgElement('path', {
    d: 'M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    stroke: color,
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  svg.appendChild(line);
  svg.appendChild(path);
  return svg;
}
```

## Icon Dispatcher Pattern

Create a central function to get icons by name:

```javascript
/**
 * Gets an icon element by type
 * @param {string} iconType - Icon identifier
 * @param {string} color - Hex color
 * @param {number} size - Size in pixels
 * @returns {SVGElement|null}
 */
function getIconElement(iconType, color, size) {
  switch (iconType) {
    // Status
    case 'checkmark':
      return checkmarkIcon(color, size);
    case 'success':
      return successIcon(color, size);
    case 'warning':
      return warningIcon(color, size);
    case 'error':
      return errorIcon(color, size);
    case 'info':
      return infoIcon(color, size);

    // Trends
    case 'arrowUp':
      return arrowUpIcon(color, size);
    case 'arrowDown':
      return arrowDownIcon(color, size);
    case 'trendingUp':
      return trendingUpIcon(color, size);
    case 'trendingDown':
      return trendingDownIcon(color, size);

    // Finance
    case 'dollar':
      return dollarIcon(color, size);
    case 'creditCard':
      return creditCardIcon(color, size);

    // Achievement
    case 'star':
      return starIcon(color, size);
    case 'trophy':
      return trophyIcon(color, size);

    case 'none':
    default:
      return null;
  }
}

export { getIconElement };
```

## Using Icons in Visualization

```javascript
import { getIconElement } from './icons';

// In drawViz function:
if (showIcon && iconType !== 'none') {
  // Determine icon based on mode
  let finalIconType = iconType;
  let finalIconColor = iconColor;

  if (iconMode === 'conditional') {
    if (displayValue > thresholdValue) {
      finalIconType = iconAbove;
      finalIconColor = colorAbove;
    } else if (displayValue < thresholdValue) {
      finalIconType = iconBelow;
      finalIconColor = colorBelow;
    } else {
      finalIconType = iconEqual;
      finalIconColor = colorEqual;
    }
  }

  const iconElement = getIconElement(finalIconType, finalIconColor, scaledIconSize);

  if (iconElement) {
    const iconContainer = document.createElement('div');
    iconContainer.style.position = 'absolute';
    iconContainer.style.left = '50%';
    iconContainer.style.top = '50%';
    iconContainer.style.transform = `translate(-50%, ${yOffset}px)`;
    iconContainer.style.display = 'flex';
    iconContainer.style.justifyContent = 'center';
    iconContainer.style.alignItems = 'center';
    iconContainer.appendChild(iconElement);
    container.appendChild(iconContainer);
  }
}
```

## Icon Categories

Organize icons by category for the config.json dropdown:

- **Status**: checkmark, success, warning, alert, info, error, question, minus
- **Trends**: arrowUp, arrowDown, arrowRight, trendingUp, trendingDown, activity
- **Charts**: barChart, pieChart, chart (line)
- **Metrics**: gauge, target, percent
- **Finance**: dollar, creditCard, wallet, coins
- **Business**: user, users, clock, calendar, briefcase, list
- **Communication**: mail, bell, phone, message
- **Navigation**: home, settings, search, globe, bookmark
- **Data**: database, cloud, folder
- **Actions**: refresh, download, upload, play, pause
- **Objects**: gift, package, truck
- **Achievement**: star, trophy, medal, crown, award, flag, lightning, rocket, fire, shield
- **Feedback**: heart, thumbsUp, thumbsDown
- **Security**: lock, eye

## Testing Icons

1. Test each icon renders correctly at different sizes (12px to 48px)
2. Verify colors apply correctly
3. Check icons scale proportionally with the container
4. Ensure no console errors from malformed SVG
