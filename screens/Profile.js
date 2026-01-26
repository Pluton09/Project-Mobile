import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function Profile({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('./corenews.jpeg')}
          style={styles.avatar}
        />
        <Text style={styles.name}>CoreNews</Text>
        <Text style={styles.version}>Versi 1.0.0</Text>
      </View>

      <TouchableOpacity
        style={styles.menu}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.menuText}>ℹ️ Tentang Aplikasi</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menu}
        onPress={() => navigation.navigate('Members')}
      >
        <Text style={styles.menuText}>👥 Anggota Kelompok</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bacde2ff',
    padding: 20,
  },
  card: {
    backgroundColor: '#edfafe',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    elevation: 4,
  },
  avatar: {
    width: 90,
    height: 90,
    resizeMode: 'contain', // biar logo tidak kepotong
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  version: {
    color: '#64748b',
  },
  menu: {
    backgroundColor: '#d1dde7ff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '500',
  },
});