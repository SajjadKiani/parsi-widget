import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';

import { getCity } from '../config/cities';
import { WIDGET_SQUARE, WIDGET_WIDE } from '../config/layout';
import { loadConfig, removeConfig } from '../config/storage';
import { getTheme } from '../config/themes';
import type { WidgetConfig } from '../config/types';
import { getJalaliDate } from '../lib/jalali';
import { fetchWeather, type Weather } from '../lib/weather';
import { ParsiWidget, type WidgetRenderData } from './ParsiWidget';

function buildData(config: WidgetConfig, weather: Weather): WidgetRenderData {
  const j = getJalaliDate();
  return {
    weekday: j.weekday,
    day: j.day,
    month: j.month,
    year: j.year,
    temperature: weather.temperature,
    condition: weather.condition,
    city: weather.city,
    code: weather.code,
  };
}

function render(props: WidgetTaskHandlerProps, config: WidgetConfig, weather: Weather) {
  props.renderWidget(
    <ParsiWidget data={buildData(config, weather)} theme={getTheme(config.themeId)} config={config} />
  );
}

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const widgetName = props.widgetInfo.widgetName;
  if (widgetName !== WIDGET_WIDE && widgetName !== WIDGET_SQUARE) return;
  const widgetId = props.widgetInfo.widgetId;

  if (props.widgetAction === 'WIDGET_DELETED') {
    await removeConfig(widgetId);
    return;
  }

  const config = await loadConfig(widgetId, widgetName);
  const city = getCity(config.cityId);

  // Render immediately with a placeholder so the widget never looks empty.
  let weather: Weather = { temperature: '—', condition: '…', city: city.name, code: -1 };
  render(props, config, weather);

  try {
    weather = await fetchWeather(city);
    render(props, config, weather);
  } catch {
    // Keep the placeholder if the network is unavailable.
  }
}
