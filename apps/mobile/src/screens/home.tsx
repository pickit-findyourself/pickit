import { useQuery } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';
import { Text, View } from 'react-native';
import { ensureVisitor, type VisitorStorage } from '@pickit/shared';

const storage: VisitorStorage = {
  get: () => SecureStore.getItemAsync('visitorId'),
  set: (id) => SecureStore.setItemAsync('visitorId', id),
};

const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

export default function Home() {
  const visitor = useQuery({
    queryKey: ['visitor'],
    queryFn: () => ensureVisitor(baseUrl, storage),
    staleTime: Infinity,
  });

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text>pickit</Text>
      {visitor.isPending && <Text>불러오는 중</Text>}
      {visitor.isError && <Text>서버에 연결하지 못했어요</Text>}
      {visitor.data && <Text>방문자 번호 {visitor.data.id}</Text>}
    </View>
  );
}
