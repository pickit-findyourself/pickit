# pickit

상황형 질문에 답하면 취향 유형과 「튀는 정도」를 보여 주는 서비스다. 웹, 모바일 앱, 백엔드를 레포 하나에서 만든다.

## 결정이 다를 때

`pickit-source/DECISIONS.md` → 나머지 `pickit-source/*.txt` 순서로 따른다. 이 폴더는 팀 내부 자료라 저장소에 올리지 않는다. 폴더가 없으면 추측하지 말고 팀에 묻는다.

## 폴더

- `apps/web`: 웹과 앱인토스. Vite, React, React Router 8, Tailwind CSS 4, TanStack Query. Next.js가 아니다.
- `apps/mobile`: 모바일 앱. Expo, React Native, NativeWind 4(Tailwind CSS 3), TanStack Query.
- `apps/api`: 백엔드. NestJS 12, Prisma 8, PostgreSQL 18.
- `packages/shared`: 웹, 앱, 백엔드가 함께 쓰는 타입과 API 호출 코드.

## 규칙

- 버전을 여러 폴더에서 함께 쓰는 패키지는 `pnpm-workspace.yaml`의 `catalog`에만 적는다. React는 Expo가 요구하는 버전에 맞춘다.
- 백엔드는 `apps/api/src/<기능>/`마다 모듈 하나로 나눈다. 다른 모듈의 테이블을 직접 읽지 않고 그 모듈의 서비스를 부른다.
- 로그인하지 않은 사람은 `x-visitor-id` 헤더로 구분한다. 번호는 서버가 만들고 기기가 보관한다. 이 번호를 로그에 남기지 않는다.
- 클래스 이름을 합칠 때는 각 앱의 `src/lib/cn.ts`를 쓴다. 웹은 Tailwind 4, 모바일은 Tailwind 3이라 `cn`을 `packages/shared`로 합치지 않는다. NativeWind 4가 Tailwind 3만 지원하므로 모바일의 `tailwindcss`를 4로 올리지 않는다.
- 로그인이 필요한 API에는 `AuthModule`을 import하고 `AuthGuard`를 붙인다. 계정 번호는 `@AccountId()`로 받는다.
- 비밀번호와 키는 `.env`에만 둔다.

## Prisma 8

Prisma 7과 문법과 명령어가 다르다. `schema.prisma`, `@prisma/client`, `findMany`, `migrate dev`를 쓰지 않는다.
작업 전에 `apps/api/node_modules/@prisma/orm-postgres/skills/prisma-8/SKILL.md`에서 해당하는 안내를 읽는다.

테이블을 바꾸는 순서:

1. `apps/api/src/prisma/contract.prisma`를 고친다.
2. `pnpm --filter api db:emit`으로 타입을 다시 만든다.
3. `pnpm --filter api db:plan --name <이름>`으로 마이그레이션을 만들고 내용을 확인한다.
4. `pnpm db:migrate`로 적용한다.

`contract.json`, `contract.d.ts`, `migrations/`도 함께 커밋한다.

## 검증

```bash
pnpm check
```

포맷, 코드 검사, 타입 검사, 단위 테스트, 빌드를 차례로 실행한다. 데이터베이스가 필요한 테스트는 `pnpm --filter api test:e2e`로 따로 실행한다.
