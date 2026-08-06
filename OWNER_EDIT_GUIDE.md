# 포트폴리오 수정 안내

이 문서는 포트폴리오 주인이 직접 내용을 수정할 때 어떤 파일을 열어야 하는지 안내합니다.

## 빠른 네비게이션

- 유튜브 링크 넣는 곳: `js/main.js` 파일의 `VIDEOS` 배열
- 일반 영상 추가: `VIDEOS` 배열에 `{cat:"카테고리명", url:"YouTube 전체 주소", views:조회수}` 추가
- 쇼츠 영상 추가: `VIDEOS` 배열에 `{cat:"쇼츠", url:"YouTube 쇼츠 주소", views:조회수, format:"short", field:"분야", videoType:"영상 분류", client:"외주주"}` 추가
- 카테고리 순서 수정: `js/main.js` 파일의 `CATS` 배열
- 쇼츠 예약 슬롯 수 수정: `js/main.js` 파일의 `CAT_META` 안 `reserveSlots`
- 쇼츠 분야/영상분류/외주주 선택지 수정: `js/main.js` 파일의 `CAT_META` 안 `classifications`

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

### 카테고리 수정

`CATS` 부분을 수정합니다.

```js
const CATS = ["ALL","쇼츠","메이플스토리&랜드","DONGHAK","BELOSREA","POKER FACE","O2 BLAST"];
```

주의:

- `"ALL"`은 삭제하지 않는 것이 좋습니다.
- `"쇼츠"`를 `"ALL"` 바로 뒤에 두면 WORK에서 쇼츠가 먼저 보입니다.
- 새 카테고리를 만들면 영상 데이터의 `cat` 값도 같은 이름으로 맞춰야 합니다.
- `"쇼츠"`는 세로형 영상이 옆으로 슬라이드되는 가로 배열로 미리 준비되어 있습니다.

### 영상 추가 / 수정

`VIDEOS` 부분을 수정합니다.

```js
{cat:"DONGHAK", url:"https://www.youtube.com/watch?v=zKo46LYb7J8", views:32000}
```

각 값의 의미:

- `cat`: 영상이 들어갈 카테고리
- `url`: YouTube 전체 주소
- `id`: YouTube 영상 ID만 넣고 싶을 때 사용하는 값
- `views`: 조회수 숫자
- `format`: 쇼츠처럼 세로형으로 보여줄 때 `"short"`를 넣습니다.
- `field`: 쇼츠의 세부 분야입니다. 예: `"게임"`, `"유튜브"`, `"브랜디드"`
- `videoType`: 쇼츠 영상 분류입니다. 예: `"하이라이트"`, `"클립"`, `"광고"`
- `client`: 쇼츠의 외주주/클라이언트입니다. 예: `"DONGHAK"`, `"BELOSREA"`

YouTube 전체 주소를 `url`에 그대로 넣는 것이 가장 쉽습니다.

예시:

```js
{cat:"DONGHAK", url:"https://www.youtube.com/watch?v=zKo46LYb7J8", views:32000}
```

영상 ID만 넣고 싶다면 주소에서 ID를 확인해 `id`에 넣을 수도 있습니다.

예시:

```text
https://www.youtube.com/watch?v=zKo46LYb7J8
```

이 주소에서 영상 ID는 아래 부분입니다.

```text
zKo46LYb7J8
```

### 영상 하나 추가 예시

```js
{cat:"DONGHAK", url:"https://www.youtube.com/watch?v=새로운영상ID", views:12000},
```

### 쇼츠 영상 추가 예시

```js
{cat:"쇼츠", url:"https://www.youtube.com/shorts/새로운쇼츠영상ID", views:12000, format:"short", field:"게임", videoType:"하이라이트", client:"DONGHAK"},
```

`cat`을 `"쇼츠"`로 넣으면 WORK 섹션의 쇼츠칸에 들어가고, `format:"short"`를 넣으면 카드와 재생 팝업이 세로형 비율로 표시됩니다. 쇼츠칸은 일반 그리드가 아니라 옆으로 넘기는 가로 슬라이더 배열입니다.

### 쇼츠 추가 분류

쇼츠는 `field`, `videoType`, `client` 값으로 한 번 더 분류됩니다.

```js
{cat:"쇼츠", url:"https://www.youtube.com/shorts/영상ID", views:12000, format:"short", field:"브랜디드", videoType:"광고", client:"기타"},
```

- `field`: 쇼츠 분야입니다. 예: `게임`, `유튜브`, `브랜디드`, `예능/밈`, `기타`
- `videoType`: 쇼츠 영상 분류입니다. 예: `하이라이트`, `클립`, `광고`, `정보/리뷰`, `티저`, `기타`
- `client`: 외주주/클라이언트입니다. 예: `DONGHAK`, `BELOSREA`, `POKER FACE`, `O2 BLAST`, `기타`
- 새 `field`, `videoType`, `client` 값을 영상 데이터에 넣으면 쇼츠 섹션 필터에 자동으로 추가됩니다.
- 영상이 아직 없어도 필터 칩을 미리 보여주고 싶으면 `CAT_META`의 `classifications`에 값을 추가합니다.

주의:

- 마지막 항목이 아니라면 줄 끝에 쉼표 `,`를 붙입니다.
- `cat` 이름은 `CATS`에 있는 카테고리 이름과 정확히 같아야 합니다.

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
