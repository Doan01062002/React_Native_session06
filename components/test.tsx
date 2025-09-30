import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

let baseData: Weather[] = [
    {id: "1", name:"Sài Gòn", temp:"30°C"},
    {id: "2", name:"Hà Nội", temp:"28°C"},
    {id: "3", name:"Đà Nẵng", temp:"29°C"},
];

interface Weather {
    id: string;
    name: string;
    temp: string;
}

export default function Test() {
    const [data, setData] = React.useState(baseData);
    const [isRefreshing, setIsRefreshing] = React.useState(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);
    const [hasMore, setHasMore] = React.useState(true);

    // ListHeaderComponent
    const ListHeader = () => (
        <View style={styles.headerFooter}>
            <Text style={styles.headerText}>Thông tin thời tiết thành phố</Text>
        </View>
    );

    // RenderItem
    const renderItem = ({item}: {item: Weather}) =>{
        return (
            <View style={styles.item}>
                <Text style={styles.cityName}>{item.name}</Text>
                <Text style={styles.cityTemp}>{item.temp}</Text>
            </View>
        )
    }

    // Bài học 4: ListFooterComponent (Dùng cho Loading More)
  const ListFooter = () => {
    if (!isLoadingMore) return null; // Chỉ hiển thị khi đang tải thêm
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#007bff" />
        <Text style={styles.loadingText}>Đang tải thêm thành phố...</Text>
      </View>
    );
  };

  // ListEmptyComponent
  const EmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Không có dữ liệu thời tiết.</Text>
    </View>
  );

   // --- Logic Xử lý Sự kiện ---
  
  // Bài học 5: Pull to Refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    // Giả lập gọi API làm mới: Đặt lại về dữ liệu ban đầu
    setTimeout(() => {
        setData(baseData);
        setHasMore(true); // Sau khi refresh thì lại có thể tải thêm
        setIsRefreshing(false);
    }, 1500); // 1.5 giây
  };
  
  // Bài học 5: Load More
  const handleLoadMore = () => {
    if (isLoadingMore || !hasMore) return; // Không tải nếu đang tải hoặc hết dữ liệu

    setIsLoadingMore(true);
    // Giả lập gọi API tải thêm
    setTimeout(() => {
        const newItems: Weather[]= [];
        let startIndex = data.length + 1;
        // Thêm 3 mục mới
        for (let i = 0; i < 3; i++) {
            newItems.push({ 
                id: (startIndex + i).toString(), 
                name: `Thành phố mới ${startIndex + i}`, 
                temp: `${20 + i}°C` 
            });
        }
        
        setData(prevData => [...prevData, ...newItems]);
        
        // Giả sử sau 6 mục tổng cộng thì hết dữ liệu
        if (data.length + newItems.length >= 6) {
            setHasMore(false);
        }
        setIsLoadingMore(false);
    }, 2000); // 2 giây
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id} // Bài học 2: KeyExtractor
        
        ListHeaderComponent={ListHeader} // Bài học 4: Header
        ListFooterComponent={ListFooter} // Bài học 4: Footer
        ListEmptyComponent={EmptyList}   // Bài học 3: Empty Component
        
        refreshing={isRefreshing}        // Bài học 5: Trạng thái Refresh
        onRefresh={handleRefresh}        // Bài học 5: Xử lý Refresh
        
        onEndReached={handleLoadMore}    // Bài học 5: Xử lý Load More
        onEndReachedThreshold={0.5}      // Kích hoạt khi cuộn đến 50% cuối
        
        // Thêm đường kẻ phân cách
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      
      {/* Nút để test ListEmptyComponent */}
      <TouchableOpacity 
          style={styles.clearButton} 
          onPress={() => setData([])}
      >
          <Text style={styles.clearButtonText}>Xóa Hết Dữ Liệu</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  headerFooter: { padding: 15, backgroundColor: '#4CAF50' },
  headerText: { fontSize: 18, fontWeight: 'bold', color: 'white', textAlign: 'center' },
  item: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    backgroundColor: 'white' 
  },
  cityName: { fontSize: 16, fontWeight: '600', color: '#333' },
  cityTemp: { fontSize: 16, color: '#007bff' },
  separator: { height: 1, backgroundColor: '#e0e0e0' },
  emptyContainer: { alignItems: 'center', padding: 50 },
  emptyText: { fontSize: 16, color: '#999', textAlign: 'center' },
  loadingContainer: { 
    paddingVertical: 20, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  loadingText: { marginLeft: 10, color: '#333' },
  clearButton: { 
    backgroundColor: '#FF6347', 
    padding: 15, 
    alignItems: 'center' 
  },
  clearButtonText: { color: 'white', fontWeight: 'bold' }
});