
import { View, Text, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import NextButton from '@/components/ui/nextbutton';

export default function Privacy() {
    return (
        <View className="flex-1 bg-white">

            {/* Header */}
            <View className="flex-row items-center px-6 pt-12 pb-5">
                <Text className="text-xl font-bold text-black">
                    Privacy Policy
                </Text>
            </View>

            {/* Privacy Content */}
            <ScrollView
                className="flex-1 px-6"
                showsVerticalScrollIndicator={false}
            >

                {/* Page Title */}
                <Text className="text-2xl font-bold text-black mb-2">
                    Privacy Policy
                </Text>

                <Text className="text-sm text-gray-500 mb-6">
                    Last updated: December 21, 2026
                </Text>

                {/* Introduction */}
                <View className="gap-3 mb-6">
                    <Text className="text-lg font-bold text-black">
                        1. Introduction
                    </Text>

                    <Text className="text-gray-600 leading-6">
                        Welcome to Kiruhi Social. Your privacy is important
                        to us. This Privacy Policy explains how we collect,
                        use, store, and protect your personal information
                        when you use our platform.
                    </Text>
                </View>

                {/* Information Collection */}
                <View className="gap-3 mb-6">
                    <Text className="text-lg font-bold text-black">
                        2. Information We Collect
                    </Text>

                    <Text className="text-gray-600 leading-6">
                        This section will explain what personal information
                        Kiruhi Social collects.
                    </Text>
                </View>

                {/* Information Usage */}
                <View className="gap-3 mb-6">
                    <Text className="text-lg font-bold text-black">
                        3. How We Use Your Information
                    </Text>

                    <Text className="text-gray-600 leading-6">
                        This section will describe how collected information
                        is used to operate and improve Kiruhi Social.
                    </Text>
                </View>

                {/* Data Security */}
                <View className="gap-3 mb-6">
                    <Text className="text-lg font-bold text-black">
                        4. Data Security
                    </Text>

                    <Text className="text-gray-600 leading-6">
                        We will describe the security measures used to
                        protect user information.
                    </Text>
                </View>

                {/* User Rights */}
                <View className="gap-3 mb-24">
                    <Text className="text-lg font-bold text-black">
                        5. Your Privacy Rights
                    </Text>

                    <Text className="text-gray-600 leading-6">
                        This section will explain how users can exercise
                        their applicable privacy rights.
                    </Text>
                </View>

            </ScrollView>

            {/* Back Button */}
            <NextButton
                icons={ArrowLeft}
                
                position="left"
                onPress={() => router.back()}
            />

        </View>
    );
}
