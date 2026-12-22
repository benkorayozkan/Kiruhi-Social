import { TextInput, View, Text } from 'react-native';
import type { ReactNode } from 'react';

type InputProps = {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric';
    leftElement?: ReactNode;
    rightElement?: ReactNode;
};

export default function Input({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    leftElement,
    rightElement,
}: InputProps) {
    return (
        <View className="gap-2 flex-1">
            {label && (
                <Text className="text-black font-semibold">
                    {label}
                </Text>
            )}

            <View className="flex-row items-center border border-gray-300 rounded-xl px-3">
                {leftElement}

                <TextInput
                    className="flex-1 py-3 px-2 text-black"
                    placeholder={placeholder}
                    placeholderTextColor="#9CA3AF"
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                />

                {rightElement}
            </View>
        </View>
    );
}