import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import RingkasanScreen from './screens/RingkasanScreen';
import PertemuanScreen from './screens/PertemuanScreen';
import JadwalScreen from './screens/JadwalScreen';
import { COLORS } from './theme';

const TABS = [
  { key: 'ringkasan', label: 'Ringkasan', icon: 'book-outline', iconFocused: 'book' },
  { key: 'pertemuan', label: 'Pertemuan', icon: 'list-outline', iconFocused: 'list' },
  { key: 'jadwal', label: 'Jadwal', icon: 'calendar-outline', iconFocused: 'calendar' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');

  const renderScreen = () => {
    switch (activeTab) {
      case 'pertemuan':
        return <PertemuanScreen />;
      case 'jadwal':
        return <JadwalScreen />;
      case 'ringkasan':
      default:
        return <RingkasanScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screenArea}>{renderScreen()}</View>

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const focused = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => setActiveTab(tab.key)}
            >
              <Ionicons
                name={focused ? tab.iconFocused : tab.icon}
                size={22}
                color={focused ? COLORS.primary : COLORS.subtext}
              />
              <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.primary },
  screenArea: { flex: 1, backgroundColor: COLORS.background },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 8 : 10,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11, color: COLORS.subtext, marginTop: 3 },
  tabLabelActive: { color: COLORS.primary, fontWeight: '700' },
});
