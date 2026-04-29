# nextai studio Landing Page

`nextai studio` 소개용 싱글페이지 웹사이트 프로젝트입니다.  
바이브코딩 입문자를 대상으로, AI 에이전트 기반 앱 개발 에이전시의 핵심 가치를 전달하도록 구성했습니다.

## 프로젝트 개요

- 기술 스택: `HTML`, `CSS`, `JavaScript` (Vanilla)
- 페이지 타입: Single Page
- 핵심 메시지: **AI 에이전트를 이용한 현대적인 애플리케이션 빌드**
- 레퍼런스 구조: Cursor Product 스타일의 정보 흐름

## 구현된 주요 기능

- 다크/라이트 테마 전환
  - 테마 토글 버튼 제공
  - 사용자 선택값 `localStorage` 저장
- 다국어 전환 (한국어/영어/일본어)
  - 헤더, 본문, 카드, FAQ, CTA/폼 라벨 등 주요 UI 문구 동적 변경
  - 언어 선택값 `localStorage` 저장
- 섹션 기반 랜딩 구성
  - `Hero`, `Why NextAI`, `How It Works`, `Capabilities`, `Proof & Trust`, `FAQ`, `Final CTA`
- 문의 양식(하단 CTA)
  - 이름/이메일/문의사항 입력
  - `mailto:brilliance3@gmail.com` 전송 방식 연결
- 인터랙션
  - 스크롤 진입 애니메이션(`IntersectionObserver`)
  - FAQ 아코디언 토글
  - CTA 클릭 이벤트 트래킹 훅(`data-track`)

## 파일 구조

```text
.
├─ index.html
├─ styles.css
├─ script.js
└─ nextai-studio-technical-specification.md
```

## 로컬 실행 방법

프로젝트 루트에서 아래 명령어로 정적 서버를 실행합니다.

```bash
python3 -m http.server 5500
```

브라우저 접속:

- `http://localhost:5500`
- `http://localhost:5500/index.html`

## 커스터마이징 포인트

- 문구 수정: `index.html` + `script.js`의 `translations` 객체
- 스타일 수정: `styles.css`의 CSS 변수(`:root`, `html[data-theme]`)
- 문의 메일 주소 변경: `index.html`의 문의 폼 `action="mailto:..."`

## 참고 및 주의사항

- 현재 문의 전송은 `mailto` 기반입니다.
  - 사용자의 로컬 메일 클라이언트가 열리고, 사용자가 발송을 완료해야 전송됩니다.
  - 완전 자동 메일 전송이 필요하면 EmailJS/Formspree/백엔드 API 방식으로 확장해야 합니다.

