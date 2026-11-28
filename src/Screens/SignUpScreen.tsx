
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import CustomInput from '../Components/CustomInput';
import CustomButton from '../Components/CustomButton';

interface User {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  dob: string;
}

interface SignUpScreenProps {
  onSignUp: (user: User) => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ onSignUp }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');

  const handleSignUp = () => {
    if (!fullName || !email || !password) {
      Alert.alert('Missing Information', 'Please fill in your name, email and password.');
      return;
    }

    const newUser: User = {
      fullName,
      email,
      password,
      phone,
      dob,
    };

    onSignUp(newUser);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Join us! Create your account to get started.
        </Text>
      </View>

      <View style={styles.form}>
        <CustomInput
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />

        <CustomInput
          label="Email Address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
        />

        <CustomInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomInput
          label="Phone Number"
          placeholder="Enter your phone number"
          value={phone}
          onChangeText={setPhone}
        />

        <CustomInput
          label="Date of Birth"
          placeholder="DD/MM/YYYY"
          value={dob}
          onChangeText={setDob}
        />

        <CustomButton
          title="Create Account"
          onPress={handleSignUp}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F7F2FC',
    paddingHorizontal: 24,
    paddingVertical: 45,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 35,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#514461',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#897B99',
    lineHeight: 22,
  },
  form: {
    width: '100%',
  },
});

export default SignUpScreen;
