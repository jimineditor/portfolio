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

포트폴리오에는 총 36개 이상의 편집 영상이 포함되어 있습니다.

- 쇼츠: 세로형 영상을 가로 슬라이더로 보여주는 영역
- 도현
- 학살
- T1 Buzz
- 메이플스토리&랜드
- DONGHAK
- BELOSREA
- POKER FACE
- O2 BLAST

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

영상 편집 의뢰와 협업 문의를 위한 연락처는 포트폴리오 사이트의 Contact 섹션에서도 확인할 수 있습니다.

## 영상 링크 수정 위치

YouTube 링크는 `js/main.js` 파일의 `VIDEOS` 배열에 추가합니다.

```js
{cat:"DONGHAK", url:"https://www.youtube.com/watch?v=YouTube영상ID", views:12000}
{cat:"쇼츠", url:"https://www.youtube.com/shorts/YouTube영상ID", views:12000, format:"short", field:"게임", videoType:"하이라이트", client:"DONGHAK"}
```

쇼츠는 `field`(분야), `videoType`(영상 분류), `client`(외주주/클라이언트) 값으로 한 번 더 분류됩니다.
