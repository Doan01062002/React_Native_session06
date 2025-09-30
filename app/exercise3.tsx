import React, { useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ProductItem {
  id: string;
  name: string;
  price: string;
}

const Exercise3Screen = () => {
  // Dữ liệu ban đầu
  const initialData: ProductItem[] = [
    { id: '1', name: 'iPhone 15 Pro', price: '$999' },
    { id: '2', name: 'Samsung Galaxy S24', price: '$899' },
    { id: '3', name: 'Google Pixel 8', price: '$699' },
    { id: '4', name: 'OnePlus 12', price: '$799' },
    { id: '5', name: 'Xiaomi 14 Pro', price: '$649' },
  ];

  // Dữ liệu bổ sung để load thêm
  const moreData: ProductItem[] = [
    { id: '6', name: 'Huawei P60 Pro', price: '$749' },
    { id: '7', name: 'Sony Xperia 1 V', price: '$1199' },
    { id: '8', name: 'Nothing Phone (2)', price: '$599' },
    { id: '9', name: 'Asus ROG Phone 8', price: '$899' },
    { id: '10', name: 'Realme GT 5 Pro', price: '$549' },
  ];

  const [data, setData] = useState<ProductItem[]>(initialData);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const loadMore = () => {
    setIsLoadingMore(true);
    
    // Simulate loading delay
    setTimeout(() => {
      setData(prevData => [...prevData, ...moreData]);
      setIsLoadingMore(false);
    }, 1000);
  };

  const reset = () => {
    setData(initialData);
    setIsLoadingMore(false);
  };

  // Header Component
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
      <Text style={styles.headerSubtitle}>Khám phá những sản phẩm hot nhất</Text>
    </View>
  );

  // Footer Component
  const renderFooter = () => (
    <View style={styles.footerContainer}>
      {data.length === initialData.length ? (
        <TouchableOpacity 
          style={styles.loadMoreButton} 
          onPress={loadMore}
          disabled={isLoadingMore}
        >
          <Text style={styles.loadMoreText}>
            {isLoadingMore ? 'Đang tải...' : 'Tải thêm'}
          </Text>
        </TouchableOpacity>
      ) : (
        <View>
          <Text style={styles.footerText}>
            Đã hiển thị tất cả {data.length} sản phẩm
          </Text>
          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetButtonText}>Đặt lại</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  // Item Component
  const renderItem = ({ item, index }: { item: ProductItem; index: number }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemIndex}>
        <Text style={styles.indexText}>{index + 1}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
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
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    textAlign: 'center',
  },
  // Item Styles
  itemContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  itemIndex: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  indexText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  // Footer Styles
  footerContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    alignItems: 'center',
  },
  loadMoreButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 6,
    minWidth: 120,
    alignItems: 'center',
  },
  loadMoreText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 12,
  },
  resetButton: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 4,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default Exercise3Screen;