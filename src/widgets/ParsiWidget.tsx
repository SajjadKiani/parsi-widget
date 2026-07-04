import React from 'react';
import { FlexWidget, SvgWidget, TextWidget } from 'react-native-android-widget';

import type { WidgetConfig } from '../config/types';
import type { Theme } from '../config/themes';
import { getWeatherVisual } from '../lib/weatherIcon';

export interface WidgetRenderData {
  weekday: string;
  day: string;
  month: string;
  year: string;
  temperature: string;
  condition: string;
  city: string;
  code: number;
}

export interface ParsiWidgetProps {
  data: WidgetRenderData;
  theme: Theme;
  config: WidgetConfig;
}

const FONT_BOLD = 'Vazirmatn-Bold';
const FONT_MEDIUM = 'Vazirmatn-Medium';
const FONT_REGULAR = 'Vazirmatn-Regular';

/* ------------------------------------------------------------------ blocks */

function DateBlock({
  data,
  theme,
  config,
  accent,
  align,
}: {
  data: WidgetRenderData;
  theme: Theme;
  config: WidgetConfig;
  accent: `#${string}`;
  align: 'flex-start' | 'flex-end' | 'center';
}) {
  return (
    <FlexWidget style={{ flexDirection: 'column', alignItems: align, justifyContent: 'center' }}>
      <TextWidget
        text={data.weekday}
        style={{ fontSize: 15, color: accent, fontFamily: FONT_MEDIUM, letterSpacing: 0.5 }}
      />
      <TextWidget
        text={`${data.day} ${data.month}`}
        style={{ fontSize: 28, color: theme.textPrimary, fontFamily: FONT_BOLD, marginTop: 2 }}
      />
      {config.showYear ? (
        <TextWidget
          text={data.year}
          style={{ fontSize: 13, color: theme.textMuted, fontFamily: FONT_REGULAR, marginTop: 2 }}
        />
      ) : null}
    </FlexWidget>
  );
}

function WeatherBlock({
  data,
  theme,
  config,
  svg,
  iconSize = 46,
  tempSize = 30,
}: {
  data: WidgetRenderData;
  theme: Theme;
  config: WidgetConfig;
  svg: string;
  iconSize?: number;
  tempSize?: number;
}) {
  return (
    <FlexWidget style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <SvgWidget svg={svg} style={{ height: iconSize, width: iconSize }} />
      <TextWidget
        text={data.temperature}
        style={{ fontSize: tempSize, color: theme.textPrimary, fontFamily: FONT_BOLD, marginTop: 4 }}
      />
      <TextWidget
        text={data.condition}
        style={{ fontSize: 13, color: theme.textSecondary, fontFamily: FONT_REGULAR }}
      />
      {config.showCity ? (
        <TextWidget
          text={data.city}
          style={{ fontSize: 11, color: theme.textMuted, fontFamily: FONT_REGULAR }}
        />
      ) : null}
    </FlexWidget>
  );
}

function VDivider({ theme }: { theme: Theme }) {
  return (
    <FlexWidget style={{ width: 1, height: 72, backgroundColor: theme.divider, borderRadius: 1 }} />
  );
}

function HDivider({ theme }: { theme: Theme }) {
  return (
    <FlexWidget
      style={{ height: 1, width: 'match_parent', backgroundColor: theme.divider, marginTop: 12, marginBottom: 12 }}
    />
  );
}

/* ----------------------------------------------------------------- layouts */

function RowLayout(props: { data: WidgetRenderData; theme: Theme; config: WidgetConfig; svg: string; accent: `#${string}` }) {
  const { data, theme, config, svg, accent } = props;
  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <WeatherBlock data={data} theme={theme} config={config} svg={svg} />
      <VDivider theme={theme} />
      <DateBlock data={data} theme={theme} config={config} accent={accent} align="flex-end" />
    </FlexWidget>
  );
}

function StackedLayout(props: { data: WidgetRenderData; theme: Theme; config: WidgetConfig; svg: string; accent: `#${string}` }) {
  const { data, theme, config, svg, accent } = props;
  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', flexDirection: 'column', justifyContent: 'center' }}>
      {/* Date row */}
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 'match_parent' }}>
        <TextWidget text={data.weekday} style={{ fontSize: 15, color: accent, fontFamily: FONT_MEDIUM }} />
        <TextWidget
          text={config.showYear ? `${data.day} ${data.month} ${data.year}` : `${data.day} ${data.month}`}
          style={{ fontSize: 22, color: theme.textPrimary, fontFamily: FONT_BOLD }}
        />
      </FlexWidget>
      <HDivider theme={theme} />
      {/* Weather row */}
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 'match_parent' }}>
        <FlexWidget style={{ flexDirection: 'row', alignItems: 'center' }}>
          <SvgWidget svg={svg} style={{ height: 36, width: 36 }} />
          <TextWidget text={data.temperature} style={{ fontSize: 26, color: theme.textPrimary, fontFamily: FONT_BOLD, marginLeft: 8 }} />
        </FlexWidget>
        <FlexWidget style={{ flexDirection: 'column', alignItems: 'flex-end' }}>
          <TextWidget text={data.condition} style={{ fontSize: 14, color: theme.textSecondary, fontFamily: FONT_REGULAR }} />
          {config.showCity ? (
            <TextWidget text={data.city} style={{ fontSize: 12, color: theme.textMuted, fontFamily: FONT_REGULAR }} />
          ) : null}
        </FlexWidget>
      </FlexWidget>
    </FlexWidget>
  );
}

function MinimalDateLayout(props: { data: WidgetRenderData; theme: Theme; config: WidgetConfig; accent: `#${string}` }) {
  const { data, theme, config, accent } = props;
  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <TextWidget text={data.weekday} style={{ fontSize: 17, color: accent, fontFamily: FONT_MEDIUM, letterSpacing: 0.5 }} />
      <TextWidget text={`${data.day} ${data.month}`} style={{ fontSize: 40, color: theme.textPrimary, fontFamily: FONT_BOLD, marginTop: 2 }} />
      {config.showYear ? (
        <TextWidget text={data.year} style={{ fontSize: 15, color: theme.textMuted, fontFamily: FONT_REGULAR, marginTop: 2 }} />
      ) : null}
    </FlexWidget>
  );
}

function WeatherFocusLayout(props: { data: WidgetRenderData; theme: Theme; config: WidgetConfig; svg: string; accent: `#${string}` }) {
  const { data, theme, config, svg, accent } = props;
  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <SvgWidget svg={svg} style={{ height: 56, width: 56 }} />
        <TextWidget text={data.temperature} style={{ fontSize: 44, color: theme.textPrimary, fontFamily: FONT_BOLD, marginLeft: 8 }} />
      </FlexWidget>
      <TextWidget text={data.condition} style={{ fontSize: 15, color: theme.textSecondary, fontFamily: FONT_REGULAR, marginTop: 2 }} />
      <TextWidget
        text={config.showCity ? `${data.city} • ${data.weekday} ${data.day} ${data.month}` : `${data.weekday} ${data.day} ${data.month}`}
        style={{ fontSize: 12, color: accent, fontFamily: FONT_REGULAR, marginTop: 6 }}
      />
    </FlexWidget>
  );
}

function CompactLayout(props: { data: WidgetRenderData; theme: Theme; config: WidgetConfig; svg: string; accent: `#${string}` }) {
  const { data, theme, config, svg, accent } = props;
  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <SvgWidget svg={svg} style={{ height: 34, width: 34 }} />
        <TextWidget text={data.temperature} style={{ fontSize: 24, color: theme.textPrimary, fontFamily: FONT_BOLD, marginLeft: 6 }} />
      </FlexWidget>
      <FlexWidget style={{ width: 44, height: 1, backgroundColor: theme.divider, marginTop: 10, marginBottom: 10 }} />
      <TextWidget text={`${data.day} ${data.month}`} style={{ fontSize: 22, color: theme.textPrimary, fontFamily: FONT_BOLD }} />
      <TextWidget text={data.weekday} style={{ fontSize: 13, color: accent, fontFamily: FONT_MEDIUM, marginTop: 2 }} />
      {config.showYear ? (
        <TextWidget text={data.year} style={{ fontSize: 11, color: theme.textMuted, fontFamily: FONT_REGULAR, marginTop: 1 }} />
      ) : null}
      {config.showCity ? (
        <TextWidget text={data.city} style={{ fontSize: 11, color: theme.textMuted, fontFamily: FONT_REGULAR, marginTop: 1 }} />
      ) : null}
    </FlexWidget>
  );
}

/* ---------------------------------------------------------------- dispatch */

export function ParsiWidget({ data, theme, config }: ParsiWidgetProps) {
  const visual = getWeatherVisual(data.code);
  const accent: `#${string}` = config.weatherAccent ? visual.accent : theme.accent;

  let content: React.JSX.Element;
  switch (config.layoutId) {
    case 'stacked':
      content = <StackedLayout data={data} theme={theme} config={config} svg={visual.svg} accent={accent} />;
      break;
    case 'minimalDate':
      content = <MinimalDateLayout data={data} theme={theme} config={config} accent={accent} />;
      break;
    case 'weatherFocus':
      content = <WeatherFocusLayout data={data} theme={theme} config={config} svg={visual.svg} accent={accent} />;
      break;
    case 'compact':
      content = <CompactLayout data={data} theme={theme} config={config} svg={visual.svg} accent={accent} />;
      break;
    case 'row':
    default:
      content = <RowLayout data={data} theme={theme} config={config} svg={visual.svg} accent={accent} />;
      break;
  }

  return (
    <FlexWidget
      clickAction="REFRESH"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        borderRadius: 28,
        padding: 18,
        backgroundGradient: {
          from: theme.gradientFrom,
          to: theme.gradientTo,
          orientation: theme.orientation,
        },
        ...(theme.borderWidth
          ? { borderWidth: theme.borderWidth, borderColor: theme.borderColor }
          : {}),
      }}
    >
      {content}
    </FlexWidget>
  );
}
