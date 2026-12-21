
import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    Image,
} from 'react-native';

import { router } from 'expo-router';
import { Eye, EyeClosed } from 'lucide-react-native';

import Input from '@/components/ui/Input';
import Bar from '@/components/ui/bar';
import NextButton from '@/components/ui/nextbutton';

export default function LoginScreen() {
    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [hidden, setHidden] = useState(true);

    // Password Checks
    const passwordChecks = [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[a-z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ];

    // Password Strength Level
    const levelcheck = passwordChecks.filter(Boolean).length * 20;

    return (
        <View className="flex-1 bg-white p-6">

            {/* Login Header */}
            <View className="items-center mt-10">
                <Image
                    source={require('@/assets/images/expo-logo.png')}
                    className="w-24 h-24"
                    resizeMode="contain"
                />

            <Text className="text-2xl font-bold text-black">
            Kiruhi <Text className="text-purple-600">Social</Text>
            </Text>

            </View>

            {/* Login Form */}
            <View className="mt-10 gap-4">

                {/* Email Input */}
                <Input
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    placeholder="Enter your email address"
                    label="Email address"
                />

                {/* Password Input */}
                <Input
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={hidden}
                    placeholder="Enter your password"
                    label="Password"
                />

                {/* Password Visibility */}
                <Pressable
                    onPress={() => setHidden(!hidden)}
                    className="self-end"
                >
                    {hidden ? (
                        <EyeClosed size={24} />
                    ) : (
                        <Eye size={24} />
                    )}
                </Pressable>



                {/* Password Strength Bar */}
                <Bar
                    level={levelcheck}
                    size={12}
                />
                {/* Sign Up Navigation */}
                <View className="flex-row items-center">
                    <Text className="text-gray-600">
                        If you don't have an account,{' '}
                    </Text>

                    <Pressable
                        onPress={() => router.push('/auth/RegisterScreen')}
                    >
                        <Text className="text-blue-600 font-semibold">
                            Sign up
                        </Text>
                    </Pressable>
                </View>
            </View>

            {/* Next Button */}
            <NextButton
                disabled={!email || !password}
                onPress={() => console.log('Login')}
            />

        </View>
    );
}
