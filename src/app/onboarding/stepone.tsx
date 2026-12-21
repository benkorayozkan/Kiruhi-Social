
import { useMemo, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { router } from 'expo-router';
import {Footprints,Gamepad2,Code,Music,Camera,Dumbbell,Palette,BookOpen,Cpu,Plane,Film,Utensils,} from "lucide-react-native";
import NextButton from "@/components/ui/nextbutton";
import Bar from "@/components/ui/bar";
import Input from "@/components/ui/Input";
const interests = [
    { name: "Technology", icon: Cpu },
    { name: "Programming", icon: Code },
    { name: "Gaming", icon: Gamepad2 },
    { name: "Music", icon: Music },
    { name: "Photography", icon: Camera },
    { name: "Fitness", icon: Dumbbell },
    { name: "Art", icon: Palette },
    { name: "Books", icon: BookOpen },
    { name: "Travel", icon: Plane },
    { name: "Movies", icon: Film },
    { name: "Food", icon: Utensils },
];

export default function StepOneScreen() {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<string[]>([]);

    const filteredInterests = useMemo(() => {
        return interests.filter((interest) =>
            interest.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    const toggleInterest = (name: string) => {
        setSelected((prev) =>
            prev.includes(name)
                ? prev.filter((item) => item !== name)
                : [...prev, name]
        );
    };

    return (
        <View className="flex-1 bg-white px-6">

            {/* Progress */}
            <View className="mt-14">
                <Bar
                    size={14}
                    leftText="Step"
                    rightText="1"
                    level={10}
                />
            </View>

            {/* Header */}
            <View className="mt-10">
                <Text className="text-2xl font-bold text-blue-500">
                    Select your areas of interest
                </Text>

                <Text className="mt-2 text-sm text-gray-500">
                    Choose topics that you enjoy.
                </Text>
            </View>

            {/* Search */}
            <View className="mt-8">
                <Input
                    placeholder="Search by interests"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            {/* Interests */}
            <ScrollView
                className="mt-5 flex-1"
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View className="flex-row flex-wrap gap-3">

                    {filteredInterests.map((interest) => {
                        const Icon = interest.icon;
                        const isSelected = selected.includes(interest.name);

                        return (
                            <Pressable
                                key={interest.name}
                                onPress={() => toggleInterest(interest.name)}
                                className={`flex-row items-center gap-2 rounded-xl border px-4 py-3 ${
                                    isSelected
                                        ? "border-lime-500 bg-lime-50"
                                        : "border-gray-200 bg-white"
                                }`}
                            >
                                <Icon
                                    size={18}
                                    color={isSelected ? "#84CC16" : "#666666"}
                                />

                                <Text
                                    className={`text-sm font-medium ${
                                        isSelected
                                            ? "text-lime-600"
                                            : "text-gray-700"
                                    }`}
                                >
                                    {interest.name}
                                </Text>
                            </Pressable>
                        );
                    })}

                    {filteredInterests.length === 0 && (
                        <Text className="py-5 text-gray-400">
                            No interests found.
                        </Text>
                    )}

                </View>
            </ScrollView>

            {/* next button */}
            <View className="py-8">
                <NextButton
                    size={24}
                    position="right"
                    icons={Footprints}
                    onPress={() => router.push('./steptwo')}
                />
            </View>

        </View>
    );
}
