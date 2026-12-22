
import { useState } from "react";
import {
    View,
    Text,
    Image,
    Pressable,
} from "react-native";
import {
    Heart,
    MessageCircle,
    Repeat2,
    Eye,
    Bookmark,
    MoreHorizontal,
    Library,
    
} from "lucide-react-native";

export interface Post {
    id: string;
    user: {
        id: string;
        username: string;
        displayName: string;
        profileImage: string;
        level: number;
    };
    media: {
        type: "image" | "video";
        url: string;
    };
    likesCount: number;
    commentsCount: number;
    repostsCount: number;
    viewsCount: number;
    isLiked?: boolean;
    isSaved?: boolean;
    isFollowing?: boolean;
}

interface PostCardProps {
    post: Post;
    onPress?: (postId: string) => void;
    onLike?: (postId: string) => void;
    onComment?: (postId: string) => void;
    onRepost?: (postId: string) => void;
    onSave?: (postId: string) => void;
    onFollow?: (userId: string) => void;
}

export default function PostCard({
    post,
    onPress,
    onLike,
    onComment,
    onRepost,
    onSave,
    onFollow,
}: PostCardProps) {
    const [liked, setLiked] = useState(post.isLiked ?? false);
    const [saved, setSaved] = useState(post.isSaved ?? false);
    const [following, setFollowing] = useState(
        post.isFollowing ?? false
    );

    const handleLike = () => {
        setLiked(!liked);
        onLike?.(post.id);
    };

    const handleSave = () => {
        setSaved(!saved);
        onSave?.(post.id);
    };

    const handleFollow = () => {
        setFollowing(!following);
        onFollow?.(post.user.id);
    };

    return (
        <View className="bg-white border-b border-gray-100 pb-4">

            {/* HEADER */}
            <View className="flex-row items-center px-4 py-3">

                <Image
                    source={{ uri: post.user.profileImage }}
                    className="w-11 h-11 rounded-full"
                />

                <View className="flex-1 ml-3">

                    <View className="flex-row items-center gap-1">
                        <Text className="text-black font-bold text-sm">
                            {post.user.username}
                        </Text>

                        <Text className="text-gray-400 text-xs">
                            ({post.user.level})
                        </Text>

                        <Library size={14} color="#E1306C" />
                    </View>

                    <Text className="text-gray-500 text-xs mt-0.5">
                        {post.user.displayName}
                    </Text>

                </View>

                <Pressable
                    onPress={handleFollow}
                    className={`px-4 py-2 rounded-lg ${
                        following ? "bg-gray-100" : "bg-purple-500"
                    }`}
                >
                    <Text
                        className={`text-xs font-semibold ${
                            following ? "text-gray-700" : "text-white"
                        }`}
                    >
                        {following ? "Takip ediliyor" : "Takip et"}
                    </Text>
                </Pressable>

                <Pressable className="ml-2">
                    <MoreHorizontal size={22} color="#777" />
                </Pressable>

            </View>

            {/* MEDIA */}
            <Pressable onPress={() => onPress?.(post.id)}>
                <Image
                    source={{ uri: post.media.url }}
                    className="w-full aspect-square"
                    resizeMode="cover"
                />

                {post.media.type === "video" && (
                    <View className="absolute top-3 right-3">
                        <Text className="text-white text-xs font-bold">
                            VIDEO
                        </Text>
                    </View>
                )}
            </Pressable>

            {/* ACTIONS */}
            <View className="flex-row items-center justify-between px-4 mt-3">

                <View className="flex-row items-center gap-5">

                    {/* LIKE */}
                    <Pressable
                        onPress={handleLike}
                        className="flex-row items-center gap-1"
                    >
                        <Heart
                            size={24}
                            color={liked ? "#EF4444" : "#222"}
                            fill={liked ? "#EF4444" : "transparent"}
                        />

                        <Text className="text-sm text-black">
                            {(post.likesCount + (liked ? 1 : 0)).toLocaleString("tr-TR")}
                        </Text>
                    </Pressable>

                    {/* COMMENT */}
                    <Pressable
                        onPress={() => onComment?.(post.id)}
                        className="flex-row items-center gap-1"
                    >
                        <MessageCircle size={23} color="#222" />

                        <Text className="text-sm text-black">
                            {post.commentsCount.toLocaleString("tr-TR")}
                        </Text>
                    </Pressable>

                    {/* REPOST */}
                    <Pressable
                        onPress={() => onRepost?.(post.id)}
                        className="flex-row items-center gap-1"
                    >
                        <Repeat2 size={23} color="#222" />

                        <Text className="text-sm text-black">
                            {post.repostsCount.toLocaleString("tr-TR")}
                        </Text>
                    </Pressable>

                </View>

                {/* SAVE */}
                <Pressable onPress={handleSave}>
                    <Bookmark
                        size={23}
                        color={saved ? "#A855F7" : "#222"}
                        fill={saved ? "#A855F7" : "transparent"}
                    />
                </Pressable>

            </View>

            {/* VIEWS */}
            <View className="flex-row items-center px-4 mt-3 gap-1">
                <Eye size={15} color="#888" />

                <Text className="text-gray-500 text-xs">
                    {post.viewsCount.toLocaleString("tr-TR")} görüntüleme
                </Text>
            </View>

        </View>
    );
}
