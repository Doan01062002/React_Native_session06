import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
}

const Exercise8Screen = () => {
  // Dữ liệu bài viết ban đầu
  const initialPosts: BlogPost[] = [
    {
      id: '1',
      title: 'React Native là gì?',
      author: 'John Doe',
      date: '2021-09-01',
    },
    {
      id: '2',
      title: 'Làm quen với Redux',
      author: 'Jane Smith',
      date: '2021-09-05',
    },
    {
      id: '3',
      title: 'Giới thiệu về JavaScript',
      author: 'Alice Johnson',
      date: '2021-09-10',
    },
    {
      id: '4',
      title: 'Hướng dẫn CSS Flexbox',
      author: 'Bob Brown',
      date: '2021-09-12',
    },
    {
      id: '5',
      title: 'Học lập trình web từ đầu?',
      author: 'Charlie Davis',
      date: '2021-09-15',
    },
  ];

  // Dữ liệu bổ sung để load more
  const additionalPosts: BlogPost[][] = [
    [
      {
        id: '6',
        title: 'Node.js cho người mới bắt đầu',
        author: 'Emma Wilson',
        date: '2021-09-18',
      },
      {
        id: '7',
        title: 'Thiết kế UI/UX hiện đại',
        author: 'David Miller',
        date: '2021-09-20',
      },
      {
        id: '8',
        title: 'MongoDB và NoSQL Database',
        author: 'Sarah Taylor',
        date: '2021-09-22',
      },
      {
        id: '9',
        title: 'Responsive Design với CSS Grid',
        author: 'Michael Garcia',
        date: '2021-09-25',
      },
      {
        id: '10',
        title: 'TypeScript trong thực tế',
        author: 'Lisa Anderson',
        date: '2021-09-28',
      },
    ],
    [
      {
        id: '11',
        title: 'GraphQL vs REST API',
        author: 'Tom Wilson',
        date: '2021-10-01',
      },
      {
        id: '12',
        title: 'Docker cho Developer',
        author: 'Amy Chen',
        date: '2021-10-03',
      },
      {
        id: '13',
        title: 'Testing với Jest và Enzyme',
        author: 'Kevin Lee',
        date: '2021-10-05',
      },
      {
        id: '14',
        title: 'Deployment với Vercel và Netlify',
        author: 'Maria Rodriguez',
        date: '2021-10-08',
      },
      {
        id: '15',
        title: 'Performance Optimization',
        author: 'James Park',
        date: '2021-10-10',
      },
    ],
    [
      {
        id: '16',
        title: 'Security Best Practices',
        author: 'Anna Kim',
        date: '2021-10-12',
      },
      {
        id: '17',
        title: 'Progressive Web Apps (PWA)',
        author: 'Chris Johnson',
        date: '2021-10-15',
      },
      {
        id: '18',
        title: 'CI/CD với GitHub Actions',
        author: 'Jessica Brown',
        date: '2021-10-18',
      },
      {
        id: '19',
        title: 'Microservices Architecture',
        author: 'Ryan Davis',
        date: '2021-10-20',
      },
      {
        id: '20',
        title: 'Machine Learning với JavaScript',
        author: 'Sophie Martinez',
        date: '2021-10-22',
      },
    ],
  ];

  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentBatch, setCurrentBatch] = useState(0);
  const [hasMoreData, setHasMoreData] = useState(true);

  // Hàm xử lý Load More
  const loadMorePosts = useCallback(() => {
    if (loadingMore || !hasMoreData) {
      return;
    }

    setLoadingMore(true);
    
    // Simulate API call với delay
    setTimeout(() => {
      if (currentBatch < additionalPosts.length) {
        const nextBatch = additionalPosts[currentBatch];
        setPosts(prevPosts => [...prevPosts, ...nextBatch]);
        setCurrentBatch(prev => prev + 1);
        
        // Check if this is the last batch
        if (currentBatch + 1 >= additionalPosts.length) {
          setHasMoreData(false);
        }
      }
      setLoadingMore(false);
    }, 2000);
  }, [loadingMore, currentBatch, hasMoreData]);

  // Component render header
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Danh sách bài viết</Text>
      <Text style={styles.headerSubtitle}>Số lượng bài viết: {posts.length}</Text>
    </View>
  );

  // Component render từng bài viết
  const renderPost = ({ item }: { item: BlogPost }) => (
    <View style={styles.postCard}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <View style={styles.postMeta}>
        <Text style={styles.postAuthor}>Tác giả: {item.author}</Text>
        <Text style={styles.postDate}>Ngày đăng: {item.date}</Text>
      </View>
    </View>
  );

  // Component footer để hiển thị loading
  const renderFooter = () => {
    if (!hasMoreData && !loadingMore) {
      return (
        <View style={styles.footerContainer}>
          <Text style={styles.endMessage}>Đã hiển thị tất cả bài viết</Text>
        </View>
      );
    }
    
    if (!loadingMore) {
      return null;
    }
    
    return (
      <View style={styles.footerContainer}>
        <ActivityIndicator size="small" color="#4CAF50" />
        <Text style={styles.loadingText}>Đang tải thêm bài viết...</Text>
      </View>
    );
  };

  // Component separator
  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ItemSeparatorComponent={renderSeparator}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        
        // Load More configuration
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.1}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    paddingBottom: 20,
  },
  // Header Styles
  headerContainer: {
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F5E8',
  },
  // Post Card Styles
  postCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
    lineHeight: 24,
  },
  postMeta: {
    marginTop: 4,
  },
  postAuthor: {
    fontSize: 14,
    color: '#4CAF50',
    marginBottom: 4,
    fontWeight: '500',
  },
  postDate: {
    fontSize: 12,
    color: '#888888',
  },
  // Footer Styles
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 8,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666666',
  },
  endMessage: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  // Separator
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
  },
});

export default Exercise8Screen;