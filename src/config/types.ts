import { DEFAULT_CITY_ID } from './cities';
import { DEFAULT_LAYOUT_ID, defaultLayoutFor, type LayoutId } from './layout';
import { DEFAULT_THEME_ID } from './themes';

/** Per-widget user configuration, persisted keyed by widgetId. */
export interface WidgetConfig {
  themeId: string;
  layoutId: LayoutId;
  cityId: string;
  showYear: boolean;
  showCity: boolean;
  /** When true the weekday/highlight color follows the weather; otherwise the theme accent. */
  weatherAccent: boolean;
}

export const DEFAULT_CONFIG: WidgetConfig = {
  themeId: DEFAULT_THEME_ID,
  layoutId: DEFAULT_LAYOUT_ID,
  cityId: DEFAULT_CITY_ID,
  showYear: true,
  showCity: true,
  weatherAccent: true,
};

/** Defaults tuned for a specific widget kind (e.g. the 2x2 square gets a compact layout). */
export function defaultConfigFor(widgetName: string): WidgetConfig {
  return { ...DEFAULT_CONFIG, layoutId: defaultLayoutFor(widgetName) };
}

/** Merge a partial (possibly older) stored config with current defaults. */
export function normalizeConfig(partial: Partial<WidgetConfig> | null | undefined): WidgetConfig {
  return { ...DEFAULT_CONFIG, ...(partial ?? {}) };
}
