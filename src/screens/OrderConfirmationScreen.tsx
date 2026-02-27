import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity } from 'react-native';

const OrderConfirmationScreen = ({ navigation }: any) => {
    return (
        <SafeAreaView testID="order-confirmation-screen" className="flex-1 bg-slate-900 justify-center items-center px-6">
            <View className="bg-slate-800 p-8 rounded-3xl items-center border border-slate-700 shadow-xl w-full">
                <View className="w-24 h-24 bg-green-500/20 rounded-full justify-center items-center mb-6">
                    <Text className="text-5xl">🎉</Text>
                </View>

                <Text testID="order-success-text" className="text-3xl font-bold text-white mb-2 text-center">
                    Order Confirmed!
                </Text>
                <Text className="text-slate-400 text-center mb-8 px-4 leading-relaxed">
                    Your order #ORD-12345 has been placed successfully. We'll send you a tracking link soon.
                </Text>

                <TouchableOpacity
                    testID="continue-shopping-button"
                    onPress={() => navigation.popToTop()}
                    className="bg-violet-600 px-8 py-4 rounded-xl shadow-lg shadow-violet-900/50 active:bg-violet-700 w-full"
                >
                    <Text className="text-white font-bold text-center text-lg">Continue Shopping</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default OrderConfirmationScreen;
