// src/screens/EditCourseScreen.tsx
import React, { useState } from 'react';
import {
  View, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Text, TextInput, Button, HelperText, Snackbar } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type EditRouteProp = RouteProp<RootStackParamList, 'EditCourse'>;

export default function EditCourseScreen() {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<EditRouteProp>();
  const { updateCourse, state } = useApp();
  const dark = state.settings.darkMode;

  const course = state.courses.find((c) => c.id === route.params.courseId);

  const [form, setForm] = useState({
    name: course?.name ?? '',
    code: course?.code ?? '',
    credits: String(course?.credits ?? 3),
    lecturer: course?.lecturer ?? '',
    notes: course?.notes ?? '',
    semester: String(course?.semester ?? 1),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  const bg = dark ? '#121212' : '#F0F4FF';
  const cardBg = dark ? '#1E1E1E' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#212121';

  if (!course) {
    return (
      <View style={[styles.center, { backgroundColor: bg }]}>
        <Text style={{ color: textColor }}>Mata kuliah tidak ditemukan.</Text>
      </View>
    );
  }

  const set = (key: string, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Nama mata kuliah wajib diisi';
    if (!form.code.trim()) errs.code = 'Kode mata kuliah wajib diisi';
    if (!form.lecturer.trim()) errs.lecturer = 'Nama dosen wajib diisi';
    const cr = parseInt(form.credits, 10);
    if (isNaN(cr) || cr < 1 || cr > 6) errs.credits = 'SKS harus antara 1–6';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await updateCourse({
        ...course,
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        credits: parseInt(form.credits, 10),
        lecturer: form.lecturer.trim(),
        notes: form.notes.trim(),
        semester: parseInt(form.semester, 10) || 1,
      });
      setSnackVisible(true);
      setTimeout(() => navigation.goBack(), 1200);
    } catch (e: any) {
      Alert.alert('Error', e.message ?? 'Gagal memperbarui mata kuliah');
    } finally {
      setLoading(false);
    }
  };

  const inputTheme = { colors: { primary: '#1565C0', background: cardBg } };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Edit Mata Kuliah</Text>

          <TextInput
            label="Nama Mata Kuliah *"
            value={form.name}
            onChangeText={(v) => set('name', v)}
            mode="outlined"
            style={styles.input}
            theme={inputTheme}
            error={!!errors.name}
          />
          <HelperText type="error" visible={!!errors.name}>{errors.name}</HelperText>

          <TextInput
            label="Kode Mata Kuliah *"
            value={form.code}
            onChangeText={(v) => set('code', v)}
            mode="outlined"
            style={styles.input}
            theme={inputTheme}
            error={!!errors.code}
            autoCapitalize="characters"
          />
          <HelperText type="error" visible={!!errors.code}>{errors.code}</HelperText>

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <TextInput
                label="SKS *"
                value={form.credits}
                onChangeText={(v) => set('credits', v)}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
                theme={inputTheme}
                error={!!errors.credits}
              />
              <HelperText type="error" visible={!!errors.credits}>{errors.credits}</HelperText>
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <TextInput
                label="Semester"
                value={form.semester}
                onChangeText={(v) => set('semester', v)}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
                theme={inputTheme}
              />
              <HelperText type="info" visible={true} style={{ opacity: 0 }}>-</HelperText>
            </View>
          </View>

          <TextInput
            label="Nama Dosen *"
            value={form.lecturer}
            onChangeText={(v) => set('lecturer', v)}
            mode="outlined"
            style={styles.input}
            theme={inputTheme}
            error={!!errors.lecturer}
          />
          <HelperText type="error" visible={!!errors.lecturer}>{errors.lecturer}</HelperText>

          <TextInput
            label="Catatan (opsional)"
            value={form.notes}
            onChangeText={(v) => set('notes', v)}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
            theme={inputTheme}
          />
        </View>

        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
          style={styles.saveButton}
          contentStyle={{ paddingVertical: 6 }}
          labelStyle={{ fontSize: 16 }}
        >
          Simpan Perubahan
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.goBack()}
          style={styles.cancelButton}
          disabled={loading}
        >
          Batal
        </Button>
      </ScrollView>

      <Snackbar visible={snackVisible} onDismiss={() => setSnackVisible(false)} duration={1500}>
        ✅ Mata kuliah berhasil diperbarui!
      </Snackbar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  card: { borderRadius: 16, padding: 16, marginBottom: 16, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  input: { marginBottom: 2, backgroundColor: 'transparent' },
  row: { flexDirection: 'row' },
  saveButton: { borderRadius: 12, marginBottom: 12, backgroundColor: '#1565C0' },
  cancelButton: { borderRadius: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
