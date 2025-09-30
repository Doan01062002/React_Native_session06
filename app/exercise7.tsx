import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  specifications: string;
}

const Exercise7Screen = () => {
  // Dữ liệu sản phẩm ban đầu
  const initialProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 13',
      price: '$799',
      description: 'Điện thoại thông minh Apple iPhone 13.',
      specifications: 'Màn hình 6.1 inch, camera 12MP, bộ nhớ 128GB.',
    },
    {
      id: '2',
      name: 'Samsung Galaxy S21',
      price: '$999',
      description: 'Điện thoại cao cấp Samsung Galaxy S21.',
      specifications: 'Màn hình 6.2 inch, camera 64MP, bộ nhớ 128GB.',
    },
    {
      id: '3',
      name: 'MacBook Pro',
      price: '$1299',
      description: 'Máy tính xách tay Apple MacBook Pro.',
      specifications: 'Màn hình Retina 13 inch, vi xử lý M1, 256GB SSD.',
    },
    {
      id: '4',
      name: 'Dell XPS 13',
      price: '$1099',
      description: 'Laptop Dell XPS 13 với thiết kế mỏng nhẹ.',
      specifications: 'Màn hình 13 inch, vi xử lý Intel Core i7, 512GB SSD.',
    },
  ];

  // Dữ liệu bổ sung để load more
  const additionalProducts: Product[][] = [
    [
      {
        id: '5',
        name: 'iPad Pro',
        price: '$1099',
        description: 'Máy tính bảng cao cấp iPad Pro.',
        specifications: 'Màn hình 11 inch, chip M1, 256GB, hỗ trợ Apple Pencil.',
      },
      {
        id: '6',
        name: 'AirPods Pro',
        price: '$249',
        description: 'Tai nghe không dây chống ồn AirPods Pro.',
        specifications: 'Chống ồn chủ động, thời lượng pin 24 giờ, chống nước IPX4.',
      },
      {
        id: '7',
        name: 'Apple Watch Series 7',
        price: '$399',
        description: 'Đồng hồ thông minh Apple Watch Series 7.',
        specifications: 'Màn hình 41mm, GPS, theo dõi sức khỏe, chống nước.',
      },
    ],
    [
      {
        id: '8',
        name: 'Microsoft Surface Pro',
        price: '$899',
        description: 'Máy tính bảng 2-in-1 Surface Pro.',
        specifications: 'Màn hình 12.3 inch, Intel Core i5, 8GB RAM, 256GB SSD.',
      },
      {
        id: '9',
        name: 'Sony WH-1000XM4',
        price: '$349',
        description: 'Tai nghe chống ồn Sony WH-1000XM4.',
        specifications: 'Chống ồn hàng đầu, 30 giờ pin, kết nối Bluetooth 5.0.',
      },
      {
        id: '10',
        name: 'Nintendo Switch',
        price: '$299',
        description: 'Máy chơi game Nintendo Switch.',
        specifications: 'Màn hình 6.2 inch, 32GB bộ nhớ, pin 4.5-9 giờ.',
      },
    ],
  ];

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentBatch, setCurrentBatch] = useState(0);

  // Hàm xử lý Load More
  const loadMoreProducts = useCallback(() => {
    if (loadingMore || currentBatch >= additionalProducts.length) {
      return;
    }

    setLoadingMore(true);
    
    // Simulate API call với delay
    setTimeout(() => {
      const nextBatch = additionalProducts[currentBatch];
      setProducts(prevProducts => [...prevProducts, ...nextBatch]);
      setCurrentBatch(prev => prev + 1);
      setLoadingMore(false);
    }, 1500);
  }, [loadingMore, currentBatch]);

  // Component render header
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
      <Text style={styles.headerSubtitle}>Số lượng sản phẩm: {products.length}</Text>
    </View>
  );

  // Component render từng sản phẩm
  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <View style={styles.productHeader}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
      <Text style={styles.productDescription}>{item.description}</Text>
      <Text style={styles.productSpecifications}>{item.specifications}</Text>
    </View>
  );

  // Component footer để hiển thị loading
  const renderFooter = () => {
    if (!loadingMore) {
      return null;
    }
    
    return (
      <View style={styles.footerContainer}>
        <ActivityIndicator size="small" color="#4CAF50" />
        <Text style={styles.loadingText}>Đang tải thêm sản phẩm...</Text>
      </View>
    );
  };

  // Component separator
  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ItemSeparatorComponent={renderSeparator}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        
        // Load More configuration
        onEndReached={loadMoreProducts}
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
  // Product Card Styles
  productCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
    marginRight: 12,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  productDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    lineHeight: 20,
  },
  productSpecifications: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 18,
    fontStyle: 'italic',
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
  // Separator
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
  },
});

export default Exercise7Screen;