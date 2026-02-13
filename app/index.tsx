import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryFilter } from '../components/CategoryFilter';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { useCategoryProducts } from '../hooks/useProducts';
import { theme } from '../lib/theme';
import { Product } from '../services/productService';
import { getMaxContentWidth, useResponsive } from '../utils/responsive';
import { filterByCategory, searchProducts, sortProducts } from '../utils/searchUtils';

const ProductsListScreen: React.FC = () => {
    const router = useRouter();
    const responsive = useResponsive();
    const {
        products,
        categories,
        loading,
        error,
        activeCategory,
        setActiveCategory,
    } = useCategoryProducts();

    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'title'>('title');

    const filteredProducts = useMemo(() => {
        let result = [...products];
        result = filterByCategory(result, activeCategory);
        result = searchProducts(result, searchQuery);
        result = sortProducts(result, sortBy);
        return result;
    }, [products, activeCategory, searchQuery, sortBy]);

    const handleProductPress = (product: Product) => {
        router.push({
            pathname: '/product/[id]',
            params: { id: product.id }
        });
    };

    // Calculate grid columns based on screen size
    const numColumns = useMemo(() => {
        if (responsive.width < 481) return 1; // Mobile
        if (responsive.width < 769) return 2; // Large mobile
        if (responsive.width < 1025) return 2; // Tablet
        return responsive.width < 1280 ? 3 : 4; // Desktop
    }, [responsive.width]);

    const maxWidth = getMaxContentWidth(responsive.width);
    const contentPadding = responsive.width < 481 ? 16 : responsive.width < 769 ? 24 : 32;

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorBoundary message={error} />;
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView 
                style={styles.scrollView} 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.wrapper, { maxWidth, alignSelf: 'center', width: '100%' }]}>
                    {/* Modern Hero Section for Desktop */}
                    <View style={[styles.heroSection, { paddingHorizontal: contentPadding }]}>
                        <View style={styles.heroContent}>
                            <Text style={[
                                styles.heroTitle,
                                {
                                    fontSize: responsive.width < 769 ? 32 : 48,
                                },
                            ]}>
                                Premium Collection
                            </Text>
                            <Text style={[
                                styles.heroSubtitle,
                                {
                                    fontSize: responsive.width < 769 ? 16 : 18,
                                    maxWidth: responsive.width < 769 ? '100%' : 600,
                                }
                            ]}>
                                Discover our curated selection of high-quality products designed for your lifestyle.
                            </Text>
                        </View>
                    </View>

                {/* Search and Filter Controls */}
                <View style={[
                    styles.controlsContainer, 
                    { 
                        paddingHorizontal: contentPadding,
                        flexDirection: responsive.width < 769 ? 'column' : 'row',
                        alignItems: 'center',
                    }
                ]}>
                    <View style={{ flex: responsive.width < 769 ? undefined : 2, width: '100%' }}>
                        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
                    </View>
                    <View style={{ flex: responsive.width < 769 ? undefined : 3, width: '100%', marginLeft: responsive.width < 769 ? 0 : 24 }}>
                        <CategoryFilter
                            categories={categories}
                            activeCategory={activeCategory}
                            onSelectCategory={setActiveCategory}
                        />
                    </View>
                </View>

                {/* Results Info */}
                    <View style={[styles.resultsInfo, { paddingHorizontal: contentPadding }]}>
                        <Text style={styles.resultsText}>
                            Showing <Text style={styles.resultsCount}>{filteredProducts.length}</Text> items
                        </Text>
                    </View>

                    {/* Products Grid */}
                    <View style={[styles.gridContainer, { paddingHorizontal: contentPadding / 2 }]}>
                        {filteredProducts.length > 0 ? (
                            <View style={styles.grid}>
                                {filteredProducts.map((item) => (
                                    <View
                                        key={item.id}
                                        style={[
                                            styles.productWrapper,
                                            {
                                                width: `${100 / numColumns}%`,
                                                paddingHorizontal: contentPadding / 2,
                                            },
                                        ]}
                                    >
                                        <ProductCard
                                            product={item}
                                            onPress={() => handleProductPress(item)}
                                        />
                                    </View>
                                ))}
                            </View>
                        ) : (
                            <View style={[styles.emptyContainer, { minHeight: 300 }]}>
                                <Text style={styles.emptyText}>No products found matching your search.</Text>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProductsListScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: theme.spacing.xl,
    },
    wrapper: {
        flex: 1,
    },
    heroSection: {
        paddingVertical: theme.spacing.xxl,
    },
    heroContent: {
        marginBottom: theme.spacing.xl,
    },
    heroTitle: {
        fontWeight: '900',
        color: theme.colors.primary,
        letterSpacing: -0.5,
        marginBottom: theme.spacing.md,
    },
    heroSubtitle: {
        color: theme.colors.secondary,
        lineHeight: 28,
        fontWeight: '500',
    },
    controlsContainer: {
        gap: theme.spacing.md,
        marginBottom: theme.spacing.lg,
        zIndex: 10,
    },
    searchWrapper: {
        zIndex: 1,
    },
    filterWrapper: {
        justifyContent: 'center',
    },
    resultsInfo: {
        paddingVertical: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: theme.colors.highlight,
        marginHorizontal: theme.spacing.md,
        marginBottom: theme.spacing.md,
    },
    resultsText: {
        color: theme.colors.secondary,
        fontSize: 14,
        fontWeight: '600',
    },
    resultsCount: {
        color: theme.colors.primary,
        fontWeight: '800',
    },
    gridContainer: {
        flex: 1,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    productWrapper: {
        paddingVertical: theme.spacing.sm,
    },
    emptyContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.xxl,
    },
    emptyText: {
        fontSize: 18,
        color: theme.colors.secondary,
        textAlign: 'center',
        fontWeight: '600',
    },
});