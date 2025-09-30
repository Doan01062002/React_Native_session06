import React from 'react';
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

// Định nghĩa kiểu dữ liệu nhân viên
interface Employee {
  id: string;
  name: string;
}

// Dữ liệu mẫu danh sách nhân viên
const employeeData: Employee[] = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Samuel Johnson' },
  { id: '4', name: 'Emily Davis' },
  { id: '5', name: 'Michael Brown' },
  { id: '6', name: 'Sarah Wilson' },
  { id: '7', name: 'David Taylor' },
  { id: '8', name: 'James Anderson' },
  { id: '9', name: 'Mary Thomas' },
  { id: '10', name: 'Robert Lee' },
  { id: '11', name: 'Lisa Garcia' },
  { id: '12', name: 'Kevin Martinez' },
  { id: '13', name: 'Amanda Rodriguez' },
  { id: '14', name: 'Christopher Lewis' },
  { id: '15', name: 'Jennifer Walker' },
];

const EmployeeList: React.FC = () => {
  // Hàm render từng item trong danh sách
  const renderEmployee = ({ item }: { item: Employee }) => (
    <View style={styles.employeeItem}>
      <Text style={styles.employeeName}>{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <FlatList
        data={employeeData}
        renderItem={renderEmployee}
        keyExtractor={(item) => item.id}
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
    padding: 16,
  },
  employeeItem: {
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
  employeeName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '400',
  },
});

export default EmployeeList;