import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NewsItem {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: { name: string; };
}

const NewsAggregator = ({ onBack }: any) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_API_KEY');
        const data = await response.json();
        if (data.status === 'ok') setNews(data.articles);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  // Fixed the type error here
  const renderNewsItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.newsItem} onPress={() => Linking.openURL(item.url)}>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsDescription}>{item.description}</Text>
      <Text style={styles.newsSource}>{item.source.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Menu</Text>
      </TouchableOpacity>
      <Text style={styles.title}>News Aggregator</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#1a4d2e" />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(_item: any, index: number) => index.toString()}
          renderItem={renderNewsItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, marginTop: 50, marginHorizontal: 20, backgroundColor: '#fff', borderRadius: 16 },
  backButton: { marginBottom: 10 },
  backButtonText: { color: '#1a4d2e', fontWeight: 'bold', fontSize: 16 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#1a4d2e' },
  newsItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#e0e0e0' },
  newsTitle: { fontSize: 18, fontWeight: 'bold' },
  newsDescription: { fontSize: 14, color: '#666' },
  newsSource: { fontSize: 12, color: '#999' }
});

export default NewsAggregator;