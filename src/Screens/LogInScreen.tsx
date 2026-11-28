
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import CustomInput from '../Components/CustomInput';
import CustomButton from '../Components/CustomButton';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onGoToSignUp: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onGoToSignUp,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert(
        'Missing Information',
        'Please enter your email and password.'
      );
      return;
    }

    onLogin(email, password);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>
          Log in to continue to your account.
        </Text>
      </View>

      <View style={styles.form}>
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

        <CustomButton
          title="Login"
          onPress={handleLogin}
        />

        <Text style={styles.footerText}>
          Don't have an account?
        </Text>

        <Text
          style={styles.signUpText}
          onPress={onGoToSignUp}
        >
          Create an Account
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F2FC',
    paddingHorizontal: 24,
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
  footerText: {
    color: '#897B99',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 14,
  },
  signUpText: {
    color: '#8B6BB1',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
  },
});

export default LoginScreen;
