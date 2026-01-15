import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  const [phone, setPhone] = useState('');

  const isActive = phone.length > 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <Text style={styles.label}>Nhập số điện thoại</Text>
      <Text style={styles.desc}>
        Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại OneHousing Pro
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại của bạn"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      <TouchableOpacity
        style={[styles.button, isActive && styles.buttonActive]}
        disabled={!isActive}
      >
        <Text
          style={[
            styles.buttonText,
            isActive && styles.buttonTextActive,
          ]}
        >
          Tiếp tục
        </Text>
      </TouchableOpacity>
    </View>
  );
}
 const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
  fontSize: 22,
  fontWeight: '600',
  textAlign: 'center',
  marginBottom: 30,
  marginTop: 50,   // ✅ DÒNG QUAN TRỌNG
},


  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },

  desc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },

  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
    marginBottom: 30,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',

    // ✅ BÓNG
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  buttonActive: {
    backgroundColor: '#111',
    elevation: 4,
    shadowOpacity: 0.25,
  },

  buttonText: {
    color: '#999',
    fontSize: 16,
    fontWeight: '600',
  },

  buttonTextActive: {
    color: '#fff',
  },
});
