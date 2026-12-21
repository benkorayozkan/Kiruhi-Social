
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
   backgroundColor = '#3B82F6',
    size = 24,
    disabled = false,
    loading = false,
    position = 'right',
    onPress,
}: NextButtonProps) {

    const scale = useRef(new Animated.Value(1)).current;
    const rotation = useRef(new Animated.Value(0)).current;

    const isDisabled = disabled || loading;

    // Loading Animation
    useEffect(() => {
        if (!loading) {
            rotation.stopAnimation();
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

        return () => {
            animation.stop();
        };
    }, [loading, rotation]);

    // Reset Scale
    useEffect(() => {
        if (isDisabled) {
            Animated.spring(scale, {
                toValue: 1,
                useNativeDriver: true,
            }).start();
        }
    }, [isDisabled, scale]);

    // Press Animation
    const handlePressIn = () => {
        if (isDisabled) return;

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

    // Rotation
    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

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
