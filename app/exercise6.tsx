import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    SafeAreaView,
    SectionList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface ProductItem {
  id: string;
  name: string;
}

interface SectionData {
  title: string;
  data: ProductItem[];
}

const Exercise6Screen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Dữ liệu đầy đủ cho ứng dụng
  const allSectionsData: SectionData[] = [
    {
      title: 'Điện thoại',
      data: [
        { id: '1', name: 'iPhone 15 Pro' },
        { id: '2', name: 'iPhone 14' },
        { id: '3', name: 'Samsung Galaxy S24' },
        { id: '4', name: 'Samsung Galaxy Note' },
        { id: '5', name: 'Google Pixel 8' },
        { id: '6', name: 'OnePlus 12' },
        { id: '7', name: 'Xiaomi 14 Pro' },
      ],
    },
    {
      title: 'Laptop',
      data: [
        { id: '8', name: 'MacBook Pro M3' },
        { id: '9', name: 'MacBook Air' },
        { id: '10', name: 'Dell XPS 13' },
        { id: '11', name: 'Dell Inspiron' },
        { id: '12', name: 'Lenovo ThinkPad' },
        { id: '13', name: 'HP Pavilion' },
        { id: '14', name: 'Asus ZenBook' },
      ],
    },
    {
      title: 'Máy tính bảng',
      data: [
        { id: '15', name: 'iPad Pro' },
        { id: '16', name: 'iPad Air' },
        { id: '17', name: 'iPad Mini' },
        { id: '18', name: 'Samsung Galaxy Tab S9' },
        { id: '19', name: 'Samsung Galaxy Tab A' },
        { id: '20', name: 'Microsoft Surface Pro' },
        { id: '21', name: 'Microsoft Surface Go' },
      ],
    },
    {
      title: 'Đồng hồ thông minh',
      data: [
        { id: '22', name: 'Apple Watch Ultra' },
        { id: '23', name: 'Apple Watch Series 9' },
        { id: '24', name: 'Samsung Galaxy Watch 6' },
        { id: '25', name: 'Garmin Fenix 7' },
        { id: '26', name: 'Fitbit Versa 4' },
      ],
    },
    {
      title: 'Tai nghe',
      data: [
        { id: '27', name: 'AirPods Pro' },
        { id: '28', name: 'AirPods Max' },
        { id: '29', name: 'Sony WH-1000XM5' },
        { id: '30', name: 'Bose QuietComfort' },
        { id: '31', name: 'Samsung Galaxy Buds' },
      ],
    },
  ];

  // Logic tìm kiếm và lọc sections
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) {
      return allSectionsData;
    }

    const query = searchQuery.toLowerCase().trim();
    
    return allSectionsData
      .map(section => ({
        ...section,
        data: section.data.filter(item =>
          item.name.toLowerCase().includes(query)
        ),
      }))
      .filter(section => section.data.length > 0);
  }, [searchQuery]);

  // Component render section header
  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
      {searchQuery.trim() && (
        <Text style={styles.sectionCount}>
          {section.data.length} kết quả
        </Text>
      )}
    </View>
  );

  // Component render từng item
  const renderItem = ({ item }: { item: ProductItem }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>
        {highlightSearchQuery(item.name, searchQuery)}
      </Text>
    </View>
  );

  // Hàm highlight text tìm kiếm
  const highlightSearchQuery = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <Text key={index} style={styles.highlightText}>
              {part}
            </Text>
          ) : (
            <Text key={index}>{part}</Text>
          )
        )}
      </>
    );
  };

  // Component render khi không có kết quả
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={64} color="#CCCCCC" />
      <Text style={styles.emptyTitle}>Không tìm thấy kết quả</Text>
      <Text style={styles.emptySubtitle}>
        Không có sản phẩm nào khớp với từ khóa "{searchQuery}"
      </Text>
      <TouchableOpacity 
        style={styles.clearButton}
        onPress={() => setSearchQuery('')}
      >
        <Text style={styles.clearButtonText}>Xóa tìm kiếm</Text>
      </TouchableOpacity>
    </View>
  );

  // Component render separator
  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearIconContainer}
            >
              <Ionicons name="close-circle" size={20} color="#666666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results */}
      <View style={styles.resultsContainer}>
        {searchQuery.trim() && (
          <Text style={styles.resultsText}>
            {filteredSections.reduce((total, section) => total + section.data.length, 0)} kết quả cho "{searchQuery}"
          </Text>
        )}
        
        <SectionList
          sections={filteredSections}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={renderSeparator}
          stickySectionHeadersEnabled={true}
          ListEmptyComponent={searchQuery.trim() ? renderEmptyComponent : null}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // Search Bar Styles
  searchContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    paddingVertical: 4,
  },
  clearIconContainer: {
    padding: 4,
  },
  // Results Styles
  resultsContainer: {
    flex: 1,
  },
  resultsText: {
    fontSize: 14,
    color: '#666666',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  // List Styles
  listContainer: {
    paddingBottom: 20,
  },
  // Section Header Styles
  sectionHeader: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  sectionCount: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
  // Item Styles
  itemContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  itemText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '400',
  },
  highlightText: {
    backgroundColor: '#FFEB3B',
    fontWeight: '600',
  },
  // Separator
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginLeft: 16,
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  clearButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Exercise6Screen;