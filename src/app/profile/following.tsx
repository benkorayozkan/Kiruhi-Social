
import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    ScrollView,
} from "react-native";
import { router } from "expo-router";
import {
    Star,
    Users,
    Handshake,
    ArrowLeft,
} from "lucide-react-native";

const filters = [
    {
        id: "all",
        label: "All",
        Icon: Users,
        color: "#9333EA",
        bg: "#F3E8FF",
    },
    {
        id: "celebrities",
        label: "Celebrities",
        Icon: Star,
        color: "#F59E0B",
        bg: "#FEF3C7",
    },
    {
        id: "friend",
        label: "Friends",
        Icon: Handshake,
        color: "#10B981",
        bg: "#D1FAE5",
    },
] as const;

export default function FollowingScreen() {
    const [activeFilter, setActiveFilter] = useState("all");

    return (
        <View className="flex-1 bg-white px-5 pt-6">

            {/* Header */}
            <View className="mb-6 flex-row items-center gap-3">
                <Pressable
                    onPress={() => router.back()}
                    className="h-11 w-11 items-center justify-center rounded-full bg-gray-100"
                >
                    <ArrowLeft size={21} color="#9333EA" />
                </Pressable>

                <View>
                    <Text className="text-2xl font-bold text-black">
                        Following
                    </Text>
                    <Text className="mt-1 text-sm text-gray-500">
                        Manage the people you follow.
                    </Text>
                </View>
            </View>

            {/* Filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="max-h-12"
            >
                <View className="flex-row gap-3">
                    {filters.map((filter) => {
                        const selected = activeFilter === filter.id;
                        const FilterIcon = filter.Icon;

                        return (
                            <Pressable
                                key={filter.id}
                                onPress={() => setActiveFilter(filter.id)}
                                style={{
                                    backgroundColor: selected
                                        ? filter.bg
                                        : "#F3F4F6",
                                    borderWidth: selected ? 1 : 0,
                                    borderColor: filter.color,
                                }}
                                className="flex-row items-center gap-2 rounded-full px-5 py-3"
                            >
                                <FilterIcon
                                    size={17}
                                    color={selected ? filter.color : "#666666"}
                                />

                                <Text
                                    style={{
                                        color: selected
                                            ? filter.color
                                            : "#666666",
                                    }}
                                    className="text-sm font-semibold"
                                >
                                    {filter.label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>

            {/* Content */}
            <View className="flex-1 items-center justify-center">
                <Text className="text-base font-semibold text-gray-800">
                    {activeFilter === "all"
                        ? "All Following"
                        : activeFilter === "celebrities"
                        ? "Celebrities"
                        : "Friends"}
                </Text>

                <Text className="mt-2 text-sm text-gray-400">
                    People you follow will appear here.
                </Text>
            </View>

        </View>
    );
}
