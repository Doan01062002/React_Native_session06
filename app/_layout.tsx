import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: '#ffffff',
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
        },
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
        headerTintColor: '#333',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bài 1',
          headerTitle: 'Danh sách nhân viên - FlatList',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'list' : 'list-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise2"
        options={{
          title: 'Bài 2',
          headerTitle: 'Danh sách trống - ListEmptyComponent',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'list-circle' : 'list-circle-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise3"
        options={{
          title: 'Bài 3',
          headerTitle: 'Header & Footer - FlatList',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'layers' : 'layers-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise4"
        options={{
          title: 'Bài 4',
          headerTitle: 'Pull to Refresh & Load More',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'refresh' : 'refresh-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise5"
        options={{
          title: 'Bài 5',
          headerTitle: 'SectionList - Danh sách phân loại',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'apps' : 'apps-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise6"
        options={{
          title: 'Bài 6',
          headerTitle: 'SectionList + Tìm kiếm',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'search' : 'search-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise7"
        options={{
          title: 'Bài 7',
          headerTitle: 'Quản lý sản phẩm - ListHeader',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'storefront' : 'storefront-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="exercise8"
        options={{
          title: 'Bài 8',
          headerTitle: 'Quản lý Blog - ListHeader',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'newspaper' : 'newspaper-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}
