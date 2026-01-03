import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const API_URL =
  'https://newsdata.io/api/1/latest?apikey=pub_9be737bea2d1443da1091e2c1ce49f21&q=news&language=id,en&country=id';

const categories = ['all', 'education', 'food', 'health', 'technology', 'crime'];
const PAGE_SIZE = 10;

export default function NewsScreen() {
  const navigation = useNavigation();

  const [allArticles, setAllArticles] = useState([]);
  const [visibleArticles, setVisibleArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  // ================= FETCH =================
  const fetchNews = async (category = 'all') => {
    try {
      setLoading(true);

      const categoryParam =
        category !== 'all' ? `&category=${category}` : '';

      const response = await fetch(API_URL + categoryParam);
      const json = await response.json();

      const results = Array.isArray(json.results) ? json.results : [];

      setAllArticles(results);
      setPage(1);
      setVisibleArticles(results.slice(0, PAGE_SIZE));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(selectedCategory);
  }, [selectedCategory]);

  // ================= SEARCH =================
  const filtered = allArticles.filter(item =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  const loadMore = () => {
    const nextPage = page + 1;
    const start = (nextPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    const nextData = filtered.slice(start, end);

    if (nextData.length > 0) {
      setVisibleArticles(prev => [...prev, ...nextData]);
      setPage(nextPage);
    }
  };

  // ================= ITEM =================
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { article: item })}
    >
      {item.image_url ? (
        <Image source={{ uri: item.image_url }} style={styles.image} />
      ) : (
        <View style={styles.noImage}>
          <Text>No Image</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>
          {item.source_id} • {item.pubDate}
        </Text>
        <Text numberOfLines={3}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  // ================= UI =================
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Berita Terkini</Text>

      <TextInput
        style={styles.search}
        placeholder="Cari berita..."
        value={search}
        onChangeText={text => {
          setSearch(text);
          setVisibleArticles(filtered.slice(0, PAGE_SIZE));
          setPage(1);
        }}
      />

      <View style={styles.filterContainer}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterBtn,
              selectedCategory === cat && styles.activeFilter,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === cat && styles.activeFilterText,
              ]}
            >
              {cat.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={visibleArticles}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Tidak ada berita
            </Text>
          }
        />
      )}
    </View>
  );
}

// ================= STYLE =================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  search: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  filterBtn: {
    backgroundColor: '#eee',
    padding: 8,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  activeFilter: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    fontSize: 12,
  },
  activeFilterText: {
    color: '#fff',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
  },
  image: { height: 180, width: '100%' },
  noImage: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
  content: { padding: 12 },
  title: { fontWeight: 'bold', marginBottom: 4 },
  meta: { fontSize: 12, color: '#666', marginBottom: 6 },
});
