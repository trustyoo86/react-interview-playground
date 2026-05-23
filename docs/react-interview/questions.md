# React Coding Interview Practice

이 문서는 React 코딩 면접에서 자주 나오는 구현 문제를 빠르게 연습하기 위한 질문 모음입니다. 예제 데이터는 `src/data/dummyData.js`에서 가져와 사용합니다.

## 사용 방법

1. `src/data/dummyData.js`에서 필요한 데이터를 import합니다.
2. 각 문제는 작은 컴포넌트 단위로 구현합니다.
3. 상태, 렌더링, 이벤트 처리, 파생 데이터 계산을 명확히 분리해서 설명할 수 있도록 연습합니다.

```jsx
import { users, products, posts, tasks, notifications } from './data/dummyData'
```

## Basic Rendering

### 1. User List

`users` 배열을 사용해서 사용자 목록을 렌더링하세요.

- 이름, 이메일, 팀, 역할을 보여주세요.
- `active`가 `false`인 사용자는 "Inactive" 배지를 보여주세요.
- 배열 렌더링 시 적절한 `key`를 사용하세요.

### 2. Product Cards

`products` 배열을 카드 형태로 렌더링하세요.

- 상품명, 카테고리, 가격, 평점을 보여주세요.
- `stock`이 0이면 구매 버튼을 비활성화하고 "Out of stock"을 표시하세요.
- 가격은 `129,000원` 형태로 포맷하세요.

### 3. Post Feed

`posts` 배열을 사용해서 게시글 피드를 만드세요.

- 제목, 본문, 좋아요 수, 댓글 수를 보여주세요.
- `authorId`를 이용해 작성자 이름을 함께 표시하세요.
- 댓글이 없으면 "No comments yet"을 보여주세요.

## State And Events

### 4. Search Users

사용자 이름, 이메일, 팀을 기준으로 검색하는 입력창을 구현하세요.

- 입력값이 변경될 때 목록이 즉시 필터링되어야 합니다.
- 검색어는 대소문자를 구분하지 않습니다.
- 검색 결과가 없을 때 빈 상태 메시지를 보여주세요.

### 5. Todo Status Filter

`tasks` 배열을 사용해서 할 일 목록과 상태 필터를 구현하세요.

- 전체, Todo, In Progress, Done 필터를 제공하세요.
- 선택된 필터에 맞는 항목만 보여주세요.
- 각 상태별 개수도 함께 보여주세요.

### 6. Notification Toggle

`notifications` 배열을 초기 상태로 사용해서 읽음 처리를 구현하세요.

- 읽지 않은 알림 개수를 보여주세요.
- 알림 클릭 시 `read` 상태를 토글하세요.
- "Mark all as read" 버튼을 구현하세요.

## Derived Data

### 7. Product Category Filter

상품 카테고리 필터를 구현하세요.

- 카테고리 목록은 `products` 데이터에서 중복 없이 계산하세요.
- 전체 카테고리 옵션을 포함하세요.
- 선택된 카테고리의 상품만 렌더링하세요.

### 8. Order Total

`orderSummary`와 `products`를 사용해서 주문 총액을 계산하세요.

- 상품별 소계, 배송비, 쿠폰 할인액, 최종 결제 금액을 보여주세요.
- 존재하지 않는 `productId`가 있어도 앱이 깨지지 않게 처리하세요.
- 계산 로직은 렌더링 코드와 분리하세요.

### 9. Team Grouping

`users` 배열을 팀별로 그룹화해서 보여주세요.

- 팀명을 섹션 제목으로 사용하세요.
- 각 팀에 속한 사용자 수를 표시하세요.
- 팀명 기준 오름차순으로 정렬하세요.

## Forms

### 10. Add Task Form

새로운 할 일을 추가하는 폼을 구현하세요.

- 제목은 필수입니다.
- 우선순위는 `low`, `medium`, `high` 중 선택합니다.
- 제출 후 입력값을 초기화하세요.
- 빈 제목 제출 시 에러 메시지를 보여주세요.

### 11. Editable Profile

사용자 프로필 수정 폼을 구현하세요.

- 이름, 이메일, 팀을 수정할 수 있어야 합니다.
- Save 버튼을 누르기 전까지 원본 데이터는 변경하지 않습니다.
- Cancel 버튼을 누르면 수정 중인 값이 초기화됩니다.

## React Concepts

### 12. Controlled vs Uncontrolled Input

같은 검색 기능을 controlled input과 uncontrolled input 두 방식으로 구현해보세요.

- 두 방식의 차이를 코드로 설명하세요.
- 면접에서 어떤 방식이 더 적합한지 근거를 말할 수 있어야 합니다.

### 13. Key Problem

목록 렌더링에서 index를 key로 사용할 때 발생할 수 있는 문제를 재현하세요.

- 항목 삭제 또는 정렬 시 UI 상태가 잘못 매칭되는 예제를 만드세요.
- `id`를 key로 바꿨을 때 문제가 해결되는지 확인하세요.

### 14. Memoization Practice

검색, 필터, 정렬이 모두 들어간 상품 목록을 구현하세요.

- 계산 비용이 큰 파생 데이터라고 가정하고 `useMemo` 적용 전후 구조를 비교하세요.
- 불필요한 memoization을 피해야 하는 이유도 설명해보세요.

### 15. Component Decomposition

게시글 피드를 다음 컴포넌트로 분리하세요.

- `PostFeed`
- `PostCard`
- `CommentList`
- `AuthorName`

각 컴포넌트가 어떤 props를 받아야 하는지 설계하고 구현하세요.
