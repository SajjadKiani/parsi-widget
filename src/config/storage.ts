import AsyncStorage from '@react-native-async-storage/async-storage';

import { defaultConfigFor, normalizeConfig, type WidgetConfig } from './types';

const keyFor = (widgetId: number) => `parsi:widget-config:${widgetId}`;

/**
 * Load a widget's saved config. When nothing is stored yet, fall back to the
 * default tuned for this widget kind (`widgetName`), so a fresh 2x2 gets the
 * compact layout while a 4x2 gets the row layout.
 */
export async function loadConfig(widgetId: number, widgetName = ''): Promise<WidgetConfig> {
  try {
    const raw = await AsyncStorage.getItem(keyFor(widgetId));
    if (!raw) return defaultConfigFor(widgetName);
    return normalizeConfig(JSON.parse(raw));
  } catch {
    return defaultConfigFor(widgetName);
  }
}

export async function saveConfig(widgetId: number, config: WidgetConfig): Promise<void> {
  try {
    await AsyncStorage.setItem(keyFor(widgetId), JSON.stringify(config));
  } catch {
    // best-effort; widget still renders with in-memory config
  }
}

export async function removeConfig(widgetId: number): Promise<void> {
  try {
    await AsyncStorage.removeItem(keyFor(widgetId));
  } catch {
    // ignore
  }
}
