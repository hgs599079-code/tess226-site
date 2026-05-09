# TESS 226 POOLVILLA — 자체 홈페이지 (시나리오 C 시안)

레드콩 협의 결과와 무관하게 미리 구축한 **자체 홈페이지 시안**입니다. 추후 디자인·콘텐츠 수정 가능.

## 파일 구조

```
website/
├── index.html              ← 단일 페이지 (8개 섹션)
├── assets/
│   ├── css/style.css       ← 스타일시트
│   ├── js/                 ← (향후 기능 추가)
│   └── images/             ← 친구 사진·동영상 자산 위치
└── README.md
```

## 8개 섹션 구성

1. **Hero** — 풀스크린 비주얼 + 슬로건
2. **About** — 소개 + 외부 전경
3. **Facilities** — 6개 시설 카드 (수영장·스파·BBQ·오션뷰·와이파이·주차)
4. **Gallery** — 갤러리 그리드 (Masonry 형태)
5. **Rooms & Rates** — 주중/주말/일요 요금 안내
6. **Booking** — 직예약(추천) / 네이버 / OTA 5개
7. **Location** — 주소 + 오시는 길 + 주변 명소 + 지도
8. **Contact** — 전화 / 카톡채널 / 인스타

## 디자인 컨셉

- **타겟**: 20~30대 커플·친구·가족
- **컬러**: 동해 네이비(#0a3d62) + 따뜻한 골드(#f5b041) + 모래톤 회백
- **타입**: Pretendard / Apple SD Gothic Neo (한글 가독성 최적)
- **반응형**: 모바일 우선 (768px 기준 분기)
- **외부 의존성 없음**: 단일 HTML + CSS, 즉시 배포 가능

## 콘텐츠 교체 위치 (TODO)

`index.html` 내 `<!-- TODO: ... -->` 주석 위치에 친구 자산 교체:

| 위치 | 교체 대상 | 권장 사양 |
|------|----------|---------|
| Hero | 객실/풀빌라 메인 동영상 또는 이미지 | 1920x1080 mp4 / 또는 jpg |
| About | 외부 전경 사진 1장 | 4:3 비율 1200x900 |
| Gallery | 객실·수영장·스파·BBQ·오션뷰·야경·외부전경 8~12장 | 1200x800~1600 |

이미지 파일은 `assets/images/` 에 배치 후 `<img src="assets/images/파일명.jpg">` 로 연결.

## 브라우저 미리보기

다음 명령으로 즉시 미리보기 (Python 3 내장 서버):

```powershell
cd C:\Personal\tess226_ops\website
python -m http.server 8000
```

브라우저에서 http://localhost:8000 접속.

또는 `index.html` 파일을 더블클릭하여 브라우저에서 직접 열기.

## 배포 옵션

### 1. Cloudflare Pages (무료, 추천)
```powershell
# Cloudflare 계정 생성 후
# https://pages.cloudflare.com 에서 GitHub 연동 또는 직접 업로드
```
- 도메인 연결 가능 (tess226.com)
- HTTPS 자동
- 글로벌 CDN

### 2. 기존 호스팅 그대로 사용
- 기존 `tess226.com` FTP에 `website/*` 업로드
- 기존 PHP 페이지 백업 후 교체

### 3. GitHub Pages
- GitHub 저장소 생성 → Settings → Pages 활성화
- `website/` 디렉토리를 root로 지정

## 향후 기능 추가 (Stage 6+)

- [ ] 자체 PG 직결 (토스페이먼츠) — DDNAYO 임베드 대체
- [ ] 후기 위젯 (네이버 플레이스 후기 자동 노출)
- [ ] 인스타그램 피드 임베드
- [ ] 다국어 (영어 — 외국인 손님 대응)
- [ ] 챗봇 (Claude API 연동, FAQ 자동응답)
- [ ] SEO 메타 강화 + sitemap.xml
- [ ] 픽셀·GA4 추적 코드

## 디자인 수정 가이드

`assets/css/style.css` 상단 `:root` 변수만 수정하면 전체 컬러 톤 변경 가능:

```css
:root {
  --primary: #0a3d62;    /* 메인 컬러 */
  --accent: #f5b041;     /* 강조 컬러 */
  --text: #1a1a2e;       /* 본문 */
  /* ... */
}
```
