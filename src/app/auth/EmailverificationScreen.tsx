
import NextButton from "@/components/ui/nextbutton";
import { View, Text, TouchableOpacity } from "react-native";
import { router } from 'expo-router';
import { ArrowLeft, RotateCcw, MailPen, ArrowRight } from 'lucide-react-native';
import LottieView from 'lottie-react-native';

export default function EmailverificationScreen() {
    return (
        <View className="flex-1 bg-white px-6">

           


            {/* Main Content */}
            <View className="flex-1 items-center justify-center">

                {/* Animation */}
                <LottieView
                    source={require('./../../../assets/animations/verified-email.json')}
                    autoPlay
                    loop
                    style={{
                        width: 220,
                        height: 220,
                    }}
                />

                {/* Title */}
                <Text className="text-2xl font-bold text-black mt-4">
                    Check Your Email
                </Text>

                {/* Description */}
                <Text className="text-gray-500 text-center mt-3 px-4">
                    We've sent a verification link to your email address.
                    Please check your inbox.
                </Text>

                {/* Resend Email */}
                <TouchableOpacity className="w-full flex-row items-center justify-center gap-3 bg-lime-500 rounded-xl py-4 mt-8">
                    <RotateCcw color="black" size={20} />
                    <Text className="font-semibold text-black">
                        Resend the email
                    </Text>
                </TouchableOpacity>

                {/* Change Email */}
                <TouchableOpacity className="w-full flex-row items-center justify-center gap-3 bg-blue-600 rounded-xl py-4 mt-3">
                    <MailPen color="white" size={20} />
                    <Text className="font-semibold text-white">
                        Change email
                    </Text>
                </TouchableOpacity>

            </View>
            <View>
                 {/* Back Button */}
                <NextButton
                    icons={ArrowLeft}
                    position="left"
                    onPress={() => router.back()}
                />
                <NextButton
                    icons={ArrowRight}
                    position="right"
                    onPress={() => router.push('./../onboarding/steponescreeen')}
                />
            </View>
        </View>
    );
}
