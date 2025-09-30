import React, { useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface DataItem {
  id: string;
  name: string;
}

const Exercise2Screen = () => {
  const [data, setData] = useState<DataItem[]>([]);

  // Dữ liệu mẫu để thêm vào
  const sampleData: DataItem[] = [
    { id: '1', name: 'HTML, CSS, JavaScript' },
    { id: '2', name: 'Python' },
    { id: '3', name: 'React.js' },
    { id: '4', name: 'Node.js' },
    { id: '5', name: 'React Native' },
  ];

  const addData = () => {
    setData(sampleData);
  };

  const clearData = () => {
    setData([]);
  };

  // Component hiển thị khi danh sách trống
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <TouchableOpacity style={styles.addButton} onPress={addData}>
        <Text style={styles.addButtonText}>THÊM DỮ LIỆU</Text>
      </TouchableOpacity>
      <Text style={styles.emptyText}>Không có dữ liệu</Text>
    </View>
  );

  // Component render từng item
  const renderItem = ({ item }: { item: DataItem }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={data.length === 0 ? styles.emptyListContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      {data.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={clearData}>
          <Text style={styles.clearButtonText}>XÓA DỮ LIỆU</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  listContainer: {
    padding: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 4,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  emptyText: {
    fontSize: 16,
    color: '#9E9E9E',
    textAlign: 'center',
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    padding: 16,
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
  },
  itemText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '400',
  },
  clearButton: {
    backgroundColor: '#F44336',
    margin: 16,
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default Exercise2Screen;