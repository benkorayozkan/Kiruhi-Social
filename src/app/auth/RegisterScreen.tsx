
import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    Image,
} from 'react-native';

import { router } from 'expo-router';
import { Eye, EyeClosed, Check } from 'lucide-react-native';

import Input from '@/components/ui/Input';
import Bar from '@/components/ui/bar';
import NextButton from '@/components/ui/nextbutton';

export default function LoginScreen() {
    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [hidden, setHidden] = useState(true);
    const [acceptedLegal, setAcceptedLegal] = useState(false);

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

                {/* Legal Agreement Checkbox */}
                <View className="flex-row items-start gap-3 mt-3">

                    <Pressable
                        onPress={() => setAcceptedLegal(!acceptedLegal)}
                        accessibilityRole="checkbox"
                        accessibilityState={{
                            checked: acceptedLegal,
                        }}
                        className={`w-5 h-5 rounded-md border items-center justify-center ${
                            acceptedLegal
                                ? 'bg-blue-600 border-purple-600'
                                : 'border-gray-400'
                        }`}
                    >
                        {acceptedLegal && (
                            <Check
                                size={14}
                                color="#FFFFFF"
                                strokeWidth={3}
                            />
                        )}
                    </Pressable>

                    <View className="flex-1 flex-row flex-wrap">

                        <Text className="text-sm text-gray-600">
                            I agree to the{' '}
                        </Text>

                        <Text
                            onPress={() => router.push('/legal/terms')}
                            className="text-sm text-blue-600 font-semibold underline"
                        >
                            Terms of Service
                        </Text>

                        <Text className="text-sm text-gray-600">
                            {' '}and{' '}
                        </Text>

                        <Text
                            onPress={() => router.push('/legal/privacy')}
                            className="text-sm text-blue-600 font-semibold underline"
                        >
                            Privacy Policy
                        </Text>

                        <Text className="text-sm text-gray-600">.</Text>

                    </View>
                </View>

                {/* Sign Up Navigation */}
                <View className="flex-row items-center">
                    <Text className="text-gray-600">
                        Already have an account,{' '}
                    </Text>

                    <Pressable
                        onPress={() => router.push('/auth/LoginScreen')}
                    >
                        <Text className="text-blue-600 font-semibold">
                            Login
                        </Text>
                    </Pressable>
                </View>

            </View>

            {/* Next Button */}
            <NextButton
                disabled={!email || !password}
                onPress={() => router.push('/auth/EmailverificationScreen')}
            />
        </View>
    );
}
