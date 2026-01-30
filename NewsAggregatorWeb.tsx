import { useEffect, useState } from 'react';

// Define the structure of a News Item
interface NewsItem {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

const NewsAggregator = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        // NOTE: You will need a real API key from newsapi.org for this to show real data
        const response = await fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_API_KEY');
        const data = await response.json();
        if (data.status === 'ok') {
          setNews(data.articles);
        } else {
          console.error('Error fetching news:', data.message);
        }
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>News Aggregator</h2>
      
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading news...</p>
      ) : (
        <div style={styles.listContainer}>
          {news.map((item, index) => (
            <div 
              key={index} 
              style={styles.newsItem}
              onClick={() => window.open(item.url, '_blank')}
            >
              <h3 style={styles.newsTitle}>{item.title}</h3>
              <p style={styles.newsDescription}>{item.description}</p>
              <span style={styles.newsSource}>
                {item.source.name} - {new Date(item.publishedAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Web-friendly styles
const styles = {
  container: {
    padding: '24px',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    maxWidth: '600px',
    margin: '20px auto',
    fontFamily: 'sans-serif'
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold' as const,
    marginBottom: '16px',
    textAlign: 'center' as const,
    color: '#1a4d2e',
  },
  listContainer: {
    maxHeight: '500px',
    overflowY: 'auto' as const,
  },
  newsItem: {
    padding: '16px',
    borderBottom: '1px solid #e0e0e0',
    marginBottom: '8px',
    cursor: 'pointer',
  },
  newsTitle: {
    fontSize: '18px',
    fontWeight: 'bold' as const,
    marginBottom: '8px',
    color: '#333',
  },
  newsDescription: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '8px',
  },
  newsSource: {
    fontSize: '12px',
    color: '#999',
    fontStyle: 'italic',
  },
};

export default NewsAggregator;