// src/screens/CourseDetailScreen.tsx
import React from 'react';
import {
  View, StyleSheet, ScrollView, Share, Linking, Alert,
} from 'react-native';
import { Text, Card, Button, Chip, Divider } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type DetailRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;

export default function CourseDetailScreen() {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<DetailRouteProp>();
  const { state } = useApp();
  const dark = state.settings.darkMode;

  const course = state.courses.find((c) => c.id === route.params.courseId);

  const bg = dark ? '#121212' : '#F0F4FF';
  const cardBg = dark ? '#1E1E1E' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#212121';
  const subColor = dark ? '#AAAAAA' : '#555555';

  if (!course) {
    return (
      <View style={[styles.center, { backgroundColor: bg }]}>
        <Text style={{ color: textColor, fontSize: 16 }}>Mata kuliah tidak ditemukan.</Text>
        <Button onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>Kembali</Button>
      </View>
    );
  }

  // ── Intent-like features ─────────────────────────────────────────────────

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          `📚 Mata Kuliah: ${course.name}\n` +
          `🔑 Kode: ${course.code}\n` +
          `💡 SKS: ${course.credits}\n` +
          `👨‍🏫 Dosen: ${course.lecturer}\n` +
          `📝 Catatan: ${course.notes || '-'}\n\n` +
          `Dibagikan dari EduGuide – Panduan Akademik Mahasiswa`,
        title: `Info Mata Kuliah: ${course.name}`,
      });
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Informasi Mata Kuliah: ${course.name}`);
    const body = encodeURIComponent(
      `Halo,\n\nSaya ingin menanyakan informasi terkait mata kuliah:\n\nNama: ${course.name}\nKode: ${course.code}\nDosen: ${course.lecturer}\n\nTerima kasih.`
    );
    Linking.openURL(`mailto:dosen@uir.ac.id?subject=${subject}&body=${body}`).catch(() =>
      Alert.alert('Info', 'Aplikasi email tidak tersedia')
    );
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Halo, saya ingin menanyakan info mata kuliah *${course.name}* (${course.code}) yang diampu Bapak/Ibu ${course.lecturer}. Terima kasih.`
    );
    Linking.openURL(`https://wa.me/?text=${msg}`).catch(() =>
      Alert.alert('Info', 'WhatsApp tidak tersedia')
    );
  };

  const handleMaps = () => {
    Linking.openURL(
      'https://www.google.com/maps/search/?api=1&query=Universitas+Islam+Riau'
    ).catch(() => Alert.alert('Info', 'Google Maps tidak tersedia'));
  };

  const handleRegister = () => {
    navigation.navigate('Main');
  };

  const createdDate = new Date(course.createdAt).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bg }]}
      keyboardShouldPersistTaps="handled"
    >
      {/* Top card */}
      <Card style={[styles.mainCard, { backgroundColor: cardBg }]}>
        <Card.Content>
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>{course.name.charAt(0)}</Text>
          </View>
          <Text variant="headlineSmall" style={[styles.title, { color: textColor }]}>
            {course.name}
          </Text>
          <Text style={[styles.subtitle, { color: subColor }]}>
            Informasi lengkap mata kuliah dan layanan akademik.
          </Text>

          <View style={styles.chipRow}>
            <Chip style={[styles.chip, { backgroundColor: '#E3F2FD' }]} textStyle={{ color: '#1565C0' }}>
              {course.credits} SKS
            </Chip>
            <Chip style={[styles.chip, { backgroundColor: '#E8F5E9' }]} textStyle={{ color: '#2E7D32' }}>
              Aktif
            </Chip>
            <Chip style={[styles.chip, { backgroundColor: '#F3E5F5' }]} textStyle={{ color: '#6A1B9A' }}>
              Sem {course.semester}
            </Chip>
          </View>

          <Divider style={styles.divider} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: textColor }]}>
            Detail Mata Kuliah
          </Text>
          <InfoRow label="Nama" value={course.name} textColor={textColor} subColor={subColor} />
          <InfoRow label="Kode MK" value={course.code} textColor={textColor} subColor={subColor} />
          <InfoRow label="Dosen" value={course.lecturer} textColor={textColor} subColor={subColor} />
          <InfoRow label="SKS" value={`${course.credits} SKS`} textColor={textColor} subColor={subColor} />
          <InfoRow label="Semester" value={`Semester ${course.semester}`} textColor={textColor} subColor={subColor} />
          {course.notes ? (
            <InfoRow label="Catatan" value={course.notes} textColor={textColor} subColor={subColor} />
          ) : null}
          <InfoRow label="Ditambahkan" value={createdDate} textColor={textColor} subColor={subColor} />
        </Card.Content>
      </Card>

      {/* Action card */}
      <Card style={[styles.actionCard, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: textColor }]}>
            Aksi Akademik
          </Text>

          <Button
            mode="contained"
            style={[styles.button, { backgroundColor: '#1565C0' }]}
            icon="check-circle"
            onPress={handleRegister}
          >
            Daftar Mata Kuliah
          </Button>

          <Button
            mode="outlined"
            style={styles.button}
            icon="pencil"
            onPress={() => navigation.navigate('EditCourse', { courseId: course.id })}
          >
            Edit Mata Kuliah
          </Button>
        </Card.Content>
      </Card>

      {/* Intent / Share card */}
      <Card style={[styles.actionCard, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: textColor }]}>
            Bagikan & Hubungi
          </Text>

          <Button
            mode="outlined"
            style={styles.button}
            icon="share-variant"
            onPress={handleShare}
          >
            Bagikan Mata Kuliah
          </Button>

          <Button
            mode="outlined"
            style={styles.button}
            icon="whatsapp"
            onPress={handleWhatsApp}
          >
            Hubungi via WhatsApp
          </Button>

          <Button
            mode="outlined"
            style={styles.button}
            icon="email"
            onPress={handleEmail}
          >
            Kirim Email ke Dosen
          </Button>

          <Button
            mode="outlined"
            style={styles.button}
            icon="map-marker"
            onPress={handleMaps}
          >
            Lokasi Kampus di Maps
          </Button>
        </Card.Content>
      </Card>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

function InfoRow({
  label, value, textColor, subColor,
}: {
  label: string; value: string; textColor: string; subColor: string;
}) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 8 }}>
      <Text style={[{ width: 100, fontSize: 13 }, { color: subColor }]}>{label}</Text>
      <Text style={[{ flex: 1, fontSize: 13, fontWeight: '500' }, { color: textColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  mainCard: { margin: 16, borderRadius: 20, elevation: 2 },
  actionCard: { marginHorizontal: 16, marginBottom: 12, borderRadius: 20, elevation: 2 },
  iconBox: {
    width: 60, height: 60, borderRadius: 18,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center', alignItems: 'center', marginBottom: 14,
  },
  iconText: { fontSize: 28, fontWeight: 'bold', color: '#1565C0' },
  title: { fontWeight: 'bold' },
  subtitle: { marginTop: 8, lineHeight: 21 },
  chipRow: { flexDirection: 'row', marginTop: 14, flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: 20 },
  divider: { marginVertical: 16 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 12 },
  button: { marginTop: 10, borderRadius: 10 },
});
