
import { TextInput, View, Text } from 'react-native';

type InputProps = {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
};

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputProps) {
  return (
    <View className="gap-2">
      {label && (
        <Text className="text-sm font-medium text-white">
          {label}
        </Text>
      )}

      <TextInput
        className="h-12 rounded-xl border border-neutral-700 bg-neutral-900 px-4 text-white"
        placeholder={placeholder}
        placeholderTextColor="#888888"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
    </View>
  );
}
