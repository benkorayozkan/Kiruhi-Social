import { TextInput, View, Text, Pressable } from 'react-native';
import type { ReactNode } from 'react';

type InputProps = {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric';
    rightElement?: ReactNode;
};

export default function Input({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    keyboardType = 'default',
    rightElement,
}: InputProps) {
    return (
        <View className="gap-2">
            {label && (
                <Text className="text-black font-semibold">
                    {label}
                </Text>
            )}

            <View className="flex-row items-center border border-gray-300 rounded-xl px-4">
                <TextInput
                    className="flex-1 py-4 text-black"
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