# pickit

## 시작하기

Node 24, pnpm, Docker를 설치해 주세요.

```bash
pnpm install
cp apps/api/.env.example apps/api/.env
pnpm db:up
pnpm db:migrate
pnpm dev
```

웹은 [http://localhost:5173](http://localhost:5173), API는 `http://localhost:3000/api`에서 실행됩니다.

모바일은 `pnpm dev:mobile`로 실행해 주세요. 실제 휴대폰에서는 컴퓨터의 내부 IP를 넣어 `EXPO_PUBLIC_API_URL=http://<내부 IP>:3000/api pnpm dev:mobile`로 실행해 주세요.

화면 부품은 `pnpm storybook`으로 실행한 뒤 [http://localhost:6006](http://localhost:6006)에서 볼 수 있습니다.

전체 검증은 `pnpm check`로 실행합니다.
