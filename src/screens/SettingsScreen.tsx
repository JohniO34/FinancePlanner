import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet, SafeAreaView } from 'react-native';
import { useSettings } from '../contexts/SettingsContext';

export function SettingsScreen() {
  const { language, setLanguage, currency, setCurrency, isDarkMode, setIsDarkMode, t, colors } = useSettings();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.headerTitle}>{t('settings')}</Text>
      </View>

      <View style={styles.content}>
        {/* Language */}
        <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>{t('language')}</Text>
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[styles.button, language === 'MK' && { backgroundColor: colors.primary }]}
              onPress={() => setLanguage('MK')}
            >
              <Text style={[styles.buttonText, language === 'MK' && styles.activeText]}>MK</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, language === 'EN' && { backgroundColor: colors.primary }]}
              onPress={() => setLanguage('EN')}
            >
              <Text style={[styles.buttonText, language === 'EN' && styles.activeText]}>EN</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Currency */}
        <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>{t('currency')}</Text>
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[styles.button, currency === 'MKD' && { backgroundColor: colors.primary }]}
              onPress={() => setCurrency('MKD')}
            >
              <Text style={[styles.buttonText, currency === 'MKD' && styles.activeText]}>MKD</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, currency === 'EUR' && { backgroundColor: colors.primary }]}
              onPress={() => setCurrency('EUR')}
            >
              <Text style={[styles.buttonText, currency === 'EUR' && styles.activeText]}>EUR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dark Mode */}
        <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text }]}>{t('darkMode')}</Text>
          <Switch
            value={isDarkMode}
            onValueChange={setIsDarkMode}
            trackColor={{ false: '#CBD5E1', true: colors.primary }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 20, paddingTop: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  content: { padding: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  label: { fontSize: 16, fontWeight: '500' },
  buttonGroup: { flexDirection: 'row', gap: 8 },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  buttonText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  activeText: { color: '#FFFFFF' },
});
