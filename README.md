# Float Chat (개인 프로젝트)

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)

> 실시간 개인 · 그룹 채팅을 지원하는 웹 메신저 프로젝트

## 🌐 Live Demo

- 웹 서비스: [Float Chat 바로가기](https://float-chat-vdc1.onrender.com)
- 데스트톱 앱: [GitHub Releases](https://github.com/jeongsangtae/float-chat/releases/latest)

**테스트 계정**

- 이메일: test@test.com
- 비밀번호: 123123

※ 테스트 계정은 여러 사용자가 함께 사용하는 계정으로, 테스트 과정에서 데이터가 변경될 수 있습니다.

## 📖 프로젝트 소개

- Float Chat은 실시간 개인 채팅과 그룹 채팅을 제공하는 웹 채팅 서비스

- Socket.IO를 이용한 실시간 통신

- JWT 기반 사용자 인증

- Zustand를 활용한 전역 상태 관리

- MongoDB를 이용한 데이터 저장

- 단순 채팅뿐 아니라 실제 메신저에서 사용하는 기능들을 구현하는 것을 목표로 제작

**구현 기능**

- 친구 검색 및 친구 요청
- 온라인 친구 표시
- 실시간 개인/그룹 채팅
- 그룹 채팅 생성 및 관리
- 그룹 채팅 역할 관리 (호스트 / 관리자 / 멤버)
- 호스트 권한 위임
- 관리자 권한 부여 / 회수
- 그룹 멤버 강제 퇴장
- 그룹 초대 및 나가기
- 호스트 나가기 및 권한 위임
- 그룹 공지 작성 / 수정 / 삭제
- 사용자 프로필 수정
- 프로필 변경 실시간 동기화
- 알림 시스템
- 다양한 UI 테마 지원
- 드래그 앤 드롭을 이용한 그룹 채팅 순서 변경
- 반응형 UI
- Electron 데스크톱 앱 추가

## 🎯 프로젝트 목표

- 실제 메신저와 유사한 기능 구현
- Socket.IO 기반 실시간 데이터 동기화
- Zustand를 활용한 상태 관리 구조 설계 경험
- JWT 인증 및 토큰 관리 구현
- TypeScript 기반의 타입 안정성 확보 및 설계 경험
- 컴포넌트 및 Store 리팩토링 경험

## 📷 화면

### 🏠 메인 화면

<img src="./images/main.png" width="900"/>

- 친구 목록 및 온라인 친구 상태 확인
- 친구 검색 및 친구 관리
- 다이렉트 채팅 목록
- 알림 및 다양한 UI 테마 변경 지원

---

### 💬 개인 채팅

<img src="./images/direct-chat.png" width="900"/>

- 실시간 메시지 송수신
- 읽지 않은 메시지 및 최신 메시지 알림
- 사용자 프로필 패널 제공
- 공통 그룹 및 공통 친구 정보 확인

---

### 👥 그룹 채팅

<img src="./images/group-chat.png" width="900"/>

- 실시간 그룹 채팅
- 그룹 공지 작성 및 수정 (호스트 전용)
- 그룹 참여 인원 및 그룹 정보 확인
- 그룹 생성일 표시

---

### 👤 프로필 및 계정 관리

<img src="./images/profile-edit.png" width="900"/>
<img src="./images/account.png" width="900"/>

- 닉네임 수정
- 아바타 색 또는 아바타 이미지 변경
- 비밀번호 변경
- 계정 삭제
- 변경된 프로필 정보 실시간 동기화

## ✨ 주요 기능

### 👤 회원

- 회원가입
- 로그인
- JWT 인증
- Access Token 재발급
- 로그아웃

### 🤝 친구

- 친구 검색 / 요청
- 친구 수락 / 거절 / 삭제
- 온라인 친구 표시
- 실시간 프로필 변경 반영

### 💬 개인 채팅

- 개인 채팅방 생성
- 실시간 메시지 송수신
- 최신 메시지 / 읽지 않은 메시지로 이동
- 채팅방 닫기
- 사용자 프로필 확인
- 공통 친구 및 공통 그룹 정보 확인

### 👥 그룹 채팅

- 그룹 생성 / 수정 / 삭제
- 호스트 / 관리자 / 멤버 역할 관리
- 호스트 권한 위임
- 관리자 권한 부여 / 회수
- 그룹 멤버 강제 퇴장
- 그룹 초대 / 나가기
- 호스트 나가기 시 새로운 호스트 지정
- 공지 작성 / 수정 / 삭제 (호스트 / 관리자)
- 실시간 그룹 채팅
- 최신 메시지 / 읽지 않은 메시지로 이동
- 그룹 정보 및 참여 인원 확인

### 🔔 알림

- 친구 요청 알림
- 그룹 초대 알림
- 메시지 알림
- 알림 목록 관리
- 알림 전체 삭제

## 🛠️ 기술 스택

### Frontend

React · TypeScript · Zustand · React Router · DnD Kit · Socket.IO Client · React Toastify · Electron

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![DnD Kit](https://img.shields.io/badge/DnD_Kit-7C3AED?style=for-the-badge)
![Socket.IO Client](https://img.shields.io/badge/Socket.IO_Client-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![React Toastify](https://img.shields.io/badge/React_Toastify-FF6C37?style=for-the-badge)
![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
[![CI](https://github.com/jeongsangtae/float-chat/actions/workflows/ci.yml/badge.svg)](https://github.com/jeongsangtae/float-chat/actions/workflows/ci.yml)

### Backend

Node.js · Express · Socket.IO · JWT · bcrypt

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![bcrypt](https://img.shields.io/badge/bcrypt-2E8B57?style=for-the-badge)

### Database

MongoDB

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

## 📂 프로젝트 구조

```text
frontend/
├── components      # UI 컴포넌트
├── pages           # 페이지
├── store           # Zustand Store
└── utils           # 공통 함수

backend/
├── data            # MongoDB 관련
├── middlewares     # JWT 인증
├── routes          # API
└── utils           # 공통 함수
```

## ⚡ 실시간 기능

Socket.IO를 이용하여 다음 기능을 실시간으로 동기화

- 친구 요청
- 친구 삭제
- 친구 수락
- 온라인 상태 변경
- 프로필 변경
- 개인 채팅방 생성
- 그룹 채팅방 초대
- 그룹 채팅방 정보 수정
- 그룹 채팅방 삭제
- 그룹 채팅방 공지 수정
- 그룹 채팅 멤버 입장 / 퇴장
- 그룹 채팅 역할 변경
- 호스트 권한 위임
- 관리자 권한 부여 / 회수
- 그룹 멤버 강제 퇴장
- 메시지 수신

## 🛠️ 트러블 슈팅

### 🔁 Socket 이벤트 중복 등록

**문제**

- 화면 이동 시 socket.on()이 여러 번 등록되어 동일 이벤트가 중복 실행되는 문제가 발생

**원인**

- 화면 이동 및 Store 함수 재호출 시 기존 이벤트 리스너를 제거하지 않아 동일한 이벤트가 계속 누적됨

**해결**

- socket.off()로 기존 리스너를 제거한 뒤 socket.on()을 등록하는 방식으로 중복 등록을 방지

---

### ♻️ Zustand Store 구조 개선

**문제**

- 여러 Store 내의 함수와 Socket 이벤트에서 동일한 상태 변경 로직이 반복됨

**원인**

- 동일한 상태 변경 로직을 각각의 액션 함수와 Socket 이벤트에서 개별적으로 구현하여 코드 중복이 발생

**해결**

- 공통 상태 변경 로직을 별도 함수로 분리하여 액션 함수와 Socket 이벤트에서 함께 재사용

---

### 📌 그룹 채팅 순서 저장

**문제**

- 새로 생성한 그룹 채팅방이 항상 상단에 추가되어 사용자가 원하는 순서를 유지할 수 없었음

**원인**

- 그룹 채팅 순서를 클라이언트 상태에서만 관리하여 새로고침 또는 재조회 시 서버의 기본 정렬 순서로 다시 조회됨

**해결**

- DnD Kit을 이용해 순서를 변경하고 변경된 순서를 사용자별로 DB에 저장

---

### 👤 실시간 프로필 변경 동기화

**문제**

- 동일한 사용자 정보가 여러 Store에 분산되어 있어 프로필 수정 시 일부 화면에만 반영되는 문제가 발생

**원인**

- 사용자 정보를 사용하는 각 Store가 독립적으로 상태를 관리하여 프로필 변경 시 모든 Store가 함께 갱신되지 않음

**해결**

- Socket.IO 이벤트를 이용하여 각 Store에서 해당 사용자의 정보를 찾아 동시에 갱신하도록 구현

## 🚀 실행 방법

### 1. 프로젝트 클론

```
git clone https://github.com/jeongsangtae/float-chat.git
```

### 2. 환경 변수 설정

각 디렉터리의 .env.example 파일을 참고하여 .env 파일을 생성하고 환경 변수를 설정합니다.

Backend (backend/.env)

```
ACCESS_TOKEN_KEY=your_access_token_secret
REFRESH_TOKEN_KEY=your_refresh_token_secret
NODE_ENV=development
```

Frontend (frontend/.env)

```
VITE_API_URL=http://localhost:3000
```

※ MongoDB는 기본적으로 로컬 주소(mongodb://127.0.0.1:27017)에 연결됩니다. MongoDB Atlas를 사용하는 경우 MONGODB_URI에 본인의 연결 URI를 설정해야 합니다.

### 3. 의존성 설치 및 실행

Backend

```bash
cd backend
npm install
npm start
```

Frontend (Web)

```bash
cd frontend
npm install
npm run dev
```

Frontend (Electron)

```bash
cd frontend
npm install
npm run electron:dev
```

※ Backend와 Frontend는 별도의 터미널에서 실행합니다. Electron 실행 시에도 Backend는 별도로 실행해야 합니다.

## 🖥️ Electron 데스크톱 앱

Float Chat을 Windows 데스크톱 앱으로 사용할 수 있습니다.

- **다운로드:** [FloatChat Windows 설치 파일](https://github.com/jeongsangtae/float-chat/releases/tag/v1.1.0)
- **설치 방법:** 설치 파일을 다운로드한 후 실행합니다.
- **요구 사항:** Windows x64

웹 버전과 마찬가지로 기존 Float Chat 백엔드에 연결됩니다.

## 📌 추후 구현 예정

- [x] 호스트 권한 위임 기능
- [x] 관리자 권한 부여 / 회수 기능
- [x] 호스트 나가기 기능 (권한 위임 기능 포함)
- [x] 그룹 채팅방 특정 멤버 강제 퇴장
- [x] Render + MongoDB Atlas를 이용한 서비스 배포
- [x] Electron 기반 Desktop App 지원
- [x] 데스크톱 화면 반응형 개선
- [ ] 메시지 읽음 표시
- [ ] 알림 읽음 표시
- [ ] 이메일 인증
- [ ] 모바일 반응형 개선
