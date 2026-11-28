
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
} from 'react-native';

import SignUpScreen from './src/Screens/SignUpScreen';
import LoginScreen from './src/Screens/LogInScreen';

interface User {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  dob: string;
}

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>('signup');

  // Register a new user
  const handleSignUp = (newUser: User) => {
    setUsers((previousUsers) => [...previousUsers, newUser]);

    Alert.alert(
      'Registration Successful',
      'Your account has been created successfully.'
    );

    setCurrentScreen('login');
  };

  // Verify login credentials
  const handleLogin = (email: string, password: string) => {
    const foundUser = users.find(
      (user) =>
        user.email === email && user.password === password
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Login Failed', 'User not found');
    }
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'signup' ? (
        <SignUpScreen onSignUp={handleSignUp} />
      ) : (
        <LoginScreen
          onLogin={handleLogin}
          onGoToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
