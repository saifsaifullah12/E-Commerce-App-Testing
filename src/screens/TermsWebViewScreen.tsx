import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';

const TermsWebViewScreen = ({ navigation }: any) => {
    return (
        <SafeAreaView testID="webview-screen" className="flex-1 bg-slate-900">
            <View className="px-4 py-3 flex-row items-center border-b border-slate-800">
                <TouchableOpacity testID="close-webview-button" onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Login')} className="mr-4">
                    <Text className="text-violet-400 font-bold">Close</Text>
                </TouchableOpacity>
                <Text className="text-white font-bold text-lg">Terms & Conditions</Text>
            </View>

            <WebView
                testID="terms-webview"
                source={{ uri: 'https://reactnative.dev' }}
                style={{ flex: 1, backgroundColor: 'transparent' }}
            />
        </SafeAreaView>
    );
};

export default TermsWebViewScreen;
