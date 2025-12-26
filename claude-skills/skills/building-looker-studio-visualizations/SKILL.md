---
name: building-looker-studio-visualizations
description: Build custom Looker Studio community visualizations using D3.js, SVG, and the Google DSCC library. Use when creating visualization components, configuring donut/gauge charts with metrics, implementing conditional icons, setting up style panels, or deploying to Google Cloud Storage.
---

# Building Looker Studio Community Visualizations

Build custom community visualizations for Google Looker Studio using JavaScript, D3.js, and the @google/dscc library.

## Quick Start

1. Set up project structure with manifest.json, config.json, src/index.js
2. Configure data fields (metrics/dimensions) and style elements in config.json
3. Implement visualization logic using `dscc.subscribeToData()` with `objectTransform`
4. Use D3.js for SVG rendering (arcs, paths, shapes)
5. Build with Webpack and deploy to Google Cloud Storage

## Project Structure

```
visualization-name/
├── src/
│   ├── index.js          # Main visualization code
│   └── icons.js          # SVG icon library (optional)
├── dist/
│   └── viz.js            # Webpack bundle (generated)
├── manifest.json         # Looker Studio component registration
├── config.json           # Style panel and data field configuration
├── package.json          # Dependencies: @google/dscc, d3
└── webpack.config.js     # Bundle configuration
```

## Core Patterns

### Initialize Visualization

```javascript
import * as dscc from '@google/dscc';
import * as d3 from 'd3';

function drawViz(data) {
  // Clear previous content
  const container = document.getElementById('viz');
  while (container?.firstChild) {
    container.removeChild(container.firstChild);
  }

  // Get responsive dimensions
  const width = dscc.getWidth();
  const height = dscc.getHeight();

  // Access style with fallback to defaults
  const style = data.style;
  const fillColor = style.fillColor?.value?.color || '#4285F4';

  // Access data
  const row = data.tables.DEFAULT?.[0];
  if (!row) {
    container.textContent = 'No data';
    return;
  }

  // Field IDs match config.json
  const metricValue = row.metricId?.[0] || 0;

  // Build visualization with D3...
}

// Subscribe with objectTransform (easier data access)
dscc.subscribeToData(drawViz, { transform: dscc.objectTransform });
```

### Style Value Access Patterns

```javascript
// FILL_COLOR and FONT_COLOR return objects
const color = style.fillColor?.value?.color || style.fillColor?.defaultValue?.color || '#4285F4';

// SELECT_SINGLE returns string
const format = style.valueFormat?.value || 'number';

// CHECKBOX returns boolean
const showIcon = style.showIcon?.value ?? true;

// TEXTINPUT returns string (can be empty)
const labelText = style.labelText?.value || '';

// FONT_SIZE returns number
const fontSize = style.valueFontSize?.value || 28;

// FONT_FAMILY returns string
const fontFamily = style.valueFontFamily?.value || 'Roboto, sans-serif';
```

### D3 Arc Rendering

```javascript
const arcGenerator = d3.arc()
  .innerRadius(innerRadius)
  .outerRadius(outerRadius)
  .cornerRadius(strokeWidth / 2);

// Arc angles in RADIANS (not degrees)
const gapRadians = (arcGapDegrees * Math.PI) / 180;
const visibleArcAngle = Math.PI * 2 - gapRadians;

// Background arc
svg.append('path')
  .attr('d', arcGenerator({ startAngle: 0, endAngle: Math.PI * 2 }))
  .attr('fill', backgroundColor);

// Foreground arc (percentage fill)
const fillEndAngle = visibleArcAngle * percentage;
svg.append('path')
  .attr('d', arcGenerator({ startAngle: 0, endAngle: fillEndAngle }))
  .attr('fill', fillColor);
```

## Detailed Guides

- [Config.json Reference](config-reference.md) - All style element types with examples
- [Data Access Patterns](data-access.md) - Metrics, dimensions, and style value handling
- [SVG Icon Creation](icons-reference.md) - Security-first icon patterns
- [Troubleshooting](troubleshooting.md) - Common issues and solutions

## Deployment

```bash
# Install dependencies
npm install

# Build production bundle
npm run build

# Deploy to GCS
gsutil cp dist/viz.js gs://your-bucket-name/
gsutil cp config.json gs://your-bucket-name/
gsutil cp manifest.json gs://your-bucket-name/

# Make bucket publicly readable (first time only)
gsutil iam ch allUsers:objectViewer gs://your-bucket-name
```

## Adding to Looker Studio

1. Open a Looker Studio report
2. Click "Community visualizations and components" in toolbar
3. Click "Build your own visualization"
4. Enter manifest path: `gs://your-bucket-name/manifest.json`
5. Click Submit

## Key Gotchas

1. **FILL_COLOR returns object**: Access via `style.id.value.color`, not `style.id.value`
2. **Arc angles are radians**: Convert degrees with `(degrees * Math.PI) / 180`
3. **Use objectTransform**: Much easier than tableTransform for data access
4. **Always provide fallbacks**: Style values can be undefined on first render
5. **Clear container**: Remove all children before redrawing to prevent memory leaks
6. **Responsive sizing**: Use `dscc.getWidth()/getHeight()` and scale proportionally
7. **Clamp percentages**: Use `Math.max(0, Math.min(value/total, 1))` to handle negative values and overflow

## Best Practices

1. Use `createElementNS` for SVG elements (never inject HTML strings)
2. Handle empty data gracefully with a message
3. Keep `devMode: true` in manifest during development
4. Test with different data sizes (empty, one row, many rows)
5. Scale fonts and elements based on container size for responsiveness

## Official Resources

- [Looker Studio Visualization Documentation](https://developers.google.com/looker-studio/visualization)
- [Community Visualizations GitHub Examples](https://github.com/googledatastudio/community-visualizations)
- [@google/dscc on npm](https://www.npmjs.com/package/@google/dscc)
- [@google/dscc-scripts for Local Development](https://www.npmjs.com/package/@google/dscc-scripts)
