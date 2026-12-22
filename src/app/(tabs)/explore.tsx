import { useState } from 'react';
import { View } from 'react-native';
import { Search } from 'lucide-react-native';
import Input from '@/components/ui/Input';
const platforms = [
    { id:1,name: 'Instagram',  },
    { id:2,name: 'TikTok',  },
    { id:3,name: 'YouTube',  },
    { id:4, name: 'Pinterest',  },
    { id:5,name: 'Facebook', },
    {id:6, name: 'GitHub',  },
];

export default function ExploreScreen() {
const [search, setSearch] = useState('');      
  return (
    <View className="flex-1 bg-white pt-8 ">
      <Input
        placeholder="Ara"
        value={search}
        onChangeText={setSearch}
        leftElement={<Search  />}/>

              
          </View>
      );
  }