
import { useState } from 'react';
import {
    View,
    Image,
    Pressable,
    ScrollView,
} from 'react-native';

interface Story {
    id: string;
    image: string;
    isViewed: boolean;
}

interface StoriesProps {
    stories: Story[];
    onStoryPress?: (id: string) => void;
}

export default function Stories({
    stories,
    onStoryPress,
}: StoriesProps) {
    const [viewedStories, setViewedStories] = useState<string[]>(
        stories
            .filter((story) => story.isViewed)
            .map((story) => story.id)
    );

    const handleStoryPress = (id: string) => {
        setViewedStories((previous) =>
            previous.includes(id) ? previous : [...previous, id]
        );

        onStoryPress?.(id);
    };

    return (
        <View className="border-b border-gray-100 py-3">
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: 14,
                    gap: 14,
                }}
            >
                {stories.map((story) => {
                    const isViewed = viewedStories.includes(story.id);

                    return (
                        <Pressable
                            key={story.id}
                            onPress={() => handleStoryPress(story.id)}
                        >
                            <View
                                className={`h-[68px] w-[68px] items-center justify-center rounded-full border-[2.5px] ${
                                    isViewed
                                        ? 'border-gray-300'
                                        : 'border-blue-500'
                                }`}
                            >
                                <Image
                                    source={{ uri: story.image }}
                                    className="h-[60px] w-[60px] rounded-full"
                                />
                            </View>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
}
