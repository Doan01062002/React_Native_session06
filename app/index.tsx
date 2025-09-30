import EmployeeList from '@/components/EmployeeList'
import React from 'react'
import { View } from 'react-native'

export default function ViewHome() {
  return (
    <View style={{ flex: 1 }}>
      <EmployeeList />
    </View>
  )
}
