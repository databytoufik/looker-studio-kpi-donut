# Troubleshooting Guide

Common issues encountered when building Looker Studio community visualizations and their solutions.

## Visualization Not Appearing

### Check 1: GCS Bucket Access

```bash
# Verify bucket is publicly readable
gsutil iam get gs://your-bucket-name

# Should show: allUsers:objectViewer
# If not, add it:
gsutil iam ch allUsers:objectViewer gs://your-bucket-name
```

### Check 2: Manifest Paths

Ensure `manifest.json` has correct paths:

```json
{
  "resource": {
    "js": "gs://your-bucket-name/viz.js",
    "config": "gs://your-bucket-name/config.json"
  }
}
```

### Check 3: Browser Console

Open DevTools (F12) and check for:
- 404 errors (file not found)
- CORS errors
- JavaScript errors

### Check 4: File Upload

Verify files are actually uploaded:

```bash
gsutil ls gs://your-bucket-name/
# Should show: viz.js, config.json, manifest.json
```

## Style Values Not Updating

**Issue**: Changes in the style panel don't affect the visualization.

### Check 1: Field ID Mismatch

Ensure the ID in config.json matches exactly what you're accessing:

```json
// config.json
{ "id": "fillColor", ... }
```

```javascript
// index.js - must match exactly
const color = style.fillColor?.value?.color;
```

### Check 2: Missing Fallback

Always provide default values:

```javascript
// Bad - can return undefined
const color = style.fillColor.value.color;

// Good - fallback chain
const color = style.fillColor?.value?.color || '#4285F4';
```

### Check 3: Color Object Structure

FILL_COLOR and FONT_COLOR return objects, not strings:

```javascript
// Wrong
const color = style.fillColor?.value;  // Returns { color: "#xxx" }

// Correct
const color = style.fillColor?.value?.color;  // Returns "#xxx"
```

## Data Not Loading

### Check 1: Config Data Section

Verify min/max options:

```json
{
  "id": "displayMetric",
  "type": "METRIC",
  "options": {
    "min": 1,  // Requires at least 1 metric
    "max": 1   // Allows at most 1 metric
  }
}
```

### Check 2: Field ID Access

Use the exact ID from config.json:

```javascript
// config.json has: { "id": "displayMetric" }
const value = row.displayMetric?.[0];  // Correct
const value = row.metric?.[0];         // Wrong - ID doesn't match
```

### Check 3: Empty Data Handling

Always check for empty data:

```javascript
const tables = data.tables;
if (!tables?.DEFAULT?.length) {
  container.textContent = 'No data';
  return;
}
```

## Arc Not Rendering Correctly

### Issue: Arc Angles Wrong

D3 uses radians, not degrees:

```javascript
// Wrong - degrees
const endAngle = 180;

// Correct - convert to radians
const endAngle = (180 * Math.PI) / 180;  // = Math.PI
```

### Issue: Arc Gap Calculation

For gauge-style arcs with a gap at the bottom:

```javascript
const gapRadians = (arcGapDegrees * Math.PI) / 180;
const visibleArcAngle = Math.PI * 2 - gapRadians;

// Start from left/west edge
const arcStartAngle = Math.PI + gapRadians / 2;
const arcEndAngle = arcStartAngle + visibleArcAngle;
```

### Issue: Arc Not Centered

Use transform to center:

```javascript
svg.append('g')
  .attr('transform', `translate(${width / 2}, ${height / 2})`)
  .append('path')
  .attr('d', arcGenerator({ startAngle: 0, endAngle: endAngle }));
```

## Icons Not Showing

### Check 1: Icon Type Match

Ensure icon type from config matches switch case:

```javascript
// config.json: "value": "arrowUp"
case 'arrowUp':  // Must match exactly
  return arrowUpIcon(color, size);
```

### Check 2: SVG Namespace

Must use SVG namespace for all elements:

```javascript
// Wrong - creates HTML element
const path = document.createElement('path');

// Correct - creates SVG element
const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
```

### Check 3: Color Application

SVG stroke icons need stroke, not fill:

```javascript
// For stroke-based icons
path.setAttribute('stroke', color);
path.setAttribute('fill', 'none');

// For filled icons
path.setAttribute('fill', color);
```

## Tooltip Not Working

### Check 1: Event Handlers

Attach handlers after creating elements:

```javascript
const arc = svg.append('path')
  .attr('d', arcGenerator(...))
  .style('cursor', 'pointer');

arc.on('mouseenter', showTooltip)
   .on('mousemove', moveTooltip)
   .on('mouseleave', hideTooltip);
```

### Check 2: Pointer Events

Ensure tooltip doesn't block mouse:

```javascript
tooltip.style.pointerEvents = 'none';
```

### Check 3: Z-Index

Tooltip must be above other elements:

```javascript
tooltip.style.zIndex = '1000';
```

## Responsive Sizing Issues

### Issue: Elements Too Large/Small

Scale based on container size:

```javascript
const minDimension = Math.min(width, height);
const scaleFactor = minDimension / 300;  // 300px baseline

const scaledFontSize = Math.round(baseFontSize * scaleFactor);
```

### Issue: Content Overflows

Calculate safe area inside donut:

```javascript
const outerRadius = minDimension * 0.45;
const innerRadius = outerRadius - strokeWidth;
const safeRadius = innerRadius * 0.85;  // 15% padding

// Ensure content fits
const maxContentHeight = safeRadius * 2;
```

## Deployment Issues

### Issue: Changes Not Appearing

Looker Studio caches aggressively. Force refresh:

1. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
2. If still cached, add version query string:

```bash
# Upload with cache-control
gsutil -h "Cache-Control:no-cache" cp dist/viz.js gs://bucket/
```

### Issue: CORS Errors

Ensure bucket has proper CORS configuration:

```bash
# Create cors.json
cat > cors.json << EOF
[
  {
    "origin": ["*"],
    "method": ["GET"],
    "responseHeader": ["Content-Type"],
    "maxAgeSeconds": 3600
  }
]
EOF

# Apply CORS config
gsutil cors set cors.json gs://your-bucket-name
```

## Development Workflow

### Quick Iteration Cycle

```bash
# 1. Make changes to src/index.js

# 2. Build
npm run build

# 3. Deploy
gsutil cp dist/viz.js gs://your-bucket-name/

# 4. In Looker Studio: Ctrl+Shift+R to refresh

# 5. Check browser console for errors
```

### Debug Logging

Add console logs to understand data structure:

```javascript
function drawViz(data) {
  console.log('Full data object:', data);
  console.log('Style object:', data.style);
  console.log('Tables:', data.tables);
  console.log('First row:', data.tables.DEFAULT?.[0]);

  // ... rest of visualization
}
```

Remember to remove debug logs before production deployment.
