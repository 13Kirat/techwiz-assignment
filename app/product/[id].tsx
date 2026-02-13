import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { theme } from '../../lib/theme';
import { Product, productService } from '../../services/productService';
import { getMaxContentWidth, useResponsive } from '../../utils/responsive';

const ProductDetailScreen: React.FC = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const responsive = useResponsive();
    const productId = Array.isArray(id) ? id[0] : id;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const isDesktop = responsive.width >= 1024;

    useEffect(() => {
        if (productId) {
            fetchProduct();
        }
    }, [productId]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await productService.fetchProductById(Number(productId));
            setProduct(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    const maxWidth = getMaxContentWidth(responsive.width);
    const contentPadding = responsive.width < 481 ? 16 : responsive.width < 1024 ? 24 : 40;

    if (loading) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    if (error || !product) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <MaterialIcons name="arrow-back" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <ErrorBoundary message={error || 'Product not found'} onRetry={fetchProduct} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={[styles.wrapper, { maxWidth, alignSelf: 'center', width: '100%' }]}>
                {/* Header Bar */}
                <View style={[styles.headerBar, { paddingHorizontal: contentPadding }]}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.replace('/')}
                    >
                        <MaterialIcons name="arrow-back" size={24} color={theme.colors.primary} />
                        <Text style={styles.backText}>Back to Catalog</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.content}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[styles.scrollContent, { paddingHorizontal: contentPadding }]}
                >
                    <View style={[
                        styles.mainLayout,
                        { flexDirection: isDesktop ? 'row' : 'column' }
                    ]}>
                        {/* Left Column: Image */}
                        <View style={[
                            styles.imageColumn,
                            { width: isDesktop ? '50%' : '100%', paddingRight: isDesktop ? 40 : 0 }
                        ]}>
                            <View style={styles.imageCard}>
                                <Image
                                    source={{ uri: product.image }}
                                    style={styles.image}
                                    contentFit="contain"
                                />
                            </View>
                        </View>

                        {/* Right Column: Details */}
                        <View style={[
                            styles.detailsColumn,
                            { width: isDesktop ? '50%' : '100%', marginTop: isDesktop ? 0 : 32 }
                        ]}>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{product.category.toUpperCase()}</Text>
                            </View>

                            <Text style={[
                                styles.title,
                                { fontSize: isDesktop ? 40 : 28 }
                            ]}>
                                {product.title}
                            </Text>

                            {/* Rating */}
                            {product.rating && (
                                <View style={styles.ratingRow}>
                                    <View style={styles.stars}>
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <MaterialIcons
                                                key={s}
                                                name={s <= Math.round(product?.rating?.rate) ? "star" : "star-outline"}
                                                size={20}
                                                color={theme.colors.accent}
                                            />
                                        ))}
                                    </View>
                                    <Text style={styles.ratingText}>
                                        {product.rating.rate} ({product.rating.count} reviews)
                                    </Text>
                                </View>
                            )}

                            <View style={styles.priceContainer}>
                                <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>About this item</Text>
                                <Text style={styles.description}>
                                    {product.description}
                                </Text>
                            </View>

                            <View style={styles.actionSection}>
                                <TouchableOpacity style={styles.primaryButton}>
                                    <MaterialIcons name="shopping-bag" size={24} color={theme.colors.white} />
                                    <Text style={styles.primaryButtonText}>Add to Cart</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.secondaryButton}>
                                    <MaterialIcons name="favorite-border" size={24} color={theme.colors.primary} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    wrapper: {
        flex: 1,
    },
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    backText: {
        color: theme.colors.primary,
        fontWeight: '700',
        fontSize: 16,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 60,
    },
    mainLayout: {
        alignItems: 'flex-start',
    },
    imageColumn: {},
    imageCard: {
        backgroundColor: theme.colors.white,
        borderRadius: 24,
        padding: 40,
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        ...theme.shadow.lg,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    detailsColumn: {},
    badge: {
        backgroundColor: theme.colors.highlight,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 16,
    },
    badgeText: {
        color: theme.colors.primary,
        fontWeight: '800',
        fontSize: 12,
        letterSpacing: 1,
    },
    title: {
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        lineHeight: 38,
        marginBottom: 16,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 24,
    },
    stars: {
        flexDirection: 'row',
        gap: 2,
    },
    ratingText: {
        color: theme.colors.secondary,
        fontWeight: '600',
        fontSize: 14,
    },
    priceContainer: {
        marginBottom: 32,
    },
    price: {
        fontSize: 48,
        fontWeight: '900',
        color: theme.colors.accent,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.secondary,
        opacity: 0.2,
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: theme.colors.primary,
        marginBottom: 16,
    },
    description: {
        fontSize: 18,
        color: theme.colors.secondary,
        lineHeight: 28,
        fontWeight: '500',
    },
    actionSection: {
        flexDirection: 'row',
        gap: 16,
    },
    primaryButton: {
        backgroundColor: theme.colors.primary,
        flex: 1,
        height: 60,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        ...Platform.select({
            web: {
                cursor: 'pointer',
                transition: 'transform 0.2s',
                ':hover': {
                    transform: 'translateY(-2px)',
                }
            }
        })
    },
    primaryButtonText: {
        color: theme.colors.white,
        fontSize: 18,
        fontWeight: '800',
    },
    secondaryButton: {
        width: 60,
        height: 60,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            web: {
                cursor: 'pointer',
            }
        })
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
});