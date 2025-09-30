import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface NewsItem {
  id: string;
  title: string;
  author: string;
  time: string;
}

const Exercise4Screen = () => {
  // Dữ liệu ban đầu
  const initialData: NewsItem[] = [
    {
      id: '1',
      title: 'React Native 0.73 Released with New Features',
      author: 'Meta Team',
      time: '2 giờ trước',
    },
    {
      id: '2',
      title: 'Best Practices for FlatList Performance',
      author: 'DevExpert',
      time: '4 giờ trước',
    },
    {
      id: '3',
      title: 'New Animation API in React Native',
      author: 'Animation Pro',
      time: '6 giờ trước',
    },
    {
      id: '4',
      title: 'TypeScript Tips for React Native Developers',
      author: 'TS Master',
      time: '8 giờ trước',
    },
    {
      id: '5',
      title: 'Navigation Patterns in Mobile Apps',
      author: 'UX Designer',
      time: '10 giờ trước',
    },
  ];

  // Dữ liệu bổ sung để load more
  const moreDataBatches = [
    [
      {
        id: '6',
        title: 'State Management with Redux Toolkit',
        author: 'Redux Team',
        time: '12 giờ trước',
      },
      {
        id: '7',
        title: 'Building Accessible Mobile Apps',
        author: 'A11y Expert',
        time: '14 giờ trước',
      },
      {
        id: '8',
        title: 'Performance Optimization Techniques',
        author: 'Performance Pro',
        time: '16 giờ trước',
      },
    ],
    [
      {
        id: '9',
        title: 'Testing React Native Applications',
        author: 'Test Master',
        time: '18 giờ trước',
      },
      {
        id: '10',
        title: 'CI/CD for Mobile Development',
        author: 'DevOps Engineer',
        time: '20 giờ trước',
      },
      {
        id: '11',
        title: 'Security Best Practices',
        author: 'Security Expert',
        time: '22 giờ trước',
      },
    ],
  ];

  const [data, setData] = useState<NewsItem[]>(initialData);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentBatch, setCurrentBatch] = useState(0);

  // Hàm xử lý Pull to Refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    
    // Simulate API call với delay
    setTimeout(() => {
      // Reset về dữ liệu ban đầu và thêm một số item mới lên đầu
      const newItems: NewsItem[] = [
        {
          id: `new-${Date.now()}`,
          title: 'Breaking: New Update Available!',
          author: 'News Team',
          time: 'Vừa xong',
        },
        {
          id: `new-${Date.now() + 1}`,
          title: 'Latest Technology Trends 2025',
          author: 'Tech Insider',
          time: '1 phút trước',
        },
      ];
      
      setData([...newItems, ...initialData]);
      setCurrentBatch(0); // Reset batch counter
      setRefreshing(false);
      
      Alert.alert('Thành công', 'Đã cập nhật dữ liệu mới!');
    }, 2000);
  }, []);

  // Hàm xử lý Load More
  const loadMore = () => {
    if (loadingMore || currentBatch >= moreDataBatches.length) {
      return;
    }

    setLoadingMore(true);
    
    // Simulate API call với delay
    setTimeout(() => {
      const nextBatch = moreDataBatches[currentBatch];
      setData(prevData => [...prevData, ...nextBatch]);
      setCurrentBatch(prev => prev + 1);
      setLoadingMore(false);
    }, 1500);
  };

  // Component render từng item
  const renderItem = ({ item, index }: { item: NewsItem; index: number }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemNumber}>#{index + 1}</Text>
        <Text style={styles.itemTime}>{item.time}</Text>
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemAuthor}>Tác giả: {item.author}</Text>
    </View>
  );

  // Component Footer để hiển thị loading khi load more
  const renderFooter = () => {
    if (!loadingMore) return null;
    
    return (
      <View style={styles.footerContainer}>
        <ActivityIndicator size="small" color="#007AFF" />
        <Text style={styles.loadingText}>Đang tải thêm...</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        
        // Pull to Refresh
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#007AFF']} // Android
            tintColor={'#007AFF'} // iOS
            title="Đang làm mới..." // iOS
            titleColor={'#007AFF'} // iOS
          />
        }
        
        // Load More
        onEndReached={loadMore}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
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
    padding: 16,
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007AFF',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  itemTime: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    lineHeight: 22,
  },
  itemAuthor: {
    fontSize: 14,
    color: '#888888',
  },
  footerContainer: {
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666666',
  },
});

export default Exercise4Screen;