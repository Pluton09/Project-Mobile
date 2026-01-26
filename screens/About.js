import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tentang Aplikasi</Text>
        <Text style={styles.text}>
          CoreNews merupakan aplikasi berita berbasis mobile yang dikembangkan untuk memudahkan pengguna dalam mengakses informasi berita terkini secara cepat dan praktis melalui perangkat smartphone. Aplikasi ini dibangun menggunakan React Native dan memanfaatkan API berita sebagai sumber data utama, sehingga mampu menampilkan berita secara dinamis dan selalu diperbarui. CoreNews menyediakan fitur daftar berita, halaman detail berita, fitur pencarian, serta navigasi yang sederhana dan mudah digunakan, dengan tampilan yang responsif untuk meningkatkan kenyamanan pengguna dalam membaca dan menemukan informasi.
        </Text>
      </View>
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
    padding: 20,
    borderRadius: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
});
