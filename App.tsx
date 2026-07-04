import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { WidgetPreview } from 'react-native-android-widget';

import { getTheme } from './src/config/themes';
import { DEFAULT_CONFIG } from './src/config/types';
import { getJalaliDate } from './src/lib/jalali';
import { fetchWeather, type Weather } from './src/lib/weather';
import { ParsiWidget, type WidgetRenderData } from './src/widgets/ParsiWidget';

export default function App() {
  const jalali = getJalaliDate();
  const [weather, setWeather] = useState<Weather>({
    temperature: '—',
    condition: '…',
    city: 'تهران',
    code: -1,
  });

  const [fontsLoaded] = useFonts({
    'Vazirmatn-Regular': require('./assets/fonts/Vazirmatn-Regular.ttf'),
    'Vazirmatn-Medium': require('./assets/fonts/Vazirmatn-Medium.ttf'),
    'Vazirmatn-Bold': require('./assets/fonts/Vazirmatn-Bold.ttf'),
  });

  useEffect(() => {
    fetchWeather().then(setWeather).catch(() => {});
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator color="#38BDF8" />
      </View>
    );
  }

  const data: WidgetRenderData = {
    weekday: jalali.weekday,
    day: jalali.day,
    month: jalali.month,
    year: jalali.year,
    temperature: weather.temperature,
    condition: weather.condition,
    city: weather.city,
    code: weather.code,
  };

  return (
    <LinearGradient colors={['#0A1120', '#0E1A33', '#0A1120']} style={styles.container}>
      <Text style={styles.title}>ویجت پارسی</Text>
      <Text style={styles.subtitle}>پیش‌نمایش ویجت</Text>

      <View style={styles.previewCard}>
        <WidgetPreview
          renderWidget={() => (
            <ParsiWidget data={data} theme={getTheme(DEFAULT_CONFIG.themeId)} config={DEFAULT_CONFIG} />
          )}
          width={330}
          height={150}
        />
      </View>

      <Text style={styles.hint}>
        برای افزودن ویجت، صفحه اصلی را لمس و نگه دارید ← Widgets ← Parsi{'\n'}
        هنگام افزودن، صفحه شخصی‌سازی برای انتخاب تم، چیدمان و شهر باز می‌شود.
      </Text>
      <StatusBar style="light" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  center: {
    backgroundColor: '#0A1120',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontFamily: 'Vazirmatn-Bold',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    fontFamily: 'Vazirmatn-Regular',
    marginBottom: 12,
  },
  previewCard: {
    borderRadius: 28,
    padding: 6,
  },
  hint: {
    color: '#64748B',
    fontSize: 13,
    fontFamily: 'Vazirmatn-Regular',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 24,
  },
});
