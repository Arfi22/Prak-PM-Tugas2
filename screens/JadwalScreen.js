import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import { jadwalMingguan, warnaMatkul } from '../data/scheduleData';
import { COLORS } from '../theme';

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Jadwal Mingguan" subtitle="Jadwal Kuliah Mingguan" />

      {/* ================= SectionList ================= */}
      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled
        renderSectionHeader={({ section: { title, data } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
            <Text style={styles.sectionHeaderCount}>{data.length} kelas</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const warna = warnaMatkul[item.matkul] || COLORS.primary;
          return (
            <View style={styles.item}>
              <View style={[styles.colorBar, { backgroundColor: warna }]} />
              <View style={styles.itemBody}>
                <View style={styles.titleRow}>
                  <Text style={styles.itemMatkul}>{item.matkul}</Text>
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
                      {item.jenis} · {item.sks} SKS
                    </Text>
                  </View>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="time-outline" size={13} color={COLORS.subtext} />
                  <Text style={styles.detailText}>{item.jam}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="location-outline" size={13} color={COLORS.subtext} />
                  <Text style={styles.detailText}>
                    {item.ruang} · {item.gedung}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Ionicons name="person-outline" size={13} color={COLORS.subtext} />
                  <Text style={styles.detailText}>{item.dosen}</Text>
                </View>
              </View>
            </View>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        SectionSeparatorComponent={() => <View style={{ height: 14 }} />}
      />
      {/* =================================================== */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  listContent: { padding: 18, paddingBottom: 40 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primaryDark,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  sectionHeaderText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionHeaderCount: { color: '#DCDCFF', fontSize: 12 },
  item: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  colorBar: { width: 6 },
  itemBody: { flex: 1, padding: 12 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  itemMatkul: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text, marginRight: 6 },
  jenisChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  jenisChipText: { fontSize: 10, fontWeight: '700' },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  detailText: { fontSize: 12, color: COLORS.subtext, marginLeft: 5, flexShrink: 1 },
});
