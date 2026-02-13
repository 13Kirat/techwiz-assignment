import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Platform,
    StyleSheet,
    TextInput,
    View
} from 'react-native';
import { theme } from '../lib/theme';
import { useResponsive } from '../utils/responsive';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onChangeText,
    placeholder = 'Search products...',
}) => {
    const responsive = useResponsive();
    const fontSize = responsive.width < 481 ? 14 : 15;
    const height = responsive.width < 481 ? 40 : 44;
    const paddingHorizontal = responsive.width < 481 ? 12 : 16;

    return (
        <View style={styles.container}>
            <View style={[styles.searchContainer, { height }]}>
                <MaterialIcons
                    name="search"
                    size={22}
                    color={theme.colors.primary}
                    style={styles.icon}
                />
                <TextInput
                    style={[styles.input, { fontSize }]}
                    placeholder={placeholder}
                    placeholderTextColor={theme.colors.secondary}
                    value={value}
                    onChangeText={onChangeText}
                    clearButtonMode="while-editing"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.white,
        borderRadius: theme.radius.xl,
        paddingHorizontal: theme.spacing.lg,
        borderWidth: 2,
        borderColor: theme.colors.border,
        ...Platform.select({
            web: {
                boxShadow: '0 4px 6px rgba(0,109,119,0.05)',
            },
            // default: theme.shadow.sm
        })
    },
    icon: {
        marginRight: theme.spacing.sm,
    },
    input: {
        flex: 1,
        color: theme.colors.primary,
        height: '100%',
        ...Platform.select({
            web: {
                outlineStyle: 'none',
            }
        })
    },
});