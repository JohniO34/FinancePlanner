import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../contexts/SettingsContext';

const educationData = {
  EN: [
    { id: '1', title: 'Interest Rate', category: 'basics', difficulty: 'beginner', description: 'The percentage charged by a lender for borrowing money, or paid to a depositor for saving money.' },
    { id: '2', title: 'Principal', category: 'basics', difficulty: 'beginner', description: 'The original amount of money borrowed or invested, before interest.' },
    { id: '3', title: 'Compound Interest', category: 'basics', difficulty: 'medium', description: 'Interest calculated on both the initial principal and accumulated interest from previous periods.' },
    { id: '4', title: 'Credit Score', category: 'banking', difficulty: 'beginner', description: 'A numerical rating representing your creditworthiness based on your credit history.' },
    { id: '5', title: 'Mortgage', category: 'banking', difficulty: 'beginner', description: 'A loan used to purchase real estate, where the property serves as collateral.' },
    { id: '6', title: 'APR', category: 'banking', difficulty: 'medium', description: 'Annual Percentage Rate - the yearly cost of borrowing including fees and interest.' },
    { id: '7', title: 'Stocks', category: 'investing', difficulty: 'beginner', description: 'Shares of ownership in a company that can be bought and sold on stock exchanges.' },
    { id: '8', title: 'Bonds', category: 'investing', difficulty: 'beginner', description: 'Debt securities where you lend money to an entity in exchange for periodic interest payments.' },
    { id: '9', title: 'Diversification', category: 'investing', difficulty: 'medium', description: 'Spreading investments across different assets to reduce risk.' },
    { id: '10', title: 'Income Tax', category: 'taxes', difficulty: 'beginner', description: 'A tax levied on personal or business income by the government.' },
    { id: '11', title: 'VAT', category: 'taxes', difficulty: 'beginner', description: 'Value Added Tax - a consumption tax added to products at each stage of production.' },
    { id: '12', title: 'Tax Deduction', category: 'taxes', difficulty: 'medium', description: 'An expense that can be subtracted from taxable income to reduce the amount of tax owed.' },
  ],
  MK: [
    { id: '1', title: 'Каматна Стапка', category: 'basics', difficulty: 'beginner', description: 'Процентот што го наплаќа заемодавачот за позајмување пари, или се плаќа на депонентот за штедење.' },
    { id: '2', title: 'Главнина', category: 'basics', difficulty: 'beginner', description: 'Оригиналниот износ на позајмени или инвестирани пари, пред камата.' },
    { id: '3', title: 'Сложена Камата', category: 'basics', difficulty: 'medium', description: 'Камата пресметана и на почетната главнина и на акумулираната камата од претходните периоди.' },
    { id: '4', title: 'Кредитен Рејтинг', category: 'banking', difficulty: 'beginner', description: 'Нумеричка оценка која ја претставува вашата кредитна способност врз основа на кредитната историја.' },
    { id: '5', title: 'Хипотека', category: 'banking', difficulty: 'beginner', description: 'Заем за купување недвижност, каде имотот служи како обезбедување.' },
    { id: '6', title: 'ГКС', category: 'banking', difficulty: 'medium', description: 'Годишна Каматна Стапка - годишниот трошок за позајмување вклучувајќи провизии и камата.' },
    { id: '7', title: 'Акции', category: 'investing', difficulty: 'beginner', description: 'Удели на сопственост во компанија кои може да се купуваат и продаваат на берзи.' },
    { id: '8', title: 'Обврзници', category: 'investing', difficulty: 'beginner', description: 'Должнички хартии од вредност каде позајмувате пари на ентитет во замена за периодични исплати на камата.' },
    { id: '9', title: 'Диверзификација', category: 'investing', difficulty: 'medium', description: 'Распределување на инвестиции низ различни средства за намалување на ризикот.' },
    { id: '10', title: 'Данок на Доход', category: 'taxes', difficulty: 'beginner', description: 'Данок наметнат на личниот или деловниот приход од страна на владата.' },
    { id: '11', title: 'ДДВ', category: 'taxes', difficulty: 'beginner', description: 'Данок на Додадена Вредност - данок на потрошувачка додаден на производи во секоја фаза од производството.' },
    { id: '12', title: 'Даночен Одбиток', category: 'taxes', difficulty: 'medium', description: 'Трошок што може да се одземе од оданочливиот приход за да се намали износот на должен данок.' },
  ],
};

const categories = ['all', 'basics', 'banking', 'investing', 'taxes'];

export default function EducationScreen() {
  const { colors, t, language } = useSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const data = educationData[language] || educationData.EN;

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [data, searchQuery, selectedCategory]);

  const getCategoryLabel = (cat: string) => {
    const key = `education.${cat}`;
    return t(key);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.headerTitle}>{t('education.title')}</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={t('education.search')}
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={[
              styles.filterPill,
              { backgroundColor: selectedCategory === cat ? colors.primary : colors.card }
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[
              styles.filterText,
              { color: selectedCategory === cat ? '#fff' : colors.text }
            ]}>
              {getCategoryLabel(cat)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {filteredData.map(item => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: colors.card }]}
            onPress={() => setExpandedId(expandedId === item.id ? null : item.id)}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
              <View style={styles.cardMeta}>
                <View style={[
                  styles.badge,
                  { backgroundColor: item.difficulty === 'beginner' ? '#22c55e20' : '#f59e0b20' }
                ]}>
                  <Text style={[
                    styles.badgeText,
                    { color: item.difficulty === 'beginner' ? '#22c55e' : '#f59e0b' }
                  ]}>
                    {item.difficulty === 'beginner' ? '●' : '●●'}
                  </Text>
                </View>
                <Ionicons
                  name={expandedId === item.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.textMuted}
                />
              </View>
            </View>
            {expandedId === item.id && (
              <Text style={[styles.cardDescription, { color: colors.textMuted }]}>
                {item.description}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 24,
    paddingTop: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  filterContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
    maxHeight: 40,
  },
  filterPill: {
    paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 12,
  marginRight: 8,
  minHeight: 32,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'flex-start',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
  },
  cardDescription: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
  },
});
