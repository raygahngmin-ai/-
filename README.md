# GREEN DATA LAB
지속가능한 디지털 소비를 위한 학생 참여 프로젝트 웹앱입니다.

## 파일
- `index.html`: 웹사이트 구조
- `style.css`: 반응형 디자인
- `script.js`: 실천 체크리스트 및 브라우저 내 기록 저장

## GitHub Pages 배포
1. 세 파일을 GitHub 저장소 최상위(root)에 업로드합니다.
2. **Settings → Pages**로 이동합니다.
3. **Deploy from a branch**를 선택합니다.
4. Branch `main`, 폴더 `/(root)`를 선택하고 Save를 누릅니다.

## 데이터 저장 안내
현재 체크 기록은 각 사용자의 브라우저 `localStorage`에 저장됩니다. 여러 학생의 기록을 함께 집계하려면 별도의 데이터베이스 연동이 필요합니다.
