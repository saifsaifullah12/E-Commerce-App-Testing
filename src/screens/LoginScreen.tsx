import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

const LoginScreen = ({ navigation }: any) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        if (username === 'testuser' && password === 'password123') {
            setError('');
            navigation.replace('ProductList');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-900 justify-center px-6">
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 justify-center">
                <View testID="login-screen" className="bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
                    <Text className="text-3xl font-bold text-white mb-2 text-center">Welcome Back</Text>
                    <Text className="text-slate-400 text-center mb-8">Sign in to continue</Text>

                    {error ? (
                        <Text testID="login-error" className="text-red-400 text-center mb-4 bg-red-900/50 py-2 rounded-lg border border-red-500/50">
                            {error}
                        </Text>
                    ) : null}

                    <View className="mb-4">
                        <Text className="text-slate-300 font-medium mb-2 ml-1">Username</Text>
                        <TextInput
                            testID="username-input"
                            value={username}
                            onChangeText={setUsername}
                            placeholder="Enter username"
                            placeholderTextColor="#64748b"
                            className="bg-slate-900 text-white px-4 py-3 rounded-xl border border-slate-600 focus:border-violet-500"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                    </View>

                    <View className="mb-6">
                        <Text className="text-slate-300 font-medium mb-2 ml-1">Password</Text>
                        <TextInput
                            testID="password-input"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter password"
                            placeholderTextColor="#64748b"
                            className="bg-slate-900 text-white px-4 py-3 rounded-xl border border-slate-600 focus:border-violet-500"
                            secureTextEntry
                        />
                    </View>

                    <TouchableOpacity
                        testID="login-button"
                        onPress={handleLogin}
                        className="bg-violet-600 py-4 rounded-xl items-center active:bg-violet-700 shadow-md shadow-violet-900/50"
                    >
                        <Text className="text-white font-semibold text-lg">Login</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;
