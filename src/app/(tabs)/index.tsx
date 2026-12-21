import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import './../../../global.css';

export default function HomeScreen() {
    return (
        <View className="flex-1 items-center justify-center">

            <Text className="mb-4 text-xl font-bold">
                HomeScreen
            </Text>

            {/* Navigate to LoginScreen */}
            <Pressable
                onPress={() => router.push('/auth/LoginScreen')}
                className="bg-lime-500 p-3 rounded-lg"
            >
                <Text className="text-black text-center">
                    Go to Login
                </Text>
            </Pressable>

        </View>
    );
}