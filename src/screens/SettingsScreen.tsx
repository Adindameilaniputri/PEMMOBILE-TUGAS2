// src/screens/SettingsScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Switch, Button, Divider, Snackbar } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { clearAllData } from '../utils/storage';

export default function SettingsScreen() {
  const { state, updateSettings } = useApp();
  const { settings } = state;
  const dark = settings.darkMode;

  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  const bg = dark ? '#121212' : '#F0F4FF';
  const cardBg = dark ? '#1E1E1E' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#212121';
  const subColor = dark ? '#AAAAAA' : '#555555';

  const toggle = async (key: keyof typeof settings, value: boolean) => {
    try {
      await updateSettings({ ...settings, [key]: value });
      setSnackMsg('Pengaturan disimpan');
      setSnackVisible(true);
    } catch {
      Alert.alert('Error', 'Gagal menyimpan pengaturan');
    }
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Data',
      'Semua data (mata kuliah, profil, pengaturan) akan dihapus permanen. Lanjutkan?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearAllData();
              setSnackMsg('✅ Data berhasil direset. Restart app untuk efek penuh.');
              setSnackVisible(true);
            } catch {
              Alert.alert('Error', 'Gagal mereset data');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]}>
      {/* App display */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Tampilan</Text>
          <Divider style={{ marginBottom: 12 }} />

          <SettingRow
            icon="🌙"
            label="Mode Gelap"
            description="Aktifkan tema gelap"
            value={settings.darkMode}
            onToggle={(v) => toggle('darkMode', v)}
            textColor={textColor}
            subColor={subColor}
          />
        </Card.Content>
      </Card>

      {/* Notifications */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Notifikasi</Text>
          <Divider style={{ marginBottom: 12 }} />

          <SettingRow
            icon="🔔"
            label="Notifikasi"
            description="Terima pengingat akademik"
            value={settings.notifications}
            onToggle={(v) => toggle('notifications', v)}
            textColor={textColor}
            subColor={subColor}
          />
        </Card.Content>
      </Card>

      {/* Storage info */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Penyimpanan Data</Text>
          <Divider style={{ marginBottom: 12 }} />

          <View style={styles.infoRow}>
            <Text style={{ fontSize: 20 }}>💾</Text>
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={[{ fontWeight: '600' }, { color: textColor }]}>AsyncStorage</Text>
              <Text style={[{ fontSize: 12 }, { color: subColor }]}>Penyimpanan utama (wajib)</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Aktif</Text>
            </View>
          </View>

          <View style={[styles.infoRow, { marginTop: 12 }]}>
            <Text style={{ fontSize: 20 }}>🗄️</Text>
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={[{ fontWeight: '600' }, { color: textColor }]}>SQLite (expo-sqlite)</Text>
              <Text style={[{ fontSize: 12 }, { color: subColor }]}>Cache & pencarian cepat (opsional)</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Aktif</Text>
            </View>
          </View>

          <SettingRow
            icon="☁️"
            label="Auto Backup"
            description="Sinkron data otomatis"
            value={settings.autoBackup}
            onToggle={(v) => toggle('autoBackup', v)}
            textColor={textColor}
            subColor={subColor}
          />
        </Card.Content>
      </Card>

      {/* About */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Tentang Aplikasi</Text>
          <Divider style={{ marginBottom: 12 }} />
          <Text style={[styles.aboutRow, { color: textColor }]}>📱 EduGuide v2.0</Text>
          <Text style={[styles.aboutRow, { color: subColor }]}>Panduan Akademik Mahasiswa</Text>
          <Text style={[styles.aboutRow, { color: subColor }]}>Teknik Informatika – UIR</Text>
          <Text style={[styles.aboutRow, { color: subColor }]}>© 2025 Adinda Meilani Putri</Text>
        </Card.Content>
      </Card>

      {/* Danger zone */}
      <Card style={[styles.card, { backgroundColor: dark ? '#2D1515' : '#FFF5F5' }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: '#C62828' }]}>⚠️ Zona Berbahaya</Text>
          <Divider style={{ marginBottom: 12 }} />
          <Text style={[{ fontSize: 13, marginBottom: 12 }, { color: subColor }]}>
            Menghapus semua data tersimpan di aplikasi secara permanen.
          </Text>
          <Button
            mode="outlined"
            icon="delete-forever"
            onPress={handleReset}
            textColor="#C62828"
            style={{ borderColor: '#C62828' }}
          >
            Reset Semua Data
          </Button>
        </Card.Content>
      </Card>

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2000}
        action={{ label: 'OK', onPress: () => setSnackVisible(false) }}
      >
        {snackMsg}
      </Snackbar>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function SettingRow({
  icon, label, description, value, onToggle, textColor, subColor,
}: {
  icon: string;
  label: string;
  description: string;
  value: boolean;
  onToggle: (v: boolean) => void;
  textColor: string;
  subColor: string;
}) {
  return (
    <View style={styles.settingRow}>
      <Text style={{ fontSize: 20, marginRight: 12 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[{ fontWeight: '600', fontSize: 14 }, { color: textColor }]}>{label}</Text>
        <Text style={[{ fontSize: 12 }, { color: subColor }]}>{description}</Text>
      </View>
      <Switch value={value} onValueChange={onToggle} color="#1565C0" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { margin: 12, marginBottom: 0, borderRadius: 16, elevation: 2 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  activeBadge: { backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  activeBadgeText: { fontSize: 11, color: '#2E7D32', fontWeight: '600' },
  aboutRow: { fontSize: 13, marginBottom: 4 },
});
