// src/screens/HomeScreen.tsx
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, Avatar, Chip } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList, BottomTabParamList } from '../types';

type HomeRouteProp = RouteProp<BottomTabParamList, 'Home'>;
type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<HomeRouteProp>();
  const { state } = useApp();
  const { profile, courses, settings } = state;

  const selectedCourse = route?.params?.selectedCourse;
  const totalSks = courses.reduce((acc, c) => acc + c.credits, 0);
  const dark = settings.darkMode;

  const bg = dark ? '#121212' : '#F0F4FF';
  const cardBg = dark ? '#1E1E1E' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#212121';
  const subColor = dark ? '#AAAAAA' : '#555555';

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#1565C0' }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetingSmall}>Selamat Datang 👋</Text>
            <Text style={styles.greetingName}>{profile.name.split(' ')[0]}</Text>
          </View>
          <Avatar.Text size={48} label={profile.name.charAt(0)} style={styles.avatar} />
        </View>
        <View style={styles.badgeRow}>
          <Chip style={styles.badge} textStyle={styles.badgeText}>NIM: {profile.nim}</Chip>
          <Chip style={styles.badge} textStyle={styles.badgeText}>Sem {profile.semester}</Chip>
        </View>
      </View>

      <View style={styles.body}>
        {/* Notification banner if a course was registered */}
        {selectedCourse && (
          <Card style={[styles.card, { backgroundColor: '#E8F5E9' }]}>
            <Card.Content style={styles.row}>
              <Text style={{ fontSize: 20 }}>✅</Text>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={{ fontWeight: 'bold', color: '#2E7D32' }}>Berhasil Didaftarkan</Text>
                <Text style={{ color: '#388E3C' }}>{selectedCourse}</Text>
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={[styles.statCard, { backgroundColor: '#1565C0' }]}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>{courses.length}</Text>
              <Text style={styles.statLabel}>Mata Kuliah</Text>
            </Card.Content>
          </Card>
          <Card style={[styles.statCard, { backgroundColor: '#6A1B9A' }]}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>{totalSks}</Text>
              <Text style={styles.statLabel}>Total SKS</Text>
            </Card.Content>
          </Card>
          <Card style={[styles.statCard, { backgroundColor: '#00838F' }]}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>{profile.semester}</Text>
              <Text style={styles.statLabel}>Semester</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Quick Access */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>Akses Cepat</Text>

        <Card style={[styles.card, { backgroundColor: cardBg }]}>
          <Card.Content>
            <View style={styles.row}>
              <Text style={{ fontSize: 24 }}>📚</Text>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.cardTitle, { color: textColor }]}>Daftar Mata Kuliah</Text>
                <Text style={[styles.cardSub, { color: subColor }]}>
                  {courses.length > 0
                    ? `${courses.length} mata kuliah tersimpan`
                    : 'Belum ada mata kuliah — tambahkan sekarang'}
                </Text>
              </View>
            </View>
            <Button
  mode="contained"
  style={styles.button}
  onPress={() =>
    navigation.navigate('Main' as never, {
      screen: 'Mata Kuliah',
    } as never)
  }
>
  Buka Mata Kuliah
</Button>
          </Card.Content>
        </Card>

        <Card style={[styles.card, { backgroundColor: cardBg }]}>
          <Card.Content>
            <View style={styles.row}>
              <Text style={{ fontSize: 24 }}>👤</Text>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[styles.cardTitle, { color: textColor }]}>Profil Mahasiswa</Text>
                <Text style={[styles.cardSub, { color: subColor }]}>{profile.major}</Text>
              </View>
            </View>
            <Button
              mode="outlined"
              style={styles.button}
              onPress={() =>
                navigation.navigate('Main' as never, {
                  screen: 'Profil',
                } as never)
              }
            >
              Lihat Profil
            </Button>
          </Card.Content>
        </Card>

        {/* Recent Courses */}
        {courses.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: textColor }]}>Mata Kuliah Terbaru</Text>
            {courses.slice(-3).reverse().map((c) => (
              <Card key={c.id} style={[styles.recentCard, { backgroundColor: cardBg }]}>
                <Card.Content style={styles.row}>
                  <View style={styles.iconBox}>
                    <Text style={styles.iconLetter}>{c.name.charAt(0)}</Text>
                  </View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={[{ fontWeight: '600', fontSize: 14 }, { color: textColor }]} numberOfLines={1}>
                      {c.name}
                    </Text>
                    <Text style={[{ fontSize: 12 }, { color: subColor }]}>{c.code} · {c.credits} SKS</Text>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingSmall: { color: 'rgba(255,255,255,0.75)', fontSize: 13 },
  greetingName: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 2 },
  avatar: { backgroundColor: 'rgba(255,255,255,0.2)' },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  badge: { backgroundColor: 'rgba(255,255,255,0.18)' },
  badgeText: { color: '#fff', fontSize: 12 },
  body: { padding: 16 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20, marginTop: 4 },
  statCard: { flex: 1, borderRadius: 16 },
  statContent: { alignItems: 'center', paddingVertical: 12 },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, marginTop: 4 },
  card: { borderRadius: 16, marginBottom: 14, elevation: 2 },
  recentCard: { borderRadius: 14, marginBottom: 8, elevation: 1 },
  cardTitle: { fontWeight: '600', fontSize: 15 },
  cardSub: { fontSize: 13, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center' },
  button: { marginTop: 14, borderRadius: 10 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconLetter: { fontSize: 18, fontWeight: 'bold', color: '#1565C0' },
});
