// Respects prefers-reduced-motion: returns 0 if reduced motion is preferred, 750ms otherwise.
export const CHART_ANIMATION_DURATION =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 750;

export const CHART_GRID_COLOR = "rgba(0,0,0,0.05)";
export const CHART_GRID_DASH: [number, number] = [4, 4];

// Trend line chart — total line
export const LINE_TENSION = 0.35;
export const TOTAL_POINT_RADIUS = 3;
export const TOTAL_POINT_HOVER_RADIUS = 6;
export const TOTAL_BORDER_WIDTH = 2.5;

// Trend line chart — per-scope lines
export const SCOPE_POINT_RADIUS = 2;
export const SCOPE_POINT_HOVER_RADIUS = 5;
export const SCOPE_BORDER_WIDTH = 2;

export const QUARTER_BAND_OPACITY = 0.05;

// Donut chart
export const DONUT_CUTOUT = "68%";
export const DONUT_HOVER_OFFSET = 8;
export const DONUT_ACTIVE_OFFSET = 12;
export const DONUT_ACTIVE_BORDER_WIDTH = 5;
export const DONUT_INACTIVE_BORDER_WIDTH = 3;
export const DONUT_INACTIVE_ALPHA = 0.25;
export const CENTER_TEXT_VALUE_SIZE = 22;
export const CENTER_TEXT_LABEL_SIZE = 12;
export const CENTER_TEXT_VALUE_Y_OFFSET = -10;
export const CENTER_TEXT_LABEL_Y_OFFSET = 14;

// Bar chart
export const BAR_THICKNESS = 22;
export const BAR_BORDER_RADIUS = 4;
export const BAR_MIN_HEIGHT = 260;
export const BAR_ROW_HEIGHT = 44;
export const BAR_CONTAINER_PADDING = 40;
