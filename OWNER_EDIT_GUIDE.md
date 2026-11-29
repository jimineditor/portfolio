# 포트폴리오 수정 안내

이 문서는 포트폴리오 주인이 직접 내용을 수정할 때 어떤 파일을 열어야 하는지 안내합니다.

## 빠른 네비게이션

- 유튜브 링크 넣는 곳: `js/main.js` 파일의 `VIDEOS` 배열
- 롱폼 영상 추가: `VIDEOS` 배열에 `{cat:"롱폼", channel:"채널명", url:"YouTube 전체 주소", views:조회수}` 추가
- 숏폼 영상 추가: `VIDEOS` 배열에 `{cat:"숏폼", url:"YouTube 쇼츠 주소"}` 추가
- 롱폼 맨 앞에 보여줄 채널 수정: `js/main.js` 파일의 `LONG_PRIORITY` 배열
- 롱폼 채널 필터 버튼 순서 수정: `js/main.js` 파일의 `LONG_CHANNELS` 배열
- 카카오톡 오픈채팅 링크 수정: `index.html`(Contact 섹션)과 `js/main.js`의 `KAKAO_URL`

## 가장 많이 수정하는 파일

### 1. 소개 문구, 경력, 연락처 수정

열 파일:

```text
index.html
```

이 파일에서 수정할 수 있는 내용:

- 메인 첫 화면 문구
- 자기소개 문장
- 경력 / 이력
- 편집 역량 퍼센트
- Discord 아이디
- 이메일 주소
- Contact 섹션 문구

찾으면 좋은 문구:

```text
영상으로
Jimin
Career
O2 BLAST
POKER FACE
BELOSREA
jimin719
jimin0377@naver.com
```

예시:

```html
<p class="lead">게임·유튜브 콘텐츠 편집을 전문으로 하는 영상 편집자 Jimin의 포트폴리오입니다.</p>
```

위 문장을 바꾸면 메인 소개 문구가 바뀝니다.

## 2. 영상 목록, 카테고리, 조회수 수정

열 파일:

```text
js/main.js
```

이 파일에서 수정할 수 있는 내용:

- 포트폴리오 영상 추가
- 기존 영상 삭제
- YouTube 전체 링크 추가
- YouTube 영상 ID 변경
- 카테고리 이름 변경
- 조회수 숫자 변경
- 카테고리 표시 순서 변경

### 카테고리

카테고리는 `ALL`, `숏폼`, `롱폼` 세 가지뿐입니다.

```js
const CATS = ["ALL","숏폼","롱폼"];
```

- 숏폼은 세로형 영상이 한 화면에 4장씩 보이는 가로 슬라이더입니다. 입력한 순서대로 표시되고 조회수는 보이지 않습니다.
- 롱폼 위쪽에 채널 필터 버튼(전체 / DONGHAK / 도현 …)이 있고, 누르면 그 채널 영상만 보입니다. 버튼 순서는 `LONG_CHANNELS`에서 바꿉니다. 영상 데이터에 새 채널 이름을 쓰면 `LONG_CHANNELS`에 없어도 버튼이 자동으로 뒤에 추가됩니다.
- 롱폼은 4열 그리드입니다. `LONG_PRIORITY`에 적힌 채널(현재 DONGHAK)이 맨 앞에 나오고, 그 뒤는 조회수 높은 순입니다.

### 영상 추가 / 수정

`VIDEOS` 부분을 수정합니다.

```js
{cat:"롱폼", channel:"DONGHAK", url:"https://www.youtube.com/watch?v=zKo46LYb7J8", views:32000},
{cat:"숏폼", url:"https://www.youtube.com/shorts/새로운쇼츠영상ID"},
```

각 값의 의미:

- `cat`: `"롱폼"` 또는 `"숏폼"`
- `channel`: 롱폼 카드에 표시되는 채널/프로젝트 이름 (숏폼은 필요 없음)
- `url`: YouTube 전체 주소 (`id`에 영상 ID만 넣어도 됩니다)
- `views`: 롱폼 조회수 숫자. 정렬과 카드 표시에 쓰입니다.

주의:

- 마지막 항목이 아니라면 줄 끝에 쉼표 `,`를 붙입니다.
- 롱폼은 4열이라 영상 수를 4의 배수로 맞추면 마지막 줄이 비지 않습니다.

## 3. 색상, 크기, 애니메이션, 반응형 디자인 수정

열 파일:

```text
css/styles.css
```

이 파일에서 수정할 수 있는 내용:

- 배경색
- 포인트 컬러
- 글자 크기
- 카드 디자인
- 버튼 디자인
- 모바일 화면 스타일
- 스크롤 등장 애니메이션
- hover 효과

주요 색상은 파일 위쪽의 `:root`에서 관리합니다.

```css
:root{
  --bg:#0e0e10;
  --text:#f2f2f0;
  --accent:#5ac8fa;
  --accent-2:#8ddcff;
}
```

예를 들어 포인트 컬러를 바꾸고 싶으면 `--accent`, `--accent-2` 값을 수정하면 됩니다.

## 4. README 수정

열 파일:

```text
README.md
```

이 파일은 GitHub 레포 첫 화면에 보이는 소개 문서입니다.

사이트 화면에는 직접 보이지 않습니다.

## 수정 후 확인 방법

수정 후에는 `index.html`을 브라우저로 열어서 확인합니다.

또는 터미널에서 아래 명령어로 간단한 미리보기 서버를 실행할 수 있습니다.

```bash
python3 -m http.server 8000
```

그 다음 브라우저에서 아래 주소를 엽니다.

```text
http://localhost:8000
```

## 수정할 때 주의할 점

- `index.html`, `js/main.js`, `css/styles.css` 파일 이름은 바꾸지 않는 것이 좋습니다.
- 따옴표 `" "`와 쉼표 `,`를 지우면 JavaScript가 동작하지 않을 수 있습니다.
- YouTube 영상 ID만 넣어야 하며 전체 주소를 `id`에 넣지 않습니다.
- 연락처를 바꿀 때는 `index.html`과 `js/main.js` 안의 연락처 문구를 함께 확인하는 것이 좋습니다.
- 디자인을 크게 바꾸기 전에는 파일을 복사해 백업해두면 안전합니다.
