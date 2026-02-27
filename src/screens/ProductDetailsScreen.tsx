import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { mockProducts } from '../utils/mockData';

const ProductDetailsScreen = ({ route, navigation }: any) => {
    const { productId } = route.params;
    const product = mockProducts.find(p => p.id === productId);
    const [addedToCart, setAddedToCart] = useState(false);

    if (!product) {
        return (
            <View className="flex-1 bg-slate-900 justify-center items-center">
                <Text className="text-white">Product not found</Text>
            </View>
        );
    }

    const handleAddToCart = () => {
        // Simulate adding to cart
        setAddedToCart(true);
        setTimeout(() => {
            navigation.navigate('Cart');
        }, 500);
    };

    return (
        <SafeAreaView testID="product-details-screen" className="flex-1 bg-slate-900">
            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <View className="bg-slate-800 rounded-3xl p-8 items-center justify-center mb-8 border border-slate-700 h-64">
                    <Text className="text-8xl">{product.image}</Text>
                </View>

                <Text testID="product-title" className="text-3xl font-bold text-white mb-2">{product.name}</Text>
                <Text testID="product-price" className="text-2xl font-semibold text-violet-400 mb-6">{product.price}</Text>

                <Text className="text-slate-300 text-lg leading-relaxed mb-12">
                    {product.description}
                </Text>

                <TouchableOpacity
                    testID="add-to-cart-button"
                    onPress={handleAddToCart}
                    className={`py-4 rounded-xl items-center shadow-lg ${addedToCart ? 'bg-green-600 shadow-green-900/50' : 'bg-violet-600 shadow-violet-900/50 active:bg-violet-700'
                        }`}
                >
                    <Text className="text-white font-bold text-lg">
                        {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProductDetailsScreen;
