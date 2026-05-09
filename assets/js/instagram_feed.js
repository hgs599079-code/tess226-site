/**
 * Instagram Feed Loader
 *
 * 동작:
 * 1. assets/data/instagram.json 에서 게시물 데이터 fetch
 * 2. 성공 시: 동적으로 그리드 렌더링 (Meta Graph API 결과)
 * 3. 실패/없음: HTML에 작성된 fallback 카드 그대로 유지 (대표 이미지)
 *
 * 데이터 갱신: collectors/instagram_feed.py 가 매일 1회 실행
 *  - Meta Graph API → JSON → assets/data/instagram.json 덮어쓰기
 *  - 따라서 사용자는 사이트 코드 수정 없이 최신 게시물 노출
 */

(function () {
  'use strict';

  const FEED_URL = 'assets/data/instagram.json';
  const MAX_POSTS = 6;
  const TARGET_ID = 'instagram-feed';

  function escapeHtml(s) {
    return (s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function truncate(s, n) {
    if (!s) return '';
    return s.length > n ? s.substring(0, n) + '…' : s;
  }

  function renderPost(post) {
    const img = post.thumbnail_url || post.media_url;
    const isVideo = post.media_type === 'VIDEO';
    const caption = escapeHtml(truncate(post.caption || '', 80));
    const permalink = post.permalink || 'https://instagram.com/tess226_poolvilla_official';

    return `
      <a href="${permalink}" target="_blank" rel="noopener" class="ig-item ig-live">
        <img src="${img}" alt="${caption}" loading="lazy">
        ${isVideo ? '<span class="ig-video-badge">▶</span>' : ''}
        <div class="ig-overlay">
          <span class="ig-caption">${caption}</span>
        </div>
      </a>
    `;
  }

  async function loadFeed() {
    const target = document.getElementById(TARGET_ID);
    if (!target) return;

    try {
      const res = await fetch(FEED_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (!data || !Array.isArray(data.posts) || data.posts.length === 0) {
        // 데이터는 있으나 게시물 없음 → fallback 유지
        return;
      }

      // 최대 N개만 렌더링
      const posts = data.posts.slice(0, MAX_POSTS);
      target.innerHTML = posts.map(renderPost).join('');
      target.dataset.loaded = 'true';
      target.dataset.fetchedAt = data.fetched_at || '';

      console.log(`[Instagram] ${posts.length}개 게시물 로드 (${data.fetched_at})`);
    } catch (err) {
      // fallback 카드 그대로 유지
      console.info('[Instagram] 라이브 피드 로드 실패 (fallback 카드 표시):', err.message);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadFeed);
  } else {
    loadFeed();
  }
})();
