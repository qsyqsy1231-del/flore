# FLORE — Project Archive

결혼식에 사용된 꽃을 회수해 하객 답례품으로 재구성하는 꽃 재사용 서비스 **FLORE**의 프로젝트 아카이브 웹사이트입니다.
데이터시각화와정보디자인 II · 시각영상디자인과 박소율 · 염지우 · 최지안

- 페이지: Home / Process / Data / Outcome (해시 라우팅 — `#process`, `#data`, `#outcome`)
- 스택: React 19 + Vite 8 (외부 라우터·UI 라이브러리 없음)

## 로컬 실행

Node.js **20.19 이상** (권장 22)이 필요합니다.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ 에 배포용 파일 생성
npm run preview    # 빌드 결과 미리보기 (http://localhost:4173)
npm run lint       # 코드 점검
```

## GitHub + Vercel 배포

1. 이 폴더를 그대로 GitHub 저장소에 올립니다. (`node_modules`, `dist`는 `.gitignore`로 제외됩니다.)
   ```bash
   git init
   git add .
   git commit -m "FLORE project archive"
   git branch -M main
   git remote add origin https://github.com/<계정>/<저장소>.git
   git push -u origin main
   ```
2. [vercel.com](https://vercel.com) → **Add New… → Project** → 저장소 선택 → **Import**
3. 설정은 `vercel.json`에 들어 있어 따로 바꿀 것이 없습니다.
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy**를 누르면 끝입니다. 이후 `main`에 push할 때마다 자동으로 다시 배포됩니다.

해시 라우팅을 쓰기 때문에 새로고침해도 404가 나지 않으며, 별도의 리라이트 설정이 필요 없습니다.

## 폴더 구조

```
flore-archive/
├─ index.html                 # 페이지 제목 · 설명 · 파비콘 · 폰트(Pretendard CDN)
├─ vercel.json                # Vercel 빌드 설정
├─ vite.config.js
├─ package.json
├─ public/
│  ├─ favicon.svg
│  ├─ images/                 # 사이트에 쓰이는 모든 이미지
│  └─ videos/                 # 소개 영상을 넣을 자리 (현재 비어 있음)
└─ src/
   ├─ main.jsx · App.jsx      # 진입점 · 페이지 전환
   ├─ content/projectData.js  # ★ 모든 텍스트 · 수치 · 이미지 연결 (내용 수정은 여기서)
   ├─ sections/               # 페이지별 화면 (Overview=Home, Process, Data, Outcome …)
   ├─ components/
   │  ├─ layout/              # 헤더 · 푸터 · 목차가 있는 페이지 틀
   │  ├─ charts/              # 막대 · 꺾은선 · 누적 · 범위 차트
   │  ├─ diagrams/            # 직접 그린 다이어그램 · 인포그래픽
   │  └─ ui/                  # 이미지 슬롯 · 라이트박스 등
   ├─ hooks/                  # 라우팅 · 스크롤
   └─ styles/global.css       # 디자인 토큰 · 전체 스타일
```

## 내용 수정하기

- **텍스트 · 수치:** `src/content/projectData.js`에서 바로 고치면 됩니다.
- **이미지 추가 · 교체:** `public/images/`에 파일을 넣고 `projectData.js`에서 `img('파일명.jpg', '설명')`으로 연결합니다.
- **아직 비어 있는 자리 (Outcome → 04-2 최종 디자인)**
  - 소개 영상: `public/videos/flore-video.mp4`에 넣고, `finalDesign.video.src`를 `` `${BASE}videos/flore-video.mp4` ``로 바꿉니다.
  - 판넬 · 태그 디자인: `public/images/04-panel.jpg`, `04-tag.jpg`를 넣고 `slot(...)`을 `img(...)`로 바꿉니다.
  - 비어 있는 동안에는 "여기에 넣으면 표시됩니다" 안내 칸이 보입니다.

## 참고

- 폰트(Pretendard)는 jsDelivr CDN에서 불러옵니다.
- 데이터 출처는 각 차트 아래에 표기되어 있습니다.
