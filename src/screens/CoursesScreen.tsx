// src/screens/CoursesScreen.tsx
import React, { useState, useMemo } from 'react';
import {
  View, StyleSheet, FlatList, Alert, TouchableOpacity,
} from 'react-native';
import { Text, Searchbar, FAB, Chip, ActivityIndicator, Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList, Course } from '../types';
import CourseCard from '../components/CourseCard';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const CREDIT_FILTERS = ['Semua', '1', '2', '3', '4'];

export default function CoursesScreen() {
  const navigation = useNavigation<NavProp>();
  const { state, deleteCourse } = useApp();
  const { courses, isLoading, settings } = state;

  const [search, setSearch] = useState('');
  const [creditFilter, setCreditFilter] = useState('Semua');
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  const dark = settings.darkMode;
  const bg = dark ? '#121212' : '#F0F4FF';
  const textColor = dark ? '#FFFFFF' : '#212121';
  const subColor = dark ? '#AAAAAA' : '#555555';

  // ── Client-side search + filter (works offline) ────────────────────────
  const filtered = useMemo(() => {
    let list = courses;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.lecturer.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.notes.toLowerCase().includes(q)
      );
    }
    if (creditFilter !== 'Semua') {
      list = list.filter((c) => c.credits === parseInt(creditFilter, 10));
    }
    return list;
  }, [courses, search, creditFilter]);

  const handleDelete = (course: Course) => {
    Alert.alert(
      'Hapus Mata Kuliah',
      `Yakin ingin menghapus "${course.name}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteCourse(course.id);
              setSnackMsg('Mata kuliah berhasil dihapus');
              setSnackVisible(true);
            } catch {
              Alert.alert('Error', 'Gagal menghapus mata kuliah');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#1565C0' }]}>
        <Text style={styles.headerTitle}>Mata Kuliah</Text>
        <Text style={styles.headerSub}>{courses.length} mata kuliah tersimpan</Text>
        <Searchbar
          placeholder="Cari nama, dosen, kode..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchbar}
          inputStyle={{ fontSize: 14 }}
          iconColor="#1565C0"
        />
      </View>

      {/* Credit Filter Chips */}
      <View style={styles.filterRow}>
        {CREDIT_FILTERS.map((f) => (
          <Chip
            key={f}
            selected={creditFilter === f}
            onPress={() => setCreditFilter(f)}
            style={[
              styles.filterChip,
              creditFilter === f && { backgroundColor: '#1565C0' },
            ]}
            textStyle={creditFilter === f ? styles.filterChipSelectedText : { color: textColor }}
          >
            {f === 'Semua' ? 'Semua' : `${f} SKS`}
          </Chip>
        ))}
      </View>

      {/* Loading */}
      {isLoading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1565C0" />
        </View>
      )}

      {/* Empty state */}
      {!isLoading && filtered.length === 0 && (
        <View style={styles.empty}>
          <Text style={{ fontSize: 48 }}>📂</Text>
          <Text style={[styles.emptyTitle, { color: textColor }]}>
            {search || creditFilter !== 'Semua' ? 'Tidak ditemukan' : 'Belum ada mata kuliah'}
          </Text>
          <Text style={[styles.emptySubtitle, { color: subColor }]}>
            {search || creditFilter !== 'Semua'
              ? 'Coba ubah kata kunci atau filter'
              : 'Tekan tombol + untuk menambahkan'}
          </Text>
        </View>
      )}

      {/* List */}
      {!isLoading && filtered.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <CourseCard
              course={item}
              darkMode={dark}
              onPress={() => navigation.navigate('CourseDetail', { courseId: item.id })}
              onEdit={() => navigation.navigate('EditCourse', { courseId: item.id })}
              onDelete={() => handleDelete(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        color="#FFFFFF"
        onPress={() => navigation.navigate('AddCourse')}
      />

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2500}
        action={{ label: 'OK', onPress: () => setSnackVisible(false) }}
      >
        {snackMsg}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 12, marginTop: 2 },
  searchbar: { borderRadius: 14, elevation: 0 },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    flexWrap: 'wrap',
  },
  filterChip: { borderRadius: 20 },
  filterChipSelectedText: { color: '#fff' },
  list: { padding: 12, paddingBottom: 100 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
  emptySubtitle: { fontSize: 14, marginTop: 8, textAlign: 'center' },
  fab: { position: 'absolute', right: 20, bottom: 24, backgroundColor: '#1565C0' },
});
