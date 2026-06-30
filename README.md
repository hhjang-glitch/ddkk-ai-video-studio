# DDKK AI Video Studio

Google Drive의 `DDKK` 폴더를 제작 저장소로 쓰는 AI 영상 제작 원스톱 웹앱입니다. 소스는 정적 파일만으로 구성되어 GitHub Pages에 바로 올릴 수 있고, 다른 PC에서는 `ddkk-project-state.json`을 불러와 같은 지점에서 이어갈 수 있습니다.

## 주요 기능

- 10단계 제작 파이프라인: 각색, 샷리스트, 스토리보드, 생성, 오디오, Drive, 편집, 검수, 업로드, 효율화
- 제작 원장: 모델, 프롬프트, 시드, 결과 경로, 비용, 상태를 CSV로 관리
- 수동 개입 UI: 포털형 AI 도구에서 받은 이미지·영상·음성 파일을 단계별로 등록
- Drive-ready 내보내기: 프로젝트 JSON, 원장 CSV, 샷리스트 CSV, 에셋 CSV 다운로드
- 테스트 패키지: K-pop 웹드라마 `리셋 라인` 3화 시리즈 기획, 에셋, 샷 큐

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다.
2. 이 폴더의 파일을 저장소 루트에 커밋합니다.
3. GitHub 저장소의 `Settings > Pages`에서 `Deploy from a branch`를 선택합니다.
4. 브랜치는 `main`, 폴더는 `/root`로 설정합니다.
5. 배포 URL에서 앱을 열고 `테스트 패키지` 또는 `Drive 패키지`를 사용합니다.

## Google Drive 운영 규칙

권장 폴더 구조:

```text
DDKK/
  ai-video-studio/
    ddkk-project-state.json
    ledger.csv
    shotlist.csv
    assets.csv
  projects/
    reset-line/
      01_script/
      02_shotlist/
      03_storyboard/
      04_assets/
        images/
        video/
        audio/
      05_edit/
      reports/
```

다른 PC에서 이어받기:

1. GitHub Pages 앱을 엽니다.
2. Drive의 `DDKK/ai-video-studio/ddkk-project-state.json`을 다운로드합니다.
3. 앱 왼쪽 메뉴의 `이어받기 불러오기`로 JSON을 불러옵니다.
4. 새로 만든 산출물을 다시 Drive의 같은 프로젝트 폴더에 업로드합니다.

## 자동 생성 API 연결

정적 앱에는 API 키를 저장하지 않습니다. 실제 자동 생성은 별도 백엔드를 두고 `/api/generate`로 연결하세요.

필수 원칙:

- API 키, OAuth 토큰, 결제 정보는 브라우저 앱이나 GitHub 저장소에 저장하지 않습니다.
- 최종 YouTube 공개, AI 표시 토글, 공개 댓글 게시는 사람이 직접 승인합니다.
- 백엔드는 작업 결과를 Drive 경로와 원장에 다시 기록하는 역할만 맡깁니다.

요청 예시는 `data/backend-api-contract.md`를 참고하세요.

## 테스트 콘텐츠

`data/series_bible.md`에는 20-30대 YouTube 타깃의 3화, 회당 10분 실사급 웹드라마 `리셋 라인` 테스트 시나리오가 들어 있습니다. 모든 인물과 그룹은 허구이며 실제 K-pop 아이돌이나 기획사를 닮지 않도록 네거티브 프롬프트를 포함했습니다.
