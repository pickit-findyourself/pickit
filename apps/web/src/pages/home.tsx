import { useQuery } from '@tanstack/react-query';
import { ensureVisitor, type VisitorStorage } from '@pickit/shared';

const storage: VisitorStorage = {
  get: async () => localStorage.getItem('visitorId'),
  set: async (id) => localStorage.setItem('visitorId', id),
};

export default function Home() {
  const visitor = useQuery({
    queryKey: ['visitor'],
    queryFn: () => ensureVisitor('/api', storage),
    staleTime: Infinity,
  });

  return (
    <main>
      <h1>pickit</h1>
      {visitor.isPending && <p>불러오는 중</p>}
      {visitor.isError && <p>서버에 연결하지 못했어요</p>}
      {visitor.data && <p>방문자 번호 {visitor.data.id}</p>}
    </main>
  );
}
