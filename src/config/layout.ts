export type GradientOrientation =
  | 'TOP_BOTTOM'
  | 'TR_BL'
  | 'RIGHT_LEFT'
  | 'BR_TL'
  | 'BOTTOM_TOP'
  | 'BL_TR'
  | 'LEFT_RIGHT'
  | 'TL_BR';

export type LayoutId = 'row' | 'stacked' | 'minimalDate' | 'weatherFocus' | 'compact';

export interface LayoutOption {
  id: LayoutId;
  name: string; // Persian display name
}

export const LAYOUTS: LayoutOption[] = [
  { id: 'row', name: 'کنار هم' },
  { id: 'stacked', name: 'عمودی' },
  { id: 'minimalDate', name: 'فقط تاریخ' },
  { id: 'weatherFocus', name: 'آب‌وهوا' },
  { id: 'compact', name: 'فشرده' },
];

// Widget "kinds" map to the Android receivers registered in app.json.
export const WIDGET_WIDE = 'Parsi'; // 4x2
export const WIDGET_SQUARE = 'ParsiSquare'; // 2x2

const WIDE_LAYOUTS: LayoutId[] = ['row', 'stacked', 'minimalDate', 'weatherFocus'];
const SQUARE_LAYOUTS: LayoutId[] = ['compact', 'minimalDate', 'weatherFocus', 'stacked'];

/** Layouts that make sense for the given widget size. */
export function layoutsFor(widgetName: string): LayoutOption[] {
  const ids = widgetName === WIDGET_SQUARE ? SQUARE_LAYOUTS : WIDE_LAYOUTS;
  return ids
    .map((id) => LAYOUTS.find((l) => l.id === id))
    .filter((l): l is LayoutOption => Boolean(l));
}

export function defaultLayoutFor(widgetName: string): LayoutId {
  return widgetName === WIDGET_SQUARE ? 'compact' : 'row';
}

export const DEFAULT_LAYOUT_ID: LayoutId = 'row';
