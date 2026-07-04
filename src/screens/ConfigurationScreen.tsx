import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import type { WidgetConfigurationScreenProps } from 'react-native-android-widget';
import { WidgetPreview } from 'react-native-android-widget';

// A faux "wallpaper" shown behind the preview and glass swatches so the
// translucency of the glass themes is actually visible while configuring.
const WALLPAPER = ['#7C3AED', '#DB2777', '#0EA5E9'] as const;

import { CITIES, getCity } from '../config/cities';
import { layoutsFor, type LayoutId, WIDGET_SQUARE } from '../config/layout';
import { loadConfig, saveConfig } from '../config/storage';
import { getTheme, THEMES } from '../config/themes';
import { defaultConfigFor, type WidgetConfig } from '../config/types';
import { getJalaliDate } from '../lib/jalali';
import { fetchWeather, type Weather } from '../lib/weather';
import { ParsiWidget, type WidgetRenderData } from '../widgets/ParsiWidget';

const FONT_BOLD = 'Vazirmatn-Bold';
const FONT_MEDIUM = 'Vazirmatn-Medium';
const FONT_REGULAR = 'Vazirmatn-Regular';

export function ConfigurationScreen({
  widgetInfo,
  renderWidget,
  setResult,
}: WidgetConfigurationScreenProps) {
  const widgetId = widgetInfo.widgetId;
  const widgetName = widgetInfo.widgetName;
  const isSquare = widgetName === WIDGET_SQUARE;
  const layoutOptions = layoutsFor(widgetName);
  const [config, setConfig] = useState<WidgetConfig>(() => defaultConfigFor(widgetName));
  const [weather, setWeather] = useState<Weather>({
    temperature: '—',
    condition: '…',
    city: 'تهران',
    code: -1,
  });

  // Load any previously saved config for this widget.
  useEffect(() => {
    loadConfig(widgetId, widgetName).then(setConfig);
  }, [widgetId, widgetName]);

  // Refetch weather whenever the chosen city changes.
  useEffect(() => {
    const city = getCity(config.cityId);
    setWeather((w) => ({ ...w, city: city.name }));
    fetchWeather(city).then(setWeather).catch(() => {});
  }, [config.cityId]);

  const previewData: WidgetRenderData = useMemo(() => {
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
  }, [weather]);

  const theme = getTheme(config.themeId);
  const set = <K extends keyof WidgetConfig>(key: K, value: WidgetConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }));

  const onSave = async () => {
    await saveConfig(widgetId, config);
    renderWidget(<ParsiWidget data={previewData} theme={theme} config={config} />);
    setResult('ok');
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>شخصی‌سازی ویجت</Text>

        {/* Live preview over a faux wallpaper (shows glass translucency) */}
        <View style={styles.previewWrap}>
          <LinearGradient
            colors={WALLPAPER}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.previewBackdrop}
          >
            <WidgetPreview
              renderWidget={() => <ParsiWidget data={previewData} theme={theme} config={config} />}
              width={isSquare ? 160 : 330}
              height={isSquare ? 160 : config.layoutId === 'minimalDate' ? 140 : 150}
            />
          </LinearGradient>
        </View>

        {/* Theme */}
        <Section title="تم رنگی">
          <View style={styles.rowWrap}>
            {THEMES.map((t) => {
              const selected = t.id === config.themeId;
              return (
                <Pressable key={t.id} onPress={() => set('themeId', t.id)} style={styles.swatchItem}>
                  <View style={[styles.swatch, { borderColor: selected ? '#38BDF8' : '#FFFFFF1A', borderWidth: selected ? 2.5 : 1 }]}>
                    {t.glass ? (
                      <LinearGradient colors={WALLPAPER} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.swatchFill} />
                    ) : null}
                    <View style={styles.swatchFill}>
                      <View style={[styles.swatchHalf, { backgroundColor: t.swatch[0] }]} />
                      <View style={[styles.swatchHalf, { backgroundColor: t.swatch[1] }]} />
                    </View>
                  </View>
                  <Text style={[styles.swatchLabel, selected && styles.labelActive]}>{t.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </Section>

        {/* Layout */}
        <Section title="چیدمان">
          <View style={styles.rowWrap}>
            {layoutOptions.map((l) => (
              <Chip
                key={l.id}
                label={l.name}
                active={l.id === config.layoutId}
                onPress={() => set('layoutId', l.id as LayoutId)}
              />
            ))}
          </View>
        </Section>

        {/* City */}
        <Section title="شهر آب‌وهوا">
          <View style={styles.rowWrap}>
            {CITIES.map((c) => (
              <Chip
                key={c.id}
                label={c.name}
                active={c.id === config.cityId}
                onPress={() => set('cityId', c.id)}
              />
            ))}
          </View>
        </Section>

        {/* Toggles */}
        <Section title="تنظیمات">
          <ToggleRow label="نمایش سال" value={config.showYear} onValueChange={(v) => set('showYear', v)} />
          <ToggleRow label="نمایش شهر" value={config.showCity} onValueChange={(v) => set('showCity', v)} />
          <ToggleRow
            label="رنگ تاکید بر اساس آب‌وهوا"
            value={config.weatherAccent}
            onValueChange={(v) => set('weatherAccent', v)}
          />
        </Section>
      </ScrollView>

      {/* Footer actions */}
      <View style={styles.footer}>
        <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => setResult('cancel')}>
          <Text style={styles.btnGhostText}>انصراف</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.btnPrimary]} onPress={onSave}>
          <Text style={styles.btnPrimaryText}>ذخیره</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------- primitives */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function ToggleRow({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#334155', true: '#0EA5E9' }}
        thumbColor="#F8FAFC"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0A1120' },
  scroll: { padding: 20, paddingBottom: 24 },
  title: { color: '#FFFFFF', fontSize: 22, fontFamily: FONT_BOLD, textAlign: 'center', marginBottom: 16 },
  previewWrap: { alignItems: 'center', marginBottom: 8 },
  previewBackdrop: { borderRadius: 24, padding: 14, alignItems: 'center', justifyContent: 'center' },
  section: { marginTop: 22 },
  sectionTitle: { color: '#94A3B8', fontSize: 14, fontFamily: FONT_MEDIUM, marginBottom: 12, textAlign: 'right' },
  rowWrap: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 10 },
  swatchItem: { alignItems: 'center', width: 64 },
  swatch: { width: 56, height: 56, borderRadius: 16, overflow: 'hidden' },
  swatchFill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row' },
  swatchHalf: { flex: 1, height: '100%' },
  swatchLabel: { color: '#94A3B8', fontSize: 12, fontFamily: FONT_REGULAR, marginTop: 6 },
  labelActive: { color: '#FFFFFF', fontFamily: FONT_MEDIUM },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: '#16233F',
    borderWidth: 1,
    borderColor: '#FFFFFF12',
  },
  chipActive: { backgroundColor: '#0EA5E9', borderColor: '#0EA5E9' },
  chipText: { color: '#CBD5E1', fontSize: 14, fontFamily: FONT_REGULAR },
  chipTextActive: { color: '#04202E', fontFamily: FONT_MEDIUM },
  toggleRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  toggleLabel: { color: '#E2E8F0', fontSize: 15, fontFamily: FONT_REGULAR },
  footer: {
    flexDirection: 'row-reverse',
    gap: 12,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF12',
    backgroundColor: '#0A1120',
  },
  btn: { flex: 1, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  btnPrimary: { backgroundColor: '#0EA5E9' },
  btnPrimaryText: { color: '#04202E', fontSize: 16, fontFamily: FONT_BOLD },
  btnGhost: { backgroundColor: '#16233F' },
  btnGhostText: { color: '#CBD5E1', fontSize: 16, fontFamily: FONT_MEDIUM },
});
