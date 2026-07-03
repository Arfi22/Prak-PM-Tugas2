import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import { mataKuliah } from '../data/scheduleData';
import { COLORS } from '../theme';

export default function RingkasanScreen() {
  const totalSks = mataKuliah.reduce((sum, mk) => sum + mk.sks, 0);

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Ringkasan Matkul"
        subtitle={`${mataKuliah.length} mata kuliah · ${totalSks} SKS semester ini`}
      />

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {/* ================= .map() digunakan di sini ================= */}
        {mataKuliah.map((mk) => (
          <View key={mk.id} style={styles.card}>
            <View style={[styles.colorBar, { backgroundColor: mk.warna }]} />

            <View style={styles.cardBody}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.matkulNama}>{mk.nama}</Text>
                <View style={[styles.sksChip, { backgroundColor: mk.warna + '22' }]}>
                  <Text style={[styles.sksChipText, { color: mk.warna }]}>{mk.sks} SKS</Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="pricetag-outline" size={14} color={COLORS.subtext} />
                <Text style={styles.infoText}>{mk.kode}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="person-outline" size={14} color={COLORS.subtext} />
                <Text style={styles.infoText}>{mk.dosen}</Text>
              </View>
            </View>
          </View>
        ))}
        {/* =============================================================== */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  listContent: { padding: 18, paddingBottom: 40 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.subtext,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  colorBar: { width: 6 },
  cardBody: { flex: 1, padding: 14 },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  matkulNama: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginRight: 8,
  },
  sksChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  sksChipText: { fontSize: 12, fontWeight: '700' },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  infoText: { fontSize: 13, color: COLORS.subtext, marginLeft: 6 },
});
