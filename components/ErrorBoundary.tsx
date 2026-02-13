import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../lib/theme';

interface ErrorBoundaryProps {
    message: string;
    onRetry?: () => void;
}

export const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({
    message,
    onRetry,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <MaterialIcons
                    name="error-outline"
                    size={48}
                    color={theme.colors.error}
                    style={styles.icon}
                />
                <Text style={styles.title}>Oops!</Text>
                <Text style={styles.message}>{message}</Text>
                {onRetry && (
                    <TouchableOpacity style={styles.button} onPress={onRetry}>
                        <Text style={styles.buttonText}>Try Again</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        paddingHorizontal: theme.spacing.lg,
    },
    content: {
        alignItems: 'center',
    },
    icon: {
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: theme.colors.primary,
        marginBottom: theme.spacing.sm,
    },
    message: {
        fontSize: 16,
        color: theme.colors.secondary,
        marginBottom: theme.spacing.lg,
        textAlign: 'center',
        fontWeight: '500',
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 12,
    },
    buttonText: {
        color: theme.colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
});
