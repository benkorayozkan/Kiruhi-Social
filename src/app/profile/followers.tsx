
import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    ScrollView,
} from "react-native";
import { router } from "expo-router";
import {
    UserMinus,
    Eye,
    UserPlus,
    ArrowLeft,
} from "lucide-react-native";

const filters = [
    {
        id: "notFollowingBack",
        label: "Not Following Back",
        Icon: UserMinus,
        color: "#EF4444",
        bg: "#FEE2E2",
    },
    {
        id: "mostViews",
        label: "Most Profile Views",
        Icon: Eye,
        color: "#9333EA",
        bg: "#F3E8FF",
    },
    {
        id: "newFollowers",
        label: "New Followers (30 Days)",
        Icon: UserPlus,
        color: "#10B981",
        bg: "#D1FAE5",
    },
] as const;

type FilterType = (typeof filters)[number]["id"];

const filterTitles: Record<FilterType, string> = {
    notFollowingBack: "Not Following Back",
    mostViews: "Most Profile Views",
    newFollowers: "New Followers",
};

const descriptions: Record<FilterType, string> = {
    notFollowingBack: "People who don't follow you back will appear here.",
    mostViews: "People who viewed your profile the most will appear here.",
    newFollowers: "People who followed you in the last 30 days will appear here.",
};

export default function FollowersScreen() {
    const [activeFilter, setActiveFilter] =
        useState<FilterType>("notFollowingBack");

    const activeItem = filters.find(
        (filter) => filter.id === activeFilter
    )!;

    const ActiveIcon = activeItem.Icon;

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

                <View className="flex-1">
                    <Text className="text-2xl font-bold text-black">
                        Followers
                    </Text>

                    <Text className="mt-1 text-sm text-gray-500">
                        Manage your followers.
                    </Text>
                </View>
            </View>

            {/* Filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="max-h-12"
                contentContainerStyle={{
                    gap: 10,
                    paddingRight: 5,
                }}
            >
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
                            className="flex-row items-center gap-2 rounded-full px-4 py-3"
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
            </ScrollView>

            {/* Content */}
            <View className="flex-1 items-center justify-center">
                <View
                    style={{
                        backgroundColor: activeItem.bg,
                    }}
                    className="mb-4 h-16 w-16 items-center justify-center rounded-full"
                >
                    <ActiveIcon
                        size={30}
                        color={activeItem.color}
                    />
                </View>

                <Text className="text-lg font-bold text-gray-900">
                    {filterTitles[activeFilter]}
                </Text>

                <Text className="mt-2 max-w-[280px] text-center text-sm leading-5 text-gray-400">
                    {descriptions[activeFilter]}
                </Text>
            </View>

        </View>
    );
}
