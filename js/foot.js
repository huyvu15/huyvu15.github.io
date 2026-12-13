function renderGlutisFooter() {
  document.querySelector('#toggle-menu a')?.setAttribute('aria-label', 'Mở menu');
  document.querySelector('#search-button a')?.setAttribute('aria-label', 'Tìm kiếm');
  var footer = document.getElementById('footer') || document.querySelector('footer');

  if (!footer) return;

  var existingMessage = document.querySelector('.glutis-message-section');
  if (existingMessage) existingMessage.remove();

  var messageSection = document.createElement('section');
  messageSection.className = 'glutis-message-section';
  messageSection.setAttribute('aria-label', 'Đăng ký nhận bản tin');
  messageSection.innerHTML = [
    '<div class="glutis-message-box">',
      '<div class="glutis-message-copy">',
        '<h2>&#272;&#259;ng k&yacute; nh&#7853;n b&#7843;n tin</h2>',
        '<p>Nh&#7853;n nh&#7919;ng b&agrave;i vi&#7871;t m&#7899;i nh&#7845;t v&agrave; n&#7897;i dung &#273;&#7863;c bi&#7879;t g&#7917;i th&#7859;ng &#273;&#7871;n email c&#7911;a b&#7841;n.</p>',
      '</div>',
      '<form class="glutis-message-form" action="https://script.google.com/macros/s/AKfycbwrXSwI_BFfBgx4mDC9goLph9cKTn5VPzJXn9oUxOYlDO_RIXgN94IrwlCjW3B-4YWG/exec" method="post">',
        '<input type="email" name="email" placeholder="Nh&#7853;p email c&#7911;a b&#7841;n..." aria-label="Email" required>',
        '<button type="submit">&#272;&#259;ng k&yacute; ngay <i class="fas fa-paper-plane"></i></button>',
      '</form>',
    '</div>',
    '<div role="status" style="text-align:center"></div>'
  ].join('');
  const form = messageSection.querySelector('form');
  const status = messageSection.querySelector('[role="status"]');
  const button = form.querySelector('button');
  const input = form.elements.email;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    input.readOnly = true;
    status.textContent = 'Đang gửi…';
    try {
      // Apps Script returns an opaque response, so storage cannot be confirmed here.
      await fetch(form.action, {
        method: 'POST',
        mode: 'no-cors',
        body: new FormData(form),
        signal: AbortSignal.timeout(20000)
      });
      status.textContent = 'Đã gửi yêu cầu đăng ký.';
      form.reset();
    } catch {
      status.textContent = 'Chưa gửi được yêu cầu. Vui lòng thử lại.';
    } finally {
      button.disabled = false;
      input.readOnly = false;
    }
  });
  footer.parentNode.insertBefore(messageSection, footer);

  footer.id = 'footer';
  footer.innerHTML = [
    '<div class="glutis-footer-inner">',
      '<div class="glutis-footer-main">',
        '<div class="glutis-footer-brand">',
          '<div class="glutis-footer-logo-row">',
            '<img src="/img/about/logo.png" alt="Blog&#39;s GluTis">',
            '<h3>Blog&#39;s GluTis</h3>',
          '</div>',
          '<p>Chia s&#7867; ki&#7871;n th&#7913;c, kinh nghi&#7879;m v&agrave; nh&#7919;ng &#273;i&#7873;u th&uacute; v&#7883; tr&ecirc;n h&agrave;nh tr&igrave;nh ph&aacute;t tri&#7875;n b&#7843;n th&acirc;n.</p>',
          '<div class="glutis-footer-socials" aria-label="Kết nối">',
            '<a href="https://www.youtube.com/@GluTis15" target="_blank" rel="external nofollow noopener noreferrer" title="YouTube"><i class="fab fa-youtube"></i></a>',
            '<a href="https://github.com/huyvu15/" target="_blank" rel="external nofollow noopener noreferrer" title="GitHub"><i class="fab fa-github"></i></a>',
            '<a href="https://www.linkedin.com/in/huyvu15/" target="_blank" rel="external nofollow noopener noreferrer" title="LinkedIn"><i class="fab fa-linkedin"></i></a>',
            '<a href="mailto:huyv80313@gmail.com" target="_blank" rel="noopener" title="Email"><i class="fas fa-envelope"></i></a>',
          '</div>',
        '</div>',
        '<nav class="glutis-footer-col" aria-label="Điều hướng">',
          '<h4>&#272;i&#7873;u h&#432;&#7899;ng</h4>',
          '<a href="/">Trang ch&#7911;</a>',
          '<a href="/archives/">B&agrave;i vi&#7871;t</a>',
          '<a href="/tags/">Ch&#7911; &#273;&#7873;</a>',
          '<a href="/books/">Kho s&aacute;ch</a>',
          '<a href="/categories/">Danh mục</a>',
        '</nav>',
        '<nav class="glutis-footer-col" aria-label="Thông tin">',
          '<h4>Th&ocirc;ng tin</h4>',
          '<a href="/about/">Gi&#7899;i thi&#7879;u</a>',
          '<a href="/link/">Liên kết</a>',
        '</nav>',
        '<nav class="glutis-footer-col" aria-label="Kết nối">',
          '<h4>K&#7871;t n&#7889;i</h4>',
          '<a href="https://www.youtube.com/@GluTis15" target="_blank" rel="external nofollow noopener noreferrer">YouTube</a>',
          '<a href="https://github.com/huyvu15/" target="_blank" rel="external nofollow noopener noreferrer">GitHub</a>',
          '<a href="mailto:huyv80313@gmail.com" target="_blank" rel="noopener">Email</a>',
        '</nav>',
      '</div>',
      '<div class="glutis-footer-bottom">',
        '<span>&copy; 2026 Blog&#39;s GluTis. All rights reserved.</span>',
      '</div>',
    '</div>'
  ].join('');
}

document.addEventListener('DOMContentLoaded', renderGlutisFooter);
document.addEventListener('pjax:complete', renderGlutisFooter);

function refineHomeLayout() {
  const search = document.querySelector('.home-feed-search');
  const feed = document.getElementById('recent-posts');
  if (!feed || !search || search.dataset.ready) return;
  search.dataset.ready = 'true';
  const projects = document.querySelector('#nav .menus_item > a.group');
  if (projects && projects.nextElementSibling?.matches('.menus_item_child')) {
    const menu = projects.nextElementSibling;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'site-page group';
    toggle.append(...projects.childNodes);
    menu.id = 'journal-projects';
    toggle.setAttribute('aria-controls', menu.id);
    const expand = open => {
      toggle.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
    };
    expand(false);
    projects.replaceWith(toggle);
    toggle.addEventListener('click', () => expand(menu.hidden));
    toggle.parentElement.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) {
        expand(false);
        toggle.focus();
      }
    });
  }
  const menus = document.querySelector('#nav #menus');
  if (menus) {
    menus.before(search);
    search.querySelector('span').textContent = 'Tìm kiếm';
  }
  const nav = feed.querySelector('.journal-topics');
  const cards = feed.querySelector('.topic-cards');
  if (nav && cards) {
    const original = document.createDocumentFragment();
    nav.addEventListener('click', event => {
      const button = event.target.closest('button[data-topic]');
      if (!button || button.getAttribute('aria-pressed') === 'true') return;
      const topic = button.dataset.topic;
      for (const item of nav.querySelectorAll('button')) {
        item.setAttribute('aria-pressed', String(item === button));
      }
      if (!original.childNodes.length) {
        while (cards.nextSibling) original.append(cards.nextSibling);
      } else {
        while (cards.nextSibling) cards.nextSibling.remove();
      }
      if (!topic) {
        feed.append(original);
        return;
      }
      for (const entry of cards.content.children) {
        if (entry.dataset.tags.split('|').includes(topic)) feed.append(entry.cloneNode(true));
      }
    });
  }
  search.addEventListener('click', () => document.querySelector('#search-button a')?.click());
  if (/Mac|iPhone|iPad/.test(navigator.platform)) search.querySelector('kbd').textContent = '⌘ K';
  document.querySelector('[data-sidebar-theme]')?.addEventListener('click', () => {
    document.getElementById('darkmode')?.click();
  });
}
document.addEventListener('pjax:complete', refineHomeLayout);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', refineHomeLayout, { once: true });
} else {
  refineHomeLayout();
}

function openFeedSearch(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey ||
      event.key.toLowerCase() !== 'k' || event.defaultPrevented) return;
  const trigger = document.querySelector('.home-feed-search');
  if (!trigger) return;
  event.preventDefault();
  if (!event.repeat && !document.querySelector('#local-search .search-dialog')?.getClientRects().length) {
    trigger.click();
  }
}
document.removeEventListener('keydown', window.openFeedSearchHandler);
window.openFeedSearchHandler = openFeedSearch;
document.addEventListener('keydown', openFeedSearch);
