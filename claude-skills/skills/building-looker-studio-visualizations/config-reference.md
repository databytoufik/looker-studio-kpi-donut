# Config.json Reference

The config.json file defines the style panel and data fields in Looker Studio.

## Structure

```json
{
  "data": [
    {
      "id": "sectionId",
      "label": "Section Label",
      "elements": [
        { "id": "fieldId", "type": "METRIC", ... }
      ]
    }
  ],
  "style": [
    {
      "id": "sectionId",
      "label": "Section Label",
      "elements": [
        { "id": "elementId", "type": "FILL_COLOR", ... }
      ]
    }
  ]
}
```

## Data Field Types

### METRIC

Numeric value from data source.

```json
{
  "id": "displayMetric",
  "label": "Display Value",
  "type": "METRIC",
  "options": {
    "min": 1,
    "max": 1
  }
}
```

**Access in code:**
```javascript
const value = row.displayMetric?.[0] || 0;
```

### DIMENSION

Categorical/text value from data source.

```json
{
  "id": "labelDimension",
  "label": "Label (optional)",
  "type": "DIMENSION",
  "options": {
    "min": 0,
    "max": 1
  }
}
```

**Access in code:**
```javascript
const label = row.labelDimension?.[0] || '';
```

## Style Element Types

### FILL_COLOR

Color picker that returns an object.

```json
{
  "id": "fillColor",
  "label": "Fill Color",
  "type": "FILL_COLOR",
  "defaultValue": {
    "color": "#4285F4"
  }
}
```

**Access in code:**
```javascript
// Returns: { color: "#4285F4" } or undefined
const fillColor = style.fillColor?.value?.color || '#4285F4';
```

### FONT_COLOR

Font color picker (same pattern as FILL_COLOR).

```json
{
  "id": "valueColor",
  "label": "Value Color",
  "type": "FONT_COLOR",
  "defaultValue": {
    "color": "#2C3E50"
  }
}
```

**Access in code:**
```javascript
const valueColor = style.valueColor?.value?.color || '#2C3E50';
```

### CHECKBOX

Boolean toggle.

```json
{
  "id": "showIcon",
  "label": "Show Icon",
  "type": "CHECKBOX",
  "defaultValue": true
}
```

**Access in code:**
```javascript
const showIcon = style.showIcon?.value ?? true;
```

### SELECT_SINGLE

Dropdown menu with options.

```json
{
  "id": "valueFormat",
  "label": "Number Format",
  "type": "SELECT_SINGLE",
  "defaultValue": "number",
  "options": [
    {"label": "Number", "value": "number"},
    {"label": "Currency", "value": "currency"},
    {"label": "Percent", "value": "percent"}
  ]
}
```

**Access in code:**
```javascript
const format = style.valueFormat?.value || 'number';
```

**Grouped options pattern** (for large dropdowns):
```json
{
  "id": "iconType",
  "label": "Icon",
  "type": "SELECT_SINGLE",
  "defaultValue": "target",
  "options": [
    {"label": "None", "value": "none"},
    {"label": "── STATUS ──", "value": "none"},
    {"label": "✓ Checkmark", "value": "checkmark"},
    {"label": "✔ Success", "value": "success"},
    {"label": "── TRENDS ──", "value": "none"},
    {"label": "↑ Arrow Up", "value": "arrowUp"},
    {"label": "↓ Arrow Down", "value": "arrowDown"}
  ]
}
```

### TEXTINPUT

Free text input field.

```json
{
  "id": "labelText",
  "label": "Static Label Text",
  "type": "TEXTINPUT",
  "defaultValue": ""
}
```

**Access in code:**
```javascript
const labelText = style.labelText?.value || '';
```

### FONT_SIZE

Font size selector (returns number).

```json
{
  "id": "valueFontSize",
  "label": "Value Font Size",
  "type": "SELECT_SINGLE",
  "defaultValue": "28",
  "options": [
    {"label": "10", "value": "10"},
    {"label": "12", "value": "12"},
    {"label": "14", "value": "14"},
    {"label": "16", "value": "16"},
    {"label": "20", "value": "20"},
    {"label": "24", "value": "24"},
    {"label": "32", "value": "32"},
    {"label": "48", "value": "48"},
    {"label": "64", "value": "64"}
  ]
}
```

Note: Use SELECT_SINGLE for font sizes to provide controlled options.

### FONT_FAMILY

Font family dropdown.

```json
{
  "id": "valueFontFamily",
  "label": "Value Font Family",
  "type": "FONT_FAMILY",
  "defaultValue": "Roboto"
}
```

**Access in code:**
```javascript
const fontFamily = style.valueFontFamily?.value || 'Roboto, sans-serif';
```

## Complete Data Section Example

From the KPI Donut Chart project:

```json
{
  "data": [
    {
      "id": "concepts",
      "label": "Data",
      "elements": [
        {
          "id": "displayMetric",
          "label": "Display Value",
          "type": "METRIC",
          "options": { "min": 1, "max": 1 }
        },
        {
          "id": "actualMetric",
          "label": "Actual Value (for donut fill)",
          "type": "METRIC",
          "options": { "min": 1, "max": 1 }
        },
        {
          "id": "totalMetric",
          "label": "Total/Max Value (denominator)",
          "type": "METRIC",
          "options": { "min": 1, "max": 1 }
        },
        {
          "id": "labelDimension",
          "label": "Label (optional)",
          "type": "DIMENSION",
          "options": { "min": 0, "max": 1 }
        }
      ]
    }
  ]
}
```

## Complete Style Section Example

```json
{
  "style": [
    {
      "id": "donut",
      "label": "Donut Arc",
      "elements": [
        {
          "id": "fillColor",
          "label": "Fill Color",
          "type": "FILL_COLOR",
          "defaultValue": { "color": "#4285F4" }
        },
        {
          "id": "backgroundTransparent",
          "label": "Transparent Background",
          "type": "CHECKBOX",
          "defaultValue": false
        },
        {
          "id": "backgroundColor",
          "label": "Background Color",
          "type": "FILL_COLOR",
          "defaultValue": { "color": "#E8EAED" }
        },
        {
          "id": "strokeWidth",
          "label": "Ring Thickness",
          "type": "SELECT_SINGLE",
          "defaultValue": "20",
          "options": [
            {"label": "4", "value": "4"},
            {"label": "8", "value": "8"},
            {"label": "12", "value": "12"},
            {"label": "16", "value": "16"},
            {"label": "20", "value": "20"},
            {"label": "24", "value": "24"},
            {"label": "32", "value": "32"},
            {"label": "40", "value": "40"}
          ]
        },
        {
          "id": "arcGap",
          "label": "Arc Gap (degrees)",
          "type": "SELECT_SINGLE",
          "defaultValue": "0",
          "options": [
            {"label": "0 (Full circle)", "value": "0"},
            {"label": "30", "value": "30"},
            {"label": "60", "value": "60"},
            {"label": "90", "value": "90"},
            {"label": "120", "value": "120"},
            {"label": "180", "value": "180"},
            {"label": "240", "value": "240"}
          ]
        }
      ]
    }
  ]
}
```

## Conditional Style Sections

Show different settings based on a mode selection:

```json
{
  "id": "icon",
  "label": "Icon Settings",
  "elements": [
    {
      "id": "showIcon",
      "label": "Show Icon",
      "type": "CHECKBOX",
      "defaultValue": true
    },
    {
      "id": "iconMode",
      "label": "Icon Mode",
      "type": "SELECT_SINGLE",
      "defaultValue": "static",
      "options": [
        {"label": "Static (single icon)", "value": "static"},
        {"label": "Conditional (by threshold)", "value": "conditional"}
      ]
    }
  ]
},
{
  "id": "iconStatic",
  "label": "Static Icon (when mode = Static)",
  "elements": [
    {
      "id": "iconType",
      "label": "Icon",
      "type": "SELECT_SINGLE",
      "defaultValue": "target",
      "options": [...]
    },
    {
      "id": "iconColor",
      "label": "Color",
      "type": "FILL_COLOR",
      "defaultValue": { "color": "#4285F4" }
    }
  ]
},
{
  "id": "iconConditional",
  "label": "Conditional Icon (when mode = Conditional)",
  "elements": [
    {
      "id": "thresholdValue",
      "label": "Threshold Value",
      "type": "TEXTINPUT",
      "defaultValue": "0"
    },
    {
      "id": "iconAbove",
      "label": "Above: Icon",
      "type": "SELECT_SINGLE",
      "defaultValue": "arrowUp",
      "options": [...]
    },
    {
      "id": "colorAbove",
      "label": "Above: Color",
      "type": "FILL_COLOR",
      "defaultValue": { "color": "#34A853" }
    }
  ]
}
```

## Currency Dropdown Example

Support multiple currencies with proper symbols:

```json
{
  "id": "currencyCode",
  "label": "Currency",
  "type": "SELECT_SINGLE",
  "defaultValue": "USD",
  "options": [
    {"label": "$ USD - US Dollar", "value": "USD"},
    {"label": "€ EUR - Euro", "value": "EUR"},
    {"label": "£ GBP - British Pound", "value": "GBP"},
    {"label": "¥ JPY - Japanese Yen", "value": "JPY"},
    {"label": "¥ CNY - Chinese Yuan", "value": "CNY"},
    {"label": "₹ INR - Indian Rupee", "value": "INR"},
    {"label": "₩ KRW - Korean Won", "value": "KRW"},
    {"label": "CHF - Swiss Franc", "value": "CHF"},
    {"label": "A$ AUD - Australian Dollar", "value": "AUD"},
    {"label": "C$ CAD - Canadian Dollar", "value": "CAD"}
  ]
}
```

Use with `Intl.NumberFormat`:
```javascript
const formatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: currencyCode,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});
return formatter.format(value);
```
