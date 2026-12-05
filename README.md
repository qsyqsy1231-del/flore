# FLORE — Project Archive

결혼식에 사용된 꽃을 회수해 하객 답례품으로 재구성하는 꽃 재사용 서비스 **FLORE**의 프로젝트 아카이브 웹사이트입니다.
데이터시각화와정보디자인 II · 시각영상디자인과 박소율 · 염지우 · 최지안

## GitHub Pages로 올리는 법 (빌드 필요 없음)

이 폴더는 **이미 빌드된 완성본**입니다. 그대로 올리면 바로 사이트가 열립니다.

1. GitHub에서 새 저장소를 만듭니다. (예: `flore-archive`, Public)
2. 저장소 화면의 **Add file → Upload files**에 이 폴더 **안의 내용 전체**를 끌어다 놓고 **Commit changes**를 누릅니다.
   - `index.html`이 저장소 맨 위(루트)에 있어야 합니다.
   - 숨김 파일 `.nojekyll`도 함께 올라가야 합니다. (macOS Finder에서 `Cmd + Shift + .`으로 보이게 할 수 있어요. 빠져도 사이트는 대부분 정상 작동합니다.)
3. 저장소의 **Settings → Pages** → Build and deployment
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)** → **Save**
4. 1–2분 뒤 `https://<계정>.github.io/<저장소이름>/` 에서 사이트가 열립니다.

터미널을 쓴다면:

```bash
cd flore-archive
git init
git add .
git commit -m "FLORE project archive"
git branch -M main
git remote add origin https://github.com/<계정>/<저장소>.git
git push -u origin main
```

## 폴더 구성

```
flore-archive/
├─ index.html · assets/      # 빌드된 사이트 (수정하지 마세요)
├─ images/ · videos/ · favicon.svg
├─ .nojekyll                 # GitHub Pages가 파일을 그대로 서비스하도록 하는 설정
└─ source/                   # React 원본 코드 — 내용을 고칠 때 사용
```

## 내용을 고치고 싶을 때

`source/` 폴더에 React 원본이 들어 있습니다. 자세한 방법은 `source/README.md`를 보세요.

1. `source/src/content/projectData.js`에서 글 · 수치를 고칩니다.
2. `source` 폴더에서 `npm install` → `npm run build`
3. 새로 생긴 `source/dist/` **안의 내용**으로 저장소 루트의 `index.html`, `assets/`, `images/`를 덮어쓰고 다시 올립니다.
