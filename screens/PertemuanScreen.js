import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import { daftarPertemuan, warnaMatkul } from '../data/scheduleData';
import { COLORS } from '../theme';

export default function PertemuanScreen() {
  // Ganti ke [] untuk melihat tampilan ListEmptyComponent
  const [data] = useState(daftarPertemuan);

  const renderItem = ({ item }) => {
    const warna = warnaMatkul[item.matkul] || COLORS.primary;
    return (
      <View style={styles.item}>
        <View style={[styles.badge, { backgroundColor: warna }]}>
          <Text style={styles.badgeText}>{item.pertemuanKe}</Text>
        </View>

        <View style={styles.itemBody}>
          <View style={styles.titleRow}>
            <Text style={styles.itemMatkul}>
              {item.matkul} — Pertemuan {item.pertemuanKe}
            </Text>
            <View
              style={[
                styles.jenisChip,
                { backgroundColor: item.jenis === 'Praktikum' ? '#FDECEA' : '#EAF3FF' },
              ]}
            >
              <Text
                style={[
                  styles.jenisChipText,
                  { color: item.jenis === 'Praktikum' ? '#C0392B' : '#1D6FCC' },
                ]}
              >
                {item.jenis}
              </Text>
            </View>
          </View>
          <Text style={styles.itemTopik}>{item.topik}</Text>

          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={13} color={COLORS.subtext} />
            <Text style={styles.dateText}>{item.tanggal}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Daftar Pertemuan" subtitle="Semester Ganjil 2025/2026" />

      {/* ================= FlatList dengan 4 props wajib ================= */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>Semua Pertemuan</Text>
            <Text style={styles.listHeaderSubtitle}>
              Total {data.length} pertemuan tercatat
            </Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyWrap}>
            <Ionicons name="file-tray-outline" size={40} color={COLORS.subtext} />
            <Text style={styles.emptyText}>Belum ada data pertemuan</Text>
          </View>
        )}
      />
      {/* ==================================================================== */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  listContent: { padding: 18, paddingBottom: 40, flexGrow: 1 },
  listHeader: { marginBottom: 14 },
  listHeaderTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  listHeaderSubtitle: { fontSize: 12, color: COLORS.subtext, marginTop: 2 },
  separator: { height: 10 },
  item: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: { color: COLORS.white, fontWeight: '700', fontSize: 14 },
  itemBody: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemMatkul: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text, marginRight: 6 },
  jenisChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  jenisChipText: { fontSize: 10, fontWeight: '700' },
  itemTopik: { fontSize: 13, color: COLORS.subtext, marginTop: 2 },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  dateText: { fontSize: 12, color: COLORS.subtext, marginLeft: 5 },
  emptyWrap: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  emptyText: { marginTop: 10, color: COLORS.subtext, fontSize: 14 },
});
