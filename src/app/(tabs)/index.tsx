import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import './../../../global.css';

export default function HomeScreen() {
    return (
        <View>
            <Text>HomeScreen</Text>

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