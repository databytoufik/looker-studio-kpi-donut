/**
 * KPI Donut Chart - Looker Studio Community Visualization
 * A customizable donut chart with center value, label, and icon
 */

import * as dscc from '@google/dscc';
import * as d3 from 'd3';
import { getIconElement } from './icons';

/**
 * Clears the visualization container
 */
function clearViz() {
  const container = document.getElementById('viz');
  if (container) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
  }
}

/**
 * Formats a number to compact notation (K, M, B)
 * @param {number} val - The value to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Compact formatted value
 */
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

/**
 * Formats the KPI value using manual style settings
 * @param {number} value - The value to format
 * @param {Object} formatOptions - Format options from style settings
 * @param {string} formatOptions.format - 'number', 'currency', or 'percent'
 * @param {string} formatOptions.currencyCode - Currency code (e.g., 'USD', 'EUR')
 * @param {string} formatOptions.decimalPlaces - 'auto', '0', '1', '2', '3'
 * @param {boolean} formatOptions.useCompact - Whether to use compact notation
 * @returns {string} Formatted value
 */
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

  // Handle percent format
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

  // Handle currency format
  if (format === 'currency') {
    try {
      if (useCompact) {
        // Compact notation with currency symbol
        const formatter = new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: currencyCode,
          notation: 'compact',
          minimumFractionDigits: 0,
          maximumFractionDigits: maxDecimals
        });
        return formatter.format(value);
      }

      // Standard currency formatting with proper symbol
      const formatter = new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: minDecimals,
        maximumFractionDigits: maxDecimals
      });
      return formatter.format(value);
    } catch (e) {
      // Fallback if currency code is invalid
      console.warn('Currency format error:', e);
      return `${currencyCode} ${value.toLocaleString()}`;
    }
  }

  // Default number formatting
  if (useCompact) {
    return formatCompact(value, maxDecimals);
  }

  return value.toLocaleString(undefined, {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals
  });
}

/**
 * Draws the KPI Donut Chart
 * @param {Object} data - Data from Looker Studio
 */
function drawViz(data) {
  clearViz();

  // Get container dimensions
  const width = dscc.getWidth();
  const height = dscc.getHeight();

  // Get style settings with defaults
  const style = data.style;

  // Donut settings
  const fillColor = style.fillColor?.value?.color || '#4285F4';
  const backgroundTransparent = style.backgroundTransparent?.value || false;
  const backgroundColor = backgroundTransparent
    ? 'transparent'
    : (style.backgroundColor?.value?.color || '#E8EAED');
  const strokeWidth = style.strokeWidth?.value || 12;
  const arcGap = style.arcGap?.value || 0;

  // Center text settings
  const valueFormat = style.valueFormat?.value || 'number';
  const currencyCode = style.currencyCode?.value || 'USD';
  const decimalPlaces = style.decimalPlaces?.value || 'auto';
  const valueColor = style.valueColor?.value?.color || '#202124';
  const valueFontSize = style.valueFontSize?.value || 32;
  const valueFontFamily = style.valueFontFamily?.value || 'Roboto, sans-serif';
  const compactNumbers = style.compactNumbers?.value || false;
  const labelColor = style.labelColor?.value?.color || '#5F6368';

  // Create format options object for formatValue
  const formatOptions = {
    format: valueFormat,
    currencyCode: currencyCode,
    decimalPlaces: decimalPlaces,
    useCompact: compactNumbers
  };
  const labelFontSize = style.labelFontSize?.value || 14;
  const labelFontFamily = style.labelFontFamily?.value || 'Roboto, sans-serif';
  const labelText = style.labelText?.value || '';

  // Icon settings
  const showIcon = style.showIcon?.value || false;
  const iconMode = style.iconMode?.value || 'static';
  const iconType = style.iconType?.value || 'none';
  const iconColor = style.iconColor?.value?.color || fillColor;
  const iconSize = style.iconSize?.value || 24;

  // Conditional icon settings
  const thresholdValue = parseFloat(style.thresholdValue?.value) || 0;
  const iconAbove = style.iconAbove?.value || 'arrowUp';
  const colorAbove = style.colorAbove?.value?.color || '#34A853';
  const iconBelow = style.iconBelow?.value || 'arrowDown';
  const colorBelow = style.colorBelow?.value?.color || '#EA4335';
  const iconEqual = style.iconEqual?.value || 'none';
  const colorEqual = style.colorEqual?.value?.color || '#FBBC04';

  // Tooltip settings
  const showTooltip = style.showTooltip?.value !== false; // default true
  const tooltipContent = style.tooltipContent?.value || 'both';
  const tooltipValueFormat = style.tooltipValueFormat?.value || 'number';
  const tooltipCurrencyCode = style.tooltipCurrencyCode?.value || 'USD';
  const tooltipDecimalPlaces = style.tooltipDecimalPlaces?.value || '0';
  const tooltipFilledLabel = style.tooltipFilledLabel?.value || '';
  const tooltipRemainingLabel = style.tooltipRemainingLabel?.value || 'Remaining';
  const tooltipBackground = style.tooltipBackground?.value?.color || '#202124';
  const tooltipTextColor = style.tooltipTextColor?.value?.color || '#FFFFFF';

  // General settings
  // Container uses Looker Studio's native background settings

  // Get data values
  const tables = data.tables;
  let displayValue = 0;
  let actualValue = 0;
  let totalValue = 1;
  let dimensionLabel = '';

  if (tables && tables.DEFAULT && tables.DEFAULT.length > 0) {
    const row = tables.DEFAULT[0];

    // Access data by field IDs from config.json
    // displayMetric, actualMetric, totalMetric, labelDimension
    if (row.displayMetric && row.displayMetric.length > 0) {
      displayValue = row.displayMetric[0];
    }
    if (row.actualMetric && row.actualMetric.length > 0) {
      actualValue = row.actualMetric[0];
    } else {
      actualValue = displayValue; // fallback
    }
    if (row.totalMetric && row.totalMetric.length > 0) {
      totalValue = row.totalMetric[0];
    }
    if (row.labelDimension && row.labelDimension.length > 0) {
      dimensionLabel = row.labelDimension[0];
    }
  }

  // Calculate percentage for donut fill (clamp to 0-1 range for valid arc rendering)
  const percentage = totalValue > 0 ? Math.max(0, Math.min(actualValue / totalValue, 1)) : 0;

  // Use static label if provided, otherwise use dimension label
  const finalLabel = labelText || dimensionLabel || '';

  // Create container
  const container = document.getElementById('viz');
  container.style.backgroundColor = 'transparent';
  container.style.width = '100%';
  container.style.height = '100%';
  container.style.display = 'flex';
  container.style.justifyContent = 'center';
  container.style.alignItems = 'center';
  container.style.overflow = 'hidden';
  container.style.position = 'relative';

  // ========== RESPONSIVE SIZING SYSTEM ==========
  const minDimension = Math.min(width, height);
  const baseUnit = minDimension / 100; // 1% of container

  // Outer radius: 45% of container
  const outerRadius = minDimension * 0.45;

  // Scale fonts and icon proportionally to container size
  // User values are treated as base values for a 300px container
  const scaleFactor = minDimension / 300;
  const scaledValueFontSize = Math.round(valueFontSize * scaleFactor);
  const scaledLabelFontSize = Math.round(labelFontSize * scaleFactor);

  // Icon size with min/max constraints (scales proportionally)
  const minIconSizeLimit = Math.round(16 * scaleFactor);
  const maxIconSizeLimit = Math.round(48 * scaleFactor);
  const scaledIconSize = Math.max(minIconSizeLimit, Math.min(Math.round(iconSize * scaleFactor), maxIconSizeLimit));

  // Calculate minimum inner radius to fit content with padding
  const padding = baseUnit * 8;
  const contentHeight = scaledValueFontSize + scaledLabelFontSize + (showIcon ? scaledIconSize : 0);
  const contentWidth = Math.max(scaledValueFontSize * 2.5, scaledLabelFontSize * 6);
  const minInnerRadius = Math.max(contentHeight, contentWidth) / 2 + padding;

  // Ring thickness constraints
  const minStrokeWidth = Math.max(4, baseUnit * 2);
  const maxStrokeWidth = outerRadius - minInnerRadius;
  const scaledStrokeWidth = Math.round(strokeWidth * scaleFactor);
  const clampedStrokeWidth = Math.max(minStrokeWidth, Math.min(scaledStrokeWidth, maxStrokeWidth));
  const innerRadius = outerRadius - clampedStrokeWidth;

  // ========== CREATE SVG ==========
  const svg = d3.select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height);

  const g = svg.append('g')
    .attr('transform', `translate(${width / 2}, ${height / 2})`);

  // ========== TOOLTIP SETUP ==========
  let tooltip = null;
  let showFilledTooltip = null;
  let showRemainingTooltip = null;
  let moveTooltipHandler = null;
  let hideTooltipHandler = null;

  if (showTooltip) {
    tooltip = document.createElement('div');
    tooltip.style.cssText = `
      position: absolute;
      padding: 8px 12px;
      background: ${tooltipBackground};
      color: ${tooltipTextColor};
      border-radius: 4px;
      font-size: 12px;
      font-family: Roboto, sans-serif;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease;
      z-index: 1000;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
    `;
    container.appendChild(tooltip);

    // Create separate format options for tooltip values
    const tooltipFormatOptions = {
      format: tooltipValueFormat,
      currencyCode: tooltipCurrencyCode,
      decimalPlaces: tooltipDecimalPlaces,
      useCompact: false // tooltips should show full values
    };

    // Build tooltip content for FILLED arc (uses actualValue - what the donut visually represents)
    const percentDisplay = (percentage * 100).toFixed(1) + '%';
    const actualValueDisplay = formatValue(actualValue, tooltipFormatOptions);
    const filledPrefix = tooltipFilledLabel ? `${tooltipFilledLabel}: ` : '';
    let filledTooltipText = '';
    if (tooltipContent === 'value') {
      filledTooltipText = `${filledPrefix}${actualValueDisplay}`;
    } else if (tooltipContent === 'percent') {
      filledTooltipText = `${filledPrefix}${percentDisplay}`;
    } else {
      filledTooltipText = `${filledPrefix}${actualValueDisplay} (${percentDisplay})`;
    }

    // Build tooltip content for REMAINING arc (totalValue - actualValue)
    const remainingValue = Math.max(0, totalValue - actualValue);
    const remainingPercent = ((1 - percentage) * 100).toFixed(1) + '%';
    const remainingValueDisplay = formatValue(remainingValue, tooltipFormatOptions);
    const remainingPrefix = tooltipRemainingLabel ? `${tooltipRemainingLabel}: ` : '';
    let remainingTooltipText = '';
    if (tooltipContent === 'value') {
      remainingTooltipText = `${remainingPrefix}${remainingValueDisplay}`;
    } else if (tooltipContent === 'percent') {
      remainingTooltipText = `${remainingPrefix}${remainingPercent}`;
    } else {
      remainingTooltipText = `${remainingPrefix}${remainingValueDisplay} (${remainingPercent})`;
    }

    // Helper function to position tooltip within container bounds
    function positionTooltip(event) {
      if (!tooltip) return;
      const rect = container.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const tooltipWidth = tooltipRect.width || 100; // fallback width
      const tooltipHeight = tooltipRect.height || 30; // fallback height

      // Calculate initial position (to the right and above cursor)
      let x = event.clientX - rect.left + 10;
      let y = event.clientY - rect.top - tooltipHeight - 5;

      // Check right boundary - flip to left side if needed
      if (x + tooltipWidth > rect.width) {
        x = event.clientX - rect.left - tooltipWidth - 10;
      }

      // Check left boundary
      if (x < 0) {
        x = 5;
      }

      // Check top boundary - flip to below cursor if needed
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

    // Tooltip event handlers for FILLED arc
    showFilledTooltip = function(event) {
      if (!tooltip) return;
      tooltip.textContent = filledTooltipText;
      tooltip.style.opacity = '1';
      positionTooltip(event);
    };

    // Tooltip event handlers for REMAINING arc
    showRemainingTooltip = function(event) {
      if (!tooltip) return;
      tooltip.textContent = remainingTooltipText;
      tooltip.style.opacity = '1';
      positionTooltip(event);
    };

    moveTooltipHandler = function(event) {
      if (!tooltip) return;
      positionTooltip(event);
    };

    hideTooltipHandler = function() {
      if (!tooltip) return;
      tooltip.style.opacity = '0';
    };
  }

  // ========== ARC RENDERING ==========
  const gapRadians = (arcGap * Math.PI) / 180;
  const visibleArcAngle = Math.PI * 2 - gapRadians;

  const arcGenerator = d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius)
    .cornerRadius(clampedStrokeWidth / 2);

  if (gapRadians === 0) {
    // Full circle - simple case
    // Background arc (shows remaining)
    const bgArc = g.append('path')
      .attr('d', arcGenerator({ startAngle: 0, endAngle: Math.PI * 2 }))
      .attr('fill', backgroundColor)
      .style('cursor', showTooltip ? 'pointer' : 'default');

    // Foreground arc - starts at top (0), goes clockwise (shows actual)
    if (percentage > 0) {
      const fillEndAngle = Math.PI * 2 * percentage;
      const fgArc = g.append('path')
        .attr('d', arcGenerator({ startAngle: 0, endAngle: fillEndAngle }))
        .attr('fill', fillColor)
        .style('cursor', showTooltip ? 'pointer' : 'default');

      if (showTooltip) {
        fgArc.on('mouseenter', showFilledTooltip)
          .on('mousemove', moveTooltipHandler)
          .on('mouseleave', hideTooltipHandler);
      }
    }

    if (showTooltip) {
      bgArc.on('mouseenter', showRemainingTooltip)
        .on('mousemove', moveTooltipHandler)
        .on('mouseleave', hideTooltipHandler);
    }
  } else {
    // Gap at bottom - arc spans from left edge (west) through top to right edge (east)
    const arcStartAngle = Math.PI + gapRadians / 2;  // Left/west edge (~7 o'clock)
    const arcEndAngle = arcStartAngle + visibleArcAngle;  // Right/east edge (~5 o'clock)

    // Background arc - ONE continuous piece (shows remaining)
    const bgArc = g.append('path')
      .attr('d', arcGenerator({ startAngle: arcStartAngle, endAngle: arcEndAngle }))
      .attr('fill', backgroundColor)
      .style('cursor', showTooltip ? 'pointer' : 'default');

    // Foreground arc - starts from LEFT (west) edge, goes clockwise (shows actual)
    if (percentage > 0) {
      const fillArcAngle = visibleArcAngle * percentage;
      const fgArc = g.append('path')
        .attr('d', arcGenerator({ startAngle: arcStartAngle, endAngle: arcStartAngle + fillArcAngle }))
        .attr('fill', fillColor)
        .style('cursor', showTooltip ? 'pointer' : 'default');

      if (showTooltip) {
        fgArc.on('mouseenter', showFilledTooltip)
          .on('mousemove', moveTooltipHandler)
          .on('mouseleave', hideTooltipHandler);
      }
    }

    if (showTooltip) {
      bgArc.on('mouseenter', showRemainingTooltip)
        .on('mousemove', moveTooltipHandler)
        .on('mouseleave', hideTooltipHandler);
    }
  }

  // ========== CENTER CONTENT LAYOUT ==========
  const safeRadius = innerRadius * 0.85;

  // LABEL is ALWAYS centered at y=0
  const finalLabelY = 0;

  // Determine what content we have
  const hasLabel = finalLabel && finalLabel.trim() !== '';
  const hasIcon = showIcon && iconType !== 'none';

  // VALUE is positioned in upper area (centered between top ring and label)
  // If no label and no icon, value is centered
  let finalValueY;
  if (!hasLabel && !hasIcon) {
    finalValueY = 0; // Centered when alone
  } else {
    // Centered between top of safe area and label
    const topOfLabel = hasLabel ? -scaledLabelFontSize / 2 : 0;
    finalValueY = (-safeRadius + topOfLabel) / 2;
  }

  g.append('text')
    .attr('x', 0)
    .attr('y', finalValueY)
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('fill', valueColor)
    .attr('font-size', `${scaledValueFontSize}px`)
    .attr('font-family', valueFontFamily)
    .attr('font-weight', '500')
    .text(formatValue(displayValue, formatOptions));

  // Label text - ALWAYS at center (y=0)
  if (hasLabel) {
    g.append('text')
      .attr('x', 0)
      .attr('y', finalLabelY)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('fill', labelColor)
      .attr('font-size', `${scaledLabelFontSize}px`)
      .attr('font-family', labelFontFamily)
      .text(finalLabel);
  }

  // ICON is positioned in lower area (centered between label and bottom ring)
  if (hasIcon) {
    const labelBottom = hasLabel ? scaledLabelFontSize / 2 : 0;
    const finalIconY = (labelBottom + safeRadius) / 2;

    // Determine which icon and color to use based on mode
    let finalIconType = iconType;
    let finalIconColor = iconColor;

    if (iconMode === 'conditional') {
      // Compare display value against threshold
      if (displayValue > thresholdValue) {
        finalIconType = iconAbove;
        finalIconColor = colorAbove;
      } else if (displayValue < thresholdValue) {
        finalIconType = iconBelow;
        finalIconColor = colorBelow;
      } else {
        // Equal to threshold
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
      iconContainer.style.transform = `translate(-50%, ${finalIconY - scaledIconSize / 2}px)`;
      iconContainer.style.display = 'flex';
      iconContainer.style.justifyContent = 'center';
      iconContainer.style.alignItems = 'center';
      iconContainer.appendChild(iconElement);
      container.appendChild(iconContainer);
    }
  }
}

/**
 * Initialize the visualization
 */
function init() {
  // Create viz container if it doesn't exist
  if (!document.getElementById('viz')) {
    const vizDiv = document.createElement('div');
    vizDiv.id = 'viz';
    vizDiv.style.width = '100%';
    vizDiv.style.height = '100%';
    document.body.appendChild(vizDiv);

    // Reset body styles
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'hidden';
  }

  // Subscribe to data changes
  dscc.subscribeToData(drawViz, {
    transform: dscc.objectTransform
  });
}

// Start the visualization
init();
