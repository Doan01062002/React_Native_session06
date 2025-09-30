import React from 'react';
import {
    SafeAreaView,
    SectionList,
    StyleSheet,
    Text,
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

const Exercise5Screen = () => {
  // Cấu trúc dữ liệu cho SectionList
  const sectionsData: SectionData[] = [
    {
      title: 'Điện thoại',
      data: [
        { id: '1', name: 'iPhone' },
        { id: '2', name: 'Samsung Galaxy' },
        { id: '3', name: 'Google Pixel' },
      ],
    },
    {
      title: 'Laptop',
      data: [
        { id: '4', name: 'MacBook Pro' },
        { id: '5', name: 'Dell XPS' },
        { id: '6', name: 'Lenovo ThinkPad' },
      ],
    },
    {
      title: 'Máy tính bảng',
      data: [
        { id: '7', name: 'iPad Pro' },
        { id: '8', name: 'Samsung Galaxy Tab' },
        { id: '9', name: 'Microsoft Surface' },
      ],
    },
  ];

  // Component render section header
  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );

  // Component render từng item
  const renderItem = ({ item }: { item: ProductItem }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item.name}</Text>
    </View>
  );

  // Component render separator giữa các items
  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      <SectionList
        sections={sectionsData}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={renderSeparator}
        stickySectionHeadersEnabled={true}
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
  // Section Header Styles
  sectionHeader: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#CCCCCC',
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Item Styles
  itemContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginHorizontal: 0,
  },
  itemText: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '400',
  },
  // Separator
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginLeft: 16,
  },
});

export default Exercise5Screen;