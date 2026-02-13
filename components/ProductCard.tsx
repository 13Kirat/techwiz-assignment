import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { theme } from '../lib/theme';
import { Product } from '../services/productService';
import { useResponsive } from '../utils/responsive';

interface ProductCardProps {
    product: Product;
    onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    product,
    onPress,
}) => {
    const responsive = useResponsive();

    // Responsive sizing
    const cardHeight = responsive.width < 481 ? 280 : responsive.width < 769 ? 320 : 380;
    const imageHeight = responsive.width < 481 ? 140 : responsive.width < 769 ? 180 : 220;
    const titleFontSize = responsive.width < 481 ? 14 : responsive.width < 769 ? 16 : 18;
    const priceFontSize = responsive.width < 481 ? 16 : 20;
    const padding = responsive.width < 481 ? 12 : theme.spacing.lg;

    return (
        <TouchableOpacity
            style={[styles.card, { height: cardHeight }]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={[styles.imageContainer, { height: imageHeight }]}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.image}
                    contentFit="contain"
                />
            </View>

            <View style={[styles.content, { padding }]}>
                <View style={styles.categoryContainer}>
                    <Text style={[styles.category, { fontSize: responsive.width < 481 ? 10 : 12 }]}>
                        {product.category.toUpperCase()}
                    </Text>
                </View>

                <Text style={[styles.title, { fontSize: titleFontSize }]} numberOfLines={2}>
                    {product.title}
                </Text>

                <View style={styles.footer}>
                    <Text style={[styles.price, { fontSize: priceFontSize }]}>
                        ${product.price.toFixed(2)}
                    </Text>
                    {product.rating && (
                        <View style={styles.ratingContainer}>
                            <MaterialIcons
                                name="star"
                                size={responsive.width < 481 ? 14 : 16}
                                color={theme.colors.accent}
                            />
                            <Text style={[
                                styles.rating,
                                { fontSize: responsive.width < 481 ? 12 : 14 },
                            ]}>
                                {product.rating.rate.toFixed(1)}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.radius.xl,
        marginBottom: theme.spacing.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
            // default: theme.shadow.md
        })
    },
    imageContainer: {
        width: '100%',
        backgroundColor: theme.colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.md,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    content: {
        flex: 1,
        backgroundColor: theme.colors.white,
    },
    title: {
        fontWeight: '700',
        color: theme.colors.primary,
        marginBottom: theme.spacing.sm,
        lineHeight: 22,
    },
    categoryContainer: {
        marginBottom: theme.spacing.xs,
    },
    category: {
        color: theme.colors.secondary,
        fontWeight: '700',
        letterSpacing: 1,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
    },
    price: {
        fontWeight: '800',
        color: theme.colors.accent,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: theme.colors.background,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: 4,
        borderRadius: theme.radius.md,
    },
    rating: {
        fontWeight: '700',
        color: theme.colors.primary,
    },
});