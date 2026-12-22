
import {
    View,
    Text,
    Pressable,
    ScrollView,
} from 'react-native';

import './../../../global.css';

import { Bell, MessageCircle } from 'lucide-react-native';

import PostCard, { Post } from '@/components/ui/PostCard';
import Stories from '@/components/ui/Stories';

// STORIES DATA
const stories = [
    {
        id: '1',
        image: 'https://i.pravatar.cc/150?img=12',
        isViewed: true,
    },
    {
        id: '2',
        image: 'https://i.pravatar.cc/150?img=11',
        isViewed: false,
    },
    {
        id: '3',
        image: 'https://i.pravatar.cc/150?img=5',
        isViewed: false,
    },
    {
        id: '4',
        image: 'https://i.pravatar.cc/150?img=13',
        isViewed: true,
    },
    {
        id: '5',
        image: 'https://i.pravatar.cc/150?img=9',
        isViewed: false,
    },
    {
        id: '6',
        image: 'https://i.pravatar.cc/150?img=14',
        isViewed: false,
    },
];

// POSTS DATA
const posts: Post[] = [
    {
        id: '1',
        user: {
            id: 'user-1',
            username: 'koray',
            displayName: 'Koray Özkan',
            profileImage: 'https://i.pravatar.cc/150?img=12',
            level: 1,
        },
        media: {
            type: 'image',
            url: 'https://picsum.photos/800/800',
        },
        likesCount: 1200,
        commentsCount: 120,
        repostsCount: 45,
        viewsCount: 15800,
    },
    {
        id: '2',
        user: {
            id: 'user-2',
            username: 'developer',
            displayName: 'Software Developer',
            profileImage: 'https://i.pravatar.cc/150?img=11',
            level: 5,
        },
        media: {
            type: 'image',
            url: 'https://picsum.photos/801/800',
        },
        likesCount: 850,
        commentsCount: 65,
        repostsCount: 24,
        viewsCount: 9200,
    },
];

export default function HomeScreen() {
    return (
        <View className="flex-1 bg-white">

            {/* HEADER */}
            <View className="flex-row items-center justify-between px-5 py-4">

                <Text className="text-2xl font-bold text-black">
                    kiruhi
                    <Text className="text-purple-500"> Social</Text>
                </Text>

                <View className="flex-row items-center gap-4">

                    {/* MESSAGES */}
                    <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                        <MessageCircle size={21} color="#171717" />
                    </Pressable>

                    {/* NOTIFICATIONS */}
                    <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                        <Bell size={21} color="#171717" />
                    </Pressable>

                </View>
            </View>

            {/* STORIES */}
            <Stories
                stories={stories}
                onStoryPress={(id) => console.log('Story:', id)}
            />

            {/* POSTS */}
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
            >
                {posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        onLike={(id) => console.log('Like:', id)}
                        onComment={(id) => console.log('Comment:', id)}
                        onRepost={(id) => console.log('Repost:', id)}
                        onSave={(id) => console.log('Save:', id)}
                        onFollow={(id) => console.log('Follow:', id)}
                        onPress={(id) => console.log('Post:', id)}
                    />
                ))}
            </ScrollView>

        </View>
    );
}
