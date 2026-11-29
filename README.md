# Jimin Portfolio

이 레포는 영상 편집자 Jimin의 포트폴리오 내용을 담고 있습니다.

게임 콘텐츠와 유튜브 영상 편집을 중심으로, 컷 편집의 리듬감과 자막, 타이포그래피, 모션 그래픽을 활용해 시청자가 끝까지 몰입할 수 있는 결과물을 보여주는 정적 웹 포트폴리오입니다.

## 소개

Jimin은 게임 및 유튜브 콘텐츠 편집을 전문으로 하는 영상 편집자입니다.

포트폴리오에는 작업 영상, 경력, 편집 역량, 연락처 정보가 포함되어 있으며, 영상들은 카테고리별로 정리되어 조회수 기준으로 확인할 수 있습니다.

## 주요 경력

- O2 BLAST: 2021.10 - 2023.02
- POKER FACE: 2024.08 - 2025.08
- O2 BLAST: 2025.09 - 2026.06
- BELOSREA & DONGHAK: 편집자

## 작업 카테고리

포트폴리오에는 총 44개의 편집 영상이 포함되어 있습니다. 카테고리는 숏폼과 롱폼 두 가지입니다.

- 숏폼: 세로형 영상 8개 (한 화면 4장 슬라이더)
- 롱폼: 가로형 영상 36개 (4열 그리드, DONGHAK 영상이 맨 앞 1~2행, 이후 조회수 높은 순)
  - 롱폼 안에서 채널 필터로 걸러 볼 수 있습니다: DONGHAK, 도현, 학살, T1 Buzz, 메이플스토리&랜드, BELOSREA, POKER FACE, O2 BLAST

## 편집 역량

- 컷 편집 / 리듬
- 자막 / 타이포그래피
- 모션 그래픽
- 썸네일 / 디자인
- 게임 콘텐츠 편집
- 유튜브 콘텐츠 편집
- 사운드 싱크와 몰입감 있는 흐름 구성

## 연락처

- Discord: `jimin719`
- Email: `jimin0377@naver.com`
- 카카오톡 오픈채팅: https://open.kakao.com/o/s4NuyKXi

영상 편집 의뢰와 협업 문의를 위한 연락처는 포트폴리오 사이트의 Contact 섹션에서도 확인할 수 있습니다.

## 영상 링크 수정 위치

YouTube 링크는 `js/main.js` 파일의 `VIDEOS` 배열에 추가합니다.

```js
{cat:"롱폼", channel:"DONGHAK", url:"https://www.youtube.com/watch?v=YouTube영상ID", views:12000}
{cat:"숏폼", url:"https://www.youtube.com/shorts/YouTube영상ID"}
```

롱폼 맨 앞에 보여줄 채널은 `LONG_PRIORITY` 배열에서 정합니다.
