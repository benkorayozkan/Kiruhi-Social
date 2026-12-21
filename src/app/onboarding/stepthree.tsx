
import { useState } from "react";
import { View, Text, Pressable, ScrollView, Image } from "react-native";
import { router } from "expo-router";
import { Check } from "lucide-react-native";

import Bar from "@/components/ui/bar";
import NextButton from "@/components/ui/nextbutton";

const platforms = [
    { name: "Instagram", image: "https://cdn.simpleicons.org/instagram/E1306C" },
    { name: "TikTok", image: "https://cdn.simpleicons.org/tiktok/000000" },
    { name: "YouTube", image: "https://cdn.simpleicons.org/youtube/FF0000" },
    { name: "GitHub", image: "https://cdn.simpleicons.org/github/181717" },
    { name: "Pinterest", image: "https://cdn.simpleicons.org/pinterest/BD081C" },
];

export default function StepThreeScreen() {
    const [selected, setSelected] = useState<string[]>([]);

    const togglePlatform = (name: string) =>
        setSelected(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        );

    return (
        <View className="flex-1 bg-white px-6">
            <View className="mt-14">
                <Bar size={14} leftText="Step" rightText="3" level={100} />
            </View>

            <View className="mt-10">
                <Text className="text-2xl font-bold text-blue-500">
                    Connect platforms
                </Text>
                <Text className="mt-2 text-gray-500">
                    Connect your favorite platforms to personalize your Kiruhi experience.
                </Text>
            </View>

            <ScrollView className="mt-8" showsVerticalScrollIndicator={false}>
                <View className="flex-row flex-wrap gap-y-8">
                    {platforms.map(({ name, image }) => {
                        const active = selected.includes(name);

                        return (
                            <Pressable
                                key={name}
                                onPress={() => togglePlatform(name)}
                                className="w-1/3 items-center"
                            >
                                <View className={`h-20 w-20 items-center justify-center rounded-full border-2 ${
                                    active ? "border-blue-500 bg-purple-50" : "border-gray-100 bg-gray-50"
                                }`}>
                                    <Image
                                        source={{ uri: image }}
                                        className="h-9 w-9"
                                        resizeMode="contain"
                                    />

                                    {active && (
                                        <View className="absolute -right-1 -top-1 h-6 w-6 items-center justify-center rounded-full bg-purple-500">
                                            <Check size={14} color="white" />
                                        </View>
                                    )}
                                </View>

                                <Text className="mt-3 text-sm font-semibold text-gray-800">
                                    {name}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>

            <View className="py-6">
                <NextButton
                    size={24}
                    position="right"
                    onPress={() => router.push("/(tabs)")}
                />
            </View>
        </View>
    );
}
