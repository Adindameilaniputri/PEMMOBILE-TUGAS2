// src/components/CourseCard.tsx
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card, Chip, IconButton } from 'react-native-paper';
import { Course } from '../types';

interface Props {
  course: Course;
  darkMode?: boolean;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const COLORS = [
  '#1565C0', '#6A1B9A', '#00838F', '#E65100',
  '#2E7D32', '#AD1457', '#0277BD', '#4E342E',
];

function getColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

export default function CourseCard({ course, darkMode, onPress, onEdit, onDelete }: Props) {
  const color = getColor(course.name);
  const cardBg = darkMode ? '#1E1E1E' : '#FFFFFF';
  const textColor = darkMode ? '#FFFFFF' : '#212121';
  const subColor = darkMode ? '#AAAAAA' : '#555555';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <Card style={[styles.card, { backgroundColor: cardBg }]}>
        {/* Left color accent */}
        <View style={[styles.accent, { backgroundColor: color }]} />

        <Card.Content style={styles.content}>
          <View style={styles.row}>
            {/* Icon */}
            <View style={[styles.iconBox, { backgroundColor: color + '22' }]}>
              <Text style={[styles.iconLetter, { color }]}>{course.name.charAt(0)}</Text>
            </View>

            {/* Main info */}
            <View style={styles.info}>
              <Text
                style={[styles.name, { color: textColor }]}
                numberOfLines={2}
              >
                {course.name}
              </Text>
              <Text style={[styles.lecturer, { color: subColor }]} numberOfLines={1}>
                👨‍🏫 {course.lecturer}
              </Text>
              <View style={styles.chipRow}>
                <Chip
                  style={[styles.chip, { backgroundColor: color + '22' }]}
                  textStyle={[styles.chipText, { color }]}
                  compact
                >
                  {course.code}
                </Chip>
                <Chip
                  style={[styles.chip, { backgroundColor: '#F3E5F5' }]}
                  textStyle={[styles.chipText, { color: '#6A1B9A' }]}
                  compact
                >
                  {course.credits} SKS
                </Chip>
                <Chip
                  style={[styles.chip, { backgroundColor: '#E8F5E9' }]}
                  textStyle={[styles.chipText, { color: '#2E7D32' }]}
                  compact
                >
                  Sem {course.semester}
                </Chip>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <IconButton
                icon="pencil"
                size={18}
                iconColor="#1565C0"
                onPress={onEdit}
                style={styles.actionBtn}
              />
              <IconButton
                icon="trash-can"
                size={18}
                iconColor="#C62828"
                onPress={onDelete}
                style={styles.actionBtn}
              />
            </View>
          </View>

          {/* Notes preview */}
          {course.notes ? (
            <Text style={[styles.notes, { color: subColor }]} numberOfLines={1}>
              📝 {course.notes}
            </Text>
          ) : null}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    borderRadius: 16,
    elevation: 2,
    overflow: 'hidden',
  },
  accent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  content: { paddingLeft: 16 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  iconLetter: { fontSize: 20, fontWeight: 'bold' },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  lecturer: { fontSize: 12, marginTop: 3 },
  chipRow: { flexDirection: 'row', marginTop: 6, flexWrap: 'wrap', gap: 4 },
  chip: { height: 22, borderRadius: 11 },
  chipText: { fontSize: 10, fontWeight: '600' },
  actions: { alignItems: 'center' },
  actionBtn: { margin: 0, padding: 0 },
  notes: { fontSize: 12, marginTop: 8, fontStyle: 'italic' },
});
