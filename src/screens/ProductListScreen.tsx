import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { mockProducts } from '../utils/mockData';

const ProductListScreen = ({ navigation }: any) => {
    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            testID={`product-item-${item.id}`}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
            className="bg-slate-800 p-4 mb-4 rounded-xl border border-slate-700 flex-row items-center"
        >
            <View className="w-16 h-16 bg-slate-700 rounded-lg justify-center items-center mr-4">
                <Text className="text-3xl">{item.image}</Text>
            </View>
            <View className="flex-1 justify-center">
                <Text className="text-white font-bold text-lg mb-1">{item.name}</Text>
                <Text className="text-violet-400 font-semibold">{item.price}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView testID="product-list-screen" className="flex-1 bg-slate-900">
            <View className="px-6 py-4 flex-row justify-between items-center bg-slate-800 border-b border-slate-700">
                <Text className="text-2xl font-bold text-white">Products</Text>
                <View className="flex-row items-center">
                    <TouchableOpacity testID="logout-button" onPress={() => navigation.replace('Login')} className="mr-4">
                        <Text className="text-red-400 font-semibold text-lg">Logout</Text>
                    </TouchableOpacity>
                    <TouchableOpacity testID="view-cart-button" onPress={() => navigation.navigate('Cart')}>
                        <Text className="text-violet-400 font-semibold text-lg">Cart</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <FlatList
                testID="product-list"
                data={mockProducts}
                renderItem={renderItem}
                keyExtractor={(item: any) => String(item.id)}
                contentContainerStyle={{ padding: 24 }}
            />
        </SafeAreaView>
    );
};

export default ProductListScreen;
