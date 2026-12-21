
import { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';

type BarProps = {
    level?: number;
    leftText?: string;
    rightText?: string;
    color?: string;
    hidden?: boolean;
    size?: number;
};

export default function Bar({
    level = 0,
    leftText,
    rightText,
    color = '#84cc16',
    hidden = false,
    size = 32,
}: BarProps) {

    const progress = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(progress, {
            toValue: Math.min(100, Math.max(0, level)),
            duration: 800,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
    }, [level, progress]);

    const width = progress.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <View
            style={{ height: size }}
            className="border border-lime-500 rounded-lg overflow-hidden justify-center"
        >

            {/* Animated Progress Background */}
            <Animated.View
                style={{
                    width,
                    backgroundColor: color,
                }}
                className="absolute left-0 top-0 bottom-0"
            />

            {/* Bar Content */}
            <View className="flex-row justify-between items-center px-2">

                <Text className="text-white text-xs">
                    {leftText}
                </Text>

                {!hidden && (
                    <Text className="text-white text-xs">
                        {rightText}
                    </Text>
                )}

            </View>

        </View>
    );
}
