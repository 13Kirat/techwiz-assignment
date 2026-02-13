import React from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity
} from 'react-native';
import { theme } from '../lib/theme';
import { useResponsive } from '../utils/responsive';

interface CategoryFilterProps {
    categories: string[];
    activeCategory: string | null;
    onSelectCategory: (category: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
    categories,
    activeCategory,
    onSelectCategory,
}) => {
    const responsive = useResponsive();
    const fontSize = responsive.width < 481 ? 12 : 13;
    const paddingHorizontal = responsive.width < 481 ? 10 : 12;
    const paddingVertical = responsive.width < 481 ? 6 : 8;

    return (
        <ScrollView
            style={styles.container}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
        >
            <TouchableOpacity
                style={[
                    styles.categoryButton,
                    activeCategory === null && styles.activeButton,
                    {
                        paddingHorizontal,
                        paddingVertical,
                    },
                ]}
                onPress={() => onSelectCategory(null)}
            >
                <Text
                    style={[
                        styles.categoryText,
                        activeCategory === null && styles.activeText,
                        { fontSize },
                    ]}
                >
                    All Items
                </Text>
            </TouchableOpacity>

            {categories.map((category) => (
                <TouchableOpacity
                    key={category}
                    style={[
                        styles.categoryButton,
                        activeCategory === category && styles.activeButton,
                        {
                            paddingHorizontal,
                            paddingVertical,
                        },
                    ]}
                    onPress={() => onSelectCategory(category)}
                >
                    <Text
                        style={[
                            styles.categoryText,
                            activeCategory === category && styles.activeText,
                            { fontSize },
                        ]}
                    >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: theme.spacing.md,
    },
    scrollContent: {
        paddingHorizontal: theme.spacing.md,
        paddingRight: theme.spacing.xl,
    },
    categoryButton: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.radius.xl,
        marginRight: theme.spacing.md,
        borderWidth: 2,
        borderColor: 'transparent',
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
            // default: theme.shadow.sm
        })
    },
    activeButton: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    categoryText: {
        color: theme.colors.primary,
        fontWeight: '700',
    },
    activeText: {
        color: theme.colors.white,
    },
});