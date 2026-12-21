
import { useEffect, useRef } from 'react';
import {
    TouchableOpacity,
    Animated,
    Easing,
} from 'react-native';

import {
    ArrowRight,
    LoaderCircle,
} from 'lucide-react-native';

import type { LucideIcon } from 'lucide-react-native';

// Button Props
type NextButtonProps = {
    icons?: LucideIcon;
    color?: string;
    backgroundColor?: string;
    size?: number;
    disabled?: boolean;
    loading?: boolean;
    position?: 'left' | 'right';
    onPress?: () => void;
};

export default function NextButton({
    icons: Icon = ArrowRight,
    color = '#FFFFFF',
    backgroundColor = '#A855F7',
    size = 24,
    disabled = false,
    loading = false,
    position = 'right',
    onPress,
}: NextButtonProps) {

    // Animation Values
    const scale = useRef(new Animated.Value(1)).current;
    const rotation = useRef(new Animated.Value(0)).current;

    // Loading Animation
    useEffect(() => {
        if (!loading) {
            rotation.setValue(0);
            return;
        }

        const animation = Animated.loop(
            Animated.timing(rotation, {
                toValue: 1,
                duration: 1000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );

        animation.start();

        return () => animation.stop();
    }, [loading, rotation]);

    // Press Animation
    const handlePressIn = () => {
        Animated.spring(scale, {
            toValue: 0.9,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            friction: 4,
            tension: 100,
            useNativeDriver: true,
        }).start();
    };

    // Rotation Animation
    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    // Button States
    const isDisabled = disabled || loading;

    return (
        <Animated.View
            className={`absolute bottom-0 z-50 m-5 ${
                position === 'left' ? 'left-0' : 'right-0'
            }`}
            style={{
                transform: [{ scale }],
            }}
        >
            <TouchableOpacity
                className="h-14 w-14 items-center justify-center rounded-full"
                style={{
                    backgroundColor: isDisabled
                        ? '#D1D5DB'
                        : backgroundColor,
                    opacity: isDisabled ? 0.7 : 1,
                }}
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={isDisabled}
                activeOpacity={0.8}
            >
                {loading ? (
                    <Animated.View style={{ transform: [{ rotate }] }}>
                        <LoaderCircle
                            size={size}
                            color="#6B7280"
                        />
                    </Animated.View>
                ) : (
                    <Icon
                        size={size}
                        color={isDisabled ? '#6B7280' : color}
                    />
                )}
            </TouchableOpacity>
        </Animated.View>
    );
}
