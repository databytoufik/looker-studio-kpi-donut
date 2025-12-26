# Data Access Patterns

How to access data and style values from the Looker Studio callback.

## The Data Object

When using `dscc.subscribeToData(drawViz, { transform: dscc.objectTransform })`, the callback receives:

```javascript
function drawViz(data) {
  // data.tables - Contains the data rows
  // data.style - Contains style configuration values
  // data.fields - Field metadata (rarely needed)
}
```

## Accessing Tables Data

### Basic Pattern

```javascript
const tables = data.tables;
const row = tables.DEFAULT?.[0];

if (!row) {
  container.textContent = 'No data';
  return;
}
```

### Accessing Metrics

Field IDs come from your config.json `data` section:

```javascript
// For config: { "id": "displayMetric", "type": "METRIC" }
const displayValue = row.displayMetric?.[0] || 0;

// For config: { "id": "actualMetric", "type": "METRIC" }
const actualValue = row.actualMetric?.[0] || 0;

// For config: { "id": "totalMetric", "type": "METRIC" }
const totalValue = row.totalMetric?.[0] || 1; // Avoid division by zero
```

### Accessing Dimensions

```javascript
// For config: { "id": "labelDimension", "type": "DIMENSION", "min": 0 }
const dimensionLabel = row.labelDimension?.[0] || '';
```

### Multiple Rows

If your visualization handles multiple data rows:

```javascript
data.tables.DEFAULT.forEach((row, index) => {
  const value = row.metricId?.[0] || 0;
  const label = row.dimensionId?.[0] || `Row ${index}`;
  // Process each row...
});
```

## Accessing Style Values

### Color Values (FILL_COLOR, FONT_COLOR)

These return objects with a `color` property:

```javascript
// FILL_COLOR
const fillColor = style.fillColor?.value?.color || '#4285F4';

// FONT_COLOR
const textColor = style.valueColor?.value?.color || '#2C3E50';

// With transparent option
const backgroundTransparent = style.backgroundTransparent?.value || false;
const backgroundColor = backgroundTransparent
  ? 'transparent'
  : (style.backgroundColor?.value?.color || '#E8EAED');
```

### Dropdown Values (SELECT_SINGLE)

Returns the string value:

```javascript
const format = style.valueFormat?.value || 'number';
const currencyCode = style.currencyCode?.value || 'USD';
const iconType = style.iconType?.value || 'target';
```

### Boolean Values (CHECKBOX)

```javascript
const showIcon = style.showIcon?.value ?? true;
const compactNumbers = style.compactNumbers?.value ?? true;
const showTooltip = style.showTooltip?.value !== false; // default true
```

### Text Input Values (TEXTINPUT)

```javascript
const labelText = style.labelText?.value || '';
const thresholdValue = parseFloat(style.thresholdValue?.value) || 0;
```

### Font Values

```javascript
const fontSize = style.valueFontSize?.value || 28;
const fontFamily = style.valueFontFamily?.value || 'Roboto, sans-serif';
```

## Complete Style Access Example

From the KPI Donut Chart:

```javascript
function drawViz(data) {
  const style = data.style;

  // Donut settings
  const fillColor = style.fillColor?.value?.color || '#4285F4';
  const backgroundTransparent = style.backgroundTransparent?.value || false;
  const backgroundColor = backgroundTransparent
    ? 'transparent'
    : (style.backgroundColor?.value?.color || '#E8EAED');
  const strokeWidth = parseInt(style.strokeWidth?.value) || 20;
  const arcGap = parseInt(style.arcGap?.value) || 0;

  // Center text settings
  const valueFormat = style.valueFormat?.value || 'number';
  const currencyCode = style.currencyCode?.value || 'USD';
  const decimalPlaces = style.decimalPlaces?.value || 'auto';
  const valueColor = style.valueColor?.value?.color || '#2C3E50';
  const valueFontSize = parseInt(style.valueFontSize?.value) || 28;
  const valueFontFamily = style.valueFontFamily?.value || 'Roboto, sans-serif';
  const compactNumbers = style.compactNumbers?.value ?? true;

  // Label settings
  const labelColor = style.labelColor?.value?.color || '#2C3E50';
  const labelFontSize = parseInt(style.labelFontSize?.value) || 24;
  const labelFontFamily = style.labelFontFamily?.value || 'Roboto, sans-serif';
  const labelText = style.labelText?.value || '';

  // Icon settings
  const showIcon = style.showIcon?.value ?? true;
  const iconMode = style.iconMode?.value || 'static';
  const iconType = style.iconType?.value || 'target';
  const iconColor = style.iconColor?.value?.color || fillColor;
  const iconSize = parseInt(style.iconSize?.value) || 28;

  // Conditional icon settings
  const thresholdValue = parseFloat(style.thresholdValue?.value) || 0;
  const iconAbove = style.iconAbove?.value || 'arrowUp';
  const colorAbove = style.colorAbove?.value?.color || '#34A853';
  const iconBelow = style.iconBelow?.value || 'arrowDown';
  const colorBelow = style.colorBelow?.value?.color || '#EA4335';
  const iconEqual = style.iconEqual?.value || 'none';
  const colorEqual = style.colorEqual?.value?.color || '#FBBC04';

  // ... visualization code
}
```

## Number Formatting

### Compact Notation (K, M, B)

```javascript
function formatCompact(val, decimals = 1) {
  const absVal = Math.abs(val);
  if (absVal >= 1e9) {
    return (val / 1e9).toFixed(decimals) + 'B';
  } else if (absVal >= 1e6) {
    return (val / 1e6).toFixed(decimals) + 'M';
  } else if (absVal >= 1e3) {
    return (val / 1e3).toFixed(decimals) + 'K';
  }
  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();
}
```

### Full Format Function

```javascript
function formatValue(value, formatOptions = {}) {
  if (value === null || value === undefined || isNaN(value)) {
    return '-';
  }

  const {
    format = 'number',
    currencyCode = 'USD',
    decimalPlaces = 'auto',
    useCompact = false
  } = formatOptions;

  // Determine decimal places
  let minDecimals = 0;
  let maxDecimals = 2;
  if (decimalPlaces !== 'auto') {
    const dp = parseInt(decimalPlaces, 10);
    minDecimals = dp;
    maxDecimals = dp;
  }

  // Percent format
  if (format === 'percent') {
    const percentValue = value * 100;
    if (useCompact) {
      return formatCompact(percentValue, maxDecimals) + '%';
    }
    return percentValue.toLocaleString(undefined, {
      minimumFractionDigits: minDecimals,
      maximumFractionDigits: maxDecimals
    }) + '%';
  }

  // Currency format
  if (format === 'currency') {
    try {
      if (useCompact) {
        const formatter = new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: currencyCode,
          notation: 'compact',
          minimumFractionDigits: 0,
          maximumFractionDigits: maxDecimals
        });
        return formatter.format(value);
      }

      const formatter = new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: minDecimals,
        maximumFractionDigits: maxDecimals
      });
      return formatter.format(value);
    } catch (e) {
      console.warn('Currency format error:', e);
      return `${currencyCode} ${value.toLocaleString()}`;
    }
  }

  // Number format
  if (useCompact) {
    return formatCompact(value, maxDecimals);
  }

  return value.toLocaleString(undefined, {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals
  });
}
```

## Responsive Sizing

Scale elements based on container size:

```javascript
const width = dscc.getWidth();
const height = dscc.getHeight();
const minDimension = Math.min(width, height);

// Base unit for scaling (1% of container)
const baseUnit = minDimension / 100;

// Scale factor relative to 300px baseline
const scaleFactor = minDimension / 300;

// Scale font sizes
const scaledValueFontSize = Math.round(valueFontSize * scaleFactor);
const scaledLabelFontSize = Math.round(labelFontSize * scaleFactor);

// Scale icon with constraints
const minIconSize = Math.round(16 * scaleFactor);
const maxIconSize = Math.round(48 * scaleFactor);
const scaledIconSize = Math.max(minIconSize, Math.min(iconSize * scaleFactor, maxIconSize));
```

## Container Setup

```javascript
function init() {
  if (!document.getElementById('viz')) {
    const vizDiv = document.createElement('div');
    vizDiv.id = 'viz';
    vizDiv.style.width = '100%';
    vizDiv.style.height = '100%';
    document.body.appendChild(vizDiv);

    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'hidden';
  }

  dscc.subscribeToData(drawViz, { transform: dscc.objectTransform });
}

init();
```

## Clearing Previous Content

Always clear before redrawing:

```javascript
function clearViz() {
  const container = document.getElementById('viz');
  if (container) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
  }
}

function drawViz(data) {
  clearViz();
  // ... build visualization
}
```

## Tooltip Positioning with Boundary Detection

Tooltips can get cut off near container edges. Use boundary detection to keep them visible:

```javascript
// Create tooltip element
const tooltip = document.createElement('div');
tooltip.style.cssText = `
  position: absolute;
  padding: 6px 10px;
  background: ${tooltipBackground};
  color: ${tooltipTextColor};
  border-radius: 4px;
  font-size: 12px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s ease;
  z-index: 1000;
  white-space: nowrap;
`;
container.appendChild(tooltip);

// Position tooltip within container bounds
function positionTooltip(event) {
  if (!tooltip) return;
  const rect = container.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  const tooltipWidth = tooltipRect.width || 100;
  const tooltipHeight = tooltipRect.height || 30;

  // Initial position (right and above cursor)
  let x = event.clientX - rect.left + 10;
  let y = event.clientY - rect.top - tooltipHeight - 5;

  // Check right boundary - flip to left if needed
  if (x + tooltipWidth > rect.width) {
    x = event.clientX - rect.left - tooltipWidth - 10;
  }

  // Check left boundary
  if (x < 0) x = 5;

  // Check top boundary - flip below cursor if needed
  if (y < 0) {
    y = event.clientY - rect.top + 15;
  }

  // Check bottom boundary
  if (y + tooltipHeight > rect.height) {
    y = rect.height - tooltipHeight - 5;
  }

  tooltip.style.left = x + 'px';
  tooltip.style.top = y + 'px';
}

// Event handlers
function showTooltip(event, text) {
  tooltip.textContent = text;
  tooltip.style.opacity = '1';
  positionTooltip(event);
}

function hideTooltip() {
  tooltip.style.opacity = '0';
}
```

**Key points:**

- Get tooltip dimensions after setting content
- Check all four boundaries (right, left, top, bottom)
- Flip position when approaching edges
- Use fallback dimensions for first render
