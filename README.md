# Portfolio React

React + TypeScript + Vite로 만든 개인 포트폴리오 웹사이트입니다.
로그인 화면, 프로필 소개, 프로젝트 이미지 슬라이더, 연락처 복사 기능을 포함합니다.

## 배포 주소

- 프로젝트 데모: https://project.parkjieun3052.workers.dev/

## 주요 기능

- 로그인 화면
  - 이메일 형식과 4자리 이상 비밀번호 조건을 만족하면 로그인
  - 비회원으로 둘러보기 버튼 제공
- 포트폴리오 메인 화면
  - Home / My Profile / Projects / Contact 섹션 앵커 이동
  - 로그아웃 기능
- 프로젝트 슬라이더
  - public/project-img 폴더의 todak 이미지 11장을 좌우 버튼/도트로 탐색
- 연락처 복사
  - Email, Phone 버튼 클릭 시 클립보드 복사
  - 복사 완료 피드백 문구 표시

## 기술 스택

- React 19
- TypeScript
- Vite
- Oxlint

## 로컬 실행

1. 의존성 설치

   npm install

2. 개발 서버 실행

   npm run dev

3. 프로덕션 빌드

   npm run build

4. 빌드 결과 미리보기

   npm run preview

## 프로젝트 구조

src/
- App.tsx: 화면 구성 및 주요 UI 로직
- App.css: 스타일
- main.tsx: 앱 엔트리

public/
- project-img/: 프로젝트 슬라이더 이미지
- jieun-photo.jpg: 프로필 이미지

## 참고

- 프로젝트 이미지는 App.tsx의 projectImages 배열에서 관리합니다.
