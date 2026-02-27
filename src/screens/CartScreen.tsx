import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { mockProducts } from '../utils/mockData';

const CartScreen = ({ navigation }: any) => {
    // For simplicity, we just assume the first product is in the cart
    const cartItems = [mockProducts[0]];

    const handleCheckout = () => {
        navigation.replace('OrderConfirmation');
    };

    return (
        <SafeAreaView testID="cart-screen" className="flex-1 bg-slate-900">
            <View className="px-6 py-4 border-b border-slate-800">
                <Text className="text-2xl font-bold text-white">Your Cart</Text>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1 }}>
                {cartItems.map((item) => (
                    <View key={item.id} className="bg-slate-800 p-4 mb-4 rounded-xl flex-row items-center border border-slate-700">
                        <View className="w-16 h-16 bg-slate-700 rounded-lg justify-center items-center mr-4">
                            <Text className="text-3xl">{item.image}</Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-white font-bold text-lg">{item.name}</Text>
                            <Text className="text-violet-400 font-semibold">{item.price}</Text>
                        </View>
                        <Text className="text-slate-400">Qty: 1</Text>
                    </View>
                ))}

                <View className="flex-1 justify-end mt-8">
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-slate-400 text-lg">Subtotal</Text>
                        <Text className="text-white text-lg font-semibold">{cartItems[0].price}</Text>
                    </View>
                    <View className="flex-row justify-between mb-6">
                        <Text className="text-slate-400 text-lg">Shipping</Text>
                        <Text className="text-white text-lg font-semibold">Free</Text>
                    </View>
                    <View className="flex-row justify-between border-t border-slate-700 pt-4 mb-8">
                        <Text className="text-white text-xl font-bold">Total</Text>
                        <Text className="text-violet-400 text-xl font-bold">{cartItems[0].price}</Text>
                    </View>

                    <TouchableOpacity
                        testID="checkout-button"
                        onPress={handleCheckout}
                        className="bg-violet-600 py-4 rounded-xl items-center active:bg-violet-700 shadow-md shadow-violet-900/50"
                    >
                        <Text className="text-white font-bold text-lg">Checkout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CartScreen;
