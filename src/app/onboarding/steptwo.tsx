
import { useState } from "react";
import {
    View,
    Text,
    Image,
    Pressable,
    ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Footprints, Check } from "lucide-react-native";

import Bar from "@/components/ui/bar";
import Input from "@/components/ui/Input";
import NextButton from "@/components/ui/nextbutton";

const people = [
    { id: "1", name: "Alex", image: "https://i.pravatar.cc/150?img=12" },
    { id: "2", name: "Emma", image: "https://i.pravatar.cc/150?img=47" },
    { id: "3", name: "James", image: "https://i.pravatar.cc/150?img=11" },
    { id: "4", name: "Sophia", image: "https://i.pravatar.cc/150?img=44" },
    { id: "5", name: "Daniel", image: "https://i.pravatar.cc/150?img=13" },
    { id: "6", name: "Olivia", image: "https://i.pravatar.cc/150?img=45" },
    { id: "7", name: "Noah", image: "https://i.pravatar.cc/150?img=14" },
    { id: "8", name: "Mia", image: "https://i.pravatar.cc/150?img=48" },
    { id: "9", name: "Liam", image: "https://i.pravatar.cc/150?img=15" },
];

export default function StepTwoScreen() {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<string[]>([]);

    const filteredPeople = people.filter((person) =>
        person.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleFollow = (id: string) => {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : prev.length < 5
                    ? [...prev, id]
                    : prev
        );
    };

    return (
        <View className="flex-1 bg-white px-6">

            {/* Step Bar */}
            <View className="mt-14">
                <Bar
                    size={14}
                    leftText="Step"
                    rightText="2"
                    level={40}
                />
            </View>

            {/* Title */}
            <View className="mt-8">
                <Text className="text-2xl font-bold text-blue-500">
                    Follow 5 people
                </Text>

                <Text className="mt-2 text-sm text-gray-500">
                    Find people who share your interests.
                </Text>
            </View>

            {/* Search */}
            <View className="mt-6">
                <Input
                    placeholder="Search people"
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            {/* Selected Count */}
            <View className="mt-5 flex-row justify-between">
                <Text className="font-semibold text-gray-800">
                    Suggested people
                </Text>

                <Text className="font-semibold text-blue-500">
                    {selected.length}/5 selected
                </Text>
            </View>

            {/* People Grid */}
            <ScrollView
                className="mt-5 flex-1"
                showsVerticalScrollIndicator={false}
            >
                <View className="flex-row flex-wrap justify-between gap-y-7 pb-8">
                    {filteredPeople.map((person) => {
                        const isSelected = selected.includes(person.id);

                        return (
                            <Pressable
                                key={person.id}
                                onPress={() => toggleFollow(person.id)}
                                className="w-[30%] items-center"
                            >
                                <View className="relative">
                                    <Image
                                        source={{ uri: person.image }}
                                        className={`h-20 w-20 rounded-full ${
                                            isSelected
                                                ? "border-[3px] border-blue-500"
                                                : "border-2 border-gray-100"
                                        }`}
                                    />

                                    {isSelected && (
                                        <View className="absolute bottom-0 right-0 h-7 w-7 items-center justify-center rounded-full bg-blue-500">
                                            <Check size={16} color="white" />
                                        </View>
                                    )}
                                </View>

                                <Text className="mt-2 text-sm font-semibold text-gray-800">
                                    {person.name}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>

            {/* Next Button */}
            <View className="py-6">
                <NextButton
                    size={24}
                    position="right"
                    icons={Footprints}
                    onPress={() => {
                        if (selected.length === 5) {
                            router.push("./stepthree");
                        }
                    }}
                />
            </View>

        </View>
    );
}
