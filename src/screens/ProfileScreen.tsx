// src/screens/ProfileScreen.tsx
import React, { useState } from 'react';
import {
  View, StyleSheet, ScrollView, Modal, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Text, Card, Avatar, Button, TextInput, Divider, Snackbar } from 'react-native-paper';
import { useApp } from '../context/AppContext';

export default function ProfileScreen() {
  const { state, updateProfile } = useApp();
  const { profile, courses, settings } = state;
  const dark = settings.darkMode;

  const [editVisible, setEditVisible] = useState(false);
  const [form, setForm] = useState({ ...profile });
  const [loading, setLoading] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  const bg = dark ? '#121212' : '#F0F4FF';
  const cardBg = dark ? '#1E1E1E' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#212121';
  const subColor = dark ? '#AAAAAA' : '#555555';

  const totalSks = courses.reduce((acc, c) => acc + c.credits, 0);

  const handleSave = async () => {
    if (!form.nim.trim() || !form.name.trim()) {
      Alert.alert('Error', 'NIM dan Nama wajib diisi');
      return;
    }
    setLoading(true);
    try {
      await updateProfile(form);
      setEditVisible(false);
      setSnackVisible(true);
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  const inputTheme = { colors: { primary: '#1565C0', background: cardBg } };

  return (
    <ScrollView style={[styles.container, { backgroundColor: bg }]}>
      {/* Header card */}
      <Card style={[styles.headerCard, { backgroundColor: '#1565C0' }]}>
        <Card.Content style={styles.headerContent}>
          <Avatar.Text
            size={80}
            label={profile.name.charAt(0)}
            style={styles.avatar}
            labelStyle={{ fontSize: 36 }}
          />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.major}>{profile.major}</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>NIM</Text>
              <Text style={styles.badgeValue}>{profile.nim}</Text>
            </View>
            <View style={styles.badgeDivider} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Semester</Text>
              <Text style={styles.badgeValue}>{profile.semester}</Text>
            </View>
            <View style={styles.badgeDivider} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Total SKS</Text>
              <Text style={styles.badgeValue}>{totalSks}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Info card */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Informasi Mahasiswa</Text>
          <Divider style={{ marginBottom: 14 }} />
          <InfoRow icon="🎓" label="Nama Lengkap" value={profile.name} textColor={textColor} subColor={subColor} />
          <InfoRow icon="🪪" label="NIM" value={profile.nim} textColor={textColor} subColor={subColor} />
          <InfoRow icon="📚" label="Program Studi" value={profile.major} textColor={textColor} subColor={subColor} />
          <InfoRow icon="📅" label="Semester" value={`Semester ${profile.semester}`} textColor={textColor} subColor={subColor} />
          <InfoRow icon="✉️" label="Email" value={profile.email} textColor={textColor} subColor={subColor} />
          <InfoRow icon="📱" label="Telepon" value={profile.phone || '-'} textColor={textColor} subColor={subColor} />
        </Card.Content>
      </Card>

      {/* Stats card */}
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        <Card.Content>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Statistik Akademik</Text>
          <Divider style={{ marginBottom: 14 }} />
          <View style={styles.statsRow}>
            <StatBox label="Mata Kuliah" value={courses.length} color="#1565C0" />
            <StatBox label="Total SKS" value={totalSks} color="#6A1B9A" />
            <StatBox label="Semester" value={profile.semester} color="#00838F" />
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        icon="pencil"
        onPress={() => {
          setForm({ ...profile });
          setEditVisible(true);
        }}
        style={[styles.editButton, { backgroundColor: '#1565C0' }]}
        contentStyle={{ paddingVertical: 6 }}
        labelStyle={{ fontSize: 15 }}
      >
        Edit Profil
      </Button>

      {/* Edit Modal */}
      <Modal visible={editVisible} animationType="slide" transparent>
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={[styles.modalContent, { backgroundColor: cardBg }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Edit Profil</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              <TextInput
                label="Nama Lengkap"
                value={form.name}
                onChangeText={(v) => setForm({ ...form, name: v })}
                mode="outlined"
                style={styles.input}
                theme={inputTheme}
              />
              <TextInput
                label="NIM"
                value={form.nim}
                onChangeText={(v) => setForm({ ...form, nim: v })}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
                theme={inputTheme}
              />
              <TextInput
                label="Program Studi"
                value={form.major}
                onChangeText={(v) => setForm({ ...form, major: v })}
                mode="outlined"
                style={styles.input}
                theme={inputTheme}
              />
              <TextInput
                label="Semester"
                value={String(form.semester)}
                onChangeText={(v) => setForm({ ...form, semester: parseInt(v) || 1 })}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
                theme={inputTheme}
              />
              <TextInput
                label="Email"
                value={form.email}
                onChangeText={(v) => setForm({ ...form, email: v })}
                mode="outlined"
                keyboardType="email-address"
                style={styles.input}
                theme={inputTheme}
              />
              <TextInput
                label="Telepon"
                value={form.phone}
                onChangeText={(v) => setForm({ ...form, phone: v })}
                mode="outlined"
                keyboardType="phone-pad"
                style={styles.input}
                theme={inputTheme}
              />
            </ScrollView>

            <View style={styles.modalActions}>
              <Button
                mode="outlined"
                onPress={() => setEditVisible(false)}
                style={{ flex: 1, marginRight: 8 }}
                disabled={loading}
              >
                Batal
              </Button>
              <Button
                mode="contained"
                onPress={handleSave}
                loading={loading}
                disabled={loading}
                style={{ flex: 1, backgroundColor: '#1565C0' }}
              >
                Simpan
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Snackbar visible={snackVisible} onDismiss={() => setSnackVisible(false)} duration={2000}>
        ✅ Profil berhasil diperbarui!
      </Snackbar>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

function InfoRow({ icon, label, value, textColor, subColor }: {
  icon: string; label: string; value: string; textColor: string; subColor: string;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
      <Text style={{ fontSize: 20, width: 36 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 11, color: subColor, marginBottom: 1 }}>{label}</Text>
        <Text style={{ fontSize: 14, fontWeight: '500', color: textColor }}>{value}</Text>
      </View>
    </View>
  );
}

function StatBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[statStyles.box, { backgroundColor: color }]}>
      <Text style={statStyles.value}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}
const statStyles = StyleSheet.create({
  box: { flex: 1, borderRadius: 14, padding: 12, alignItems: 'center', marginHorizontal: 4 },
  value: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  label: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, textAlign: 'center' },
});

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerCard: { margin: 16, borderRadius: 24, elevation: 4 },
  headerContent: { alignItems: 'center', paddingVertical: 20 },
  avatar: { backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 12 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  major: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  badgeRow: { flexDirection: 'row', marginTop: 18, backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 16, padding: 12 },
  badge: { flex: 1, alignItems: 'center' },
  badgeDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginHorizontal: 8 },
  badgeText: { fontSize: 10, color: 'rgba(255,255,255,0.7)' },
  badgeValue: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginTop: 2 },
  card: { marginHorizontal: 16, marginBottom: 12, borderRadius: 16, elevation: 2 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  statsRow: { flexDirection: 'row', marginTop: 4 },
  editButton: { marginHorizontal: 16, marginBottom: 12, borderRadius: 12 },
  input: { marginBottom: 12, backgroundColor: 'transparent' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '90%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  modalActions: { flexDirection: 'row', marginTop: 8 },
});
