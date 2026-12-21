
import { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Clapperboard, Trophy, Repeat2 } from 'lucide-react-native';

import Bar from '@/components/ui/bar';

const tabs = [
  { id: 'posts', Icon: Clapperboard },
  { id: 'awards', Icon: Trophy },
  { id: 'reposts', Icon: Repeat2 },
];

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <View className="flex-1 bg-white items-center pt-10">

      {/* Profile */}
      <Image
        source={{
          uri: 'https://avatars.githubusercontent.com/u/362831901?s=400&u=e0fc08f6db4f8ae78e648a7e324be32d1c18f072&v=4',
        }}
        className="w-28 h-28 rounded-full"
        resizeMode="cover"
      />

      <Text className="text-lg font-bold mt-4">@username</Text>
      <Text className="text-gray-500 text-base mt-1">
        Display Name
      </Text>

      {/* Level */}
      <View className="w-full px-6 mt-5">
        <Bar
          rightText="Level"
          leftText="Level 12"
          level={12}
          size={24}
        />
      </View>

      {/* Profile Stats */}
      <View className="w-full flex-row justify-around items-center mt-7 px-4">


          <Text className="text-lg font-bold">12</Text>
          <Text className="text-gray-500 text-sm">Posts</Text>
        

        <Pressable
          className="flex-1 items-center"
          onPress={() => router.push('/profile/followers')}
        >
          <Text className="text-lg font-bold">12</Text>
          <Text className="text-gray-500 text-sm">Followers</Text>
        </Pressable>

        <Pressable
          className="flex-1 items-center"
          onPress={() => router.push('/profile/following')}
        >
          <Text className="text-lg font-bold">12</Text>
          <Text className="text-gray-500 text-sm">Following</Text>
        </Pressable>

      </View>

      {/* Tabs */}
      <View className="w-full flex-row justify-around mt-6 border-b border-gray-200">

        {tabs.map(({ id, Icon }) => (
          <Pressable
            key={id}
            onPress={() => setActiveTab(id)}
            className="flex-1 items-center pb-3"
          >
            <Icon
              size={24}
              color={activeTab === id ? '#A855F7' : '#888888'}
            />

            {activeTab === id && (
              <View className="absolute bottom-0 h-0.5 w-full bg-purple-500" />
            )}
          </Pressable>
        ))}

      </View>

      {/* Tab Content */}
      <View className="w-full flex-1 p-4">

        {activeTab === 'posts' && (
          <Text className="text-center text-gray-500">
            Posts content
          </Text>
        )}

        {activeTab === 'awards' && (
          <Text className="text-center text-gray-500">
            Awards content
          </Text>
        )}

        {activeTab === 'reposts' && (
          <Text className="text-center text-gray-500">
            Reposts content
          </Text>
        )}

      </View>

    </View>
  );
}
