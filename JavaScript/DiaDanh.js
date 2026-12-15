document.addEventListener('DOMContentLoaded', () => {
  // 1. Tương tác Bản đồ 3 miền ở Trang 01
  const mapNodes = document.querySelectorAll('[data-map-region]');
  const regionCards = document.querySelectorAll('[data-region-card]');

  function highlightRegion(regionKey) {
    mapNodes.forEach(node => {
      node.classList.toggle('active', node.dataset.mapRegion === regionKey);
    });
    regionCards.forEach(card => {
      card.classList.toggle('active', card.dataset.regionCard === regionKey);
    });
  }

  mapNodes.forEach(node => {
    node.addEventListener('mouseenter', () => highlightRegion(node.dataset.mapRegion));
    node.addEventListener('click', () => {
      const targetUrl = node.dataset.href;
      if (targetUrl) window.location.href = targetUrl;
    });
  });

  regionCards.forEach(card => {
    card.addEventListener('mouseenter', () => highlightRegion(card.dataset.regionCard));
    card.addEventListener('click', () => {
      const targetUrl = card.dataset.href;
      if (targetUrl) window.location.href = targetUrl;
    });
  });

  // 2. Bộ lọc thẻ tức thì (Filter Tabs + Dropdown + Tìm kiếm) cho Trang 2, 3, 4, 6
  const filterTabs = document.querySelectorAll('.filter-tab');
  const filterSelects = document.querySelectorAll('.filter-select');
  const localSearchInput = document.getElementById('localPlaceSearch');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const placeCards = document.querySelectorAll('.place-card');

  let activeTabCategory = 'all';

  function filterDirectoryCards() {
    if (!placeCards.length) return;
    const keyword = (localSearchInput ? localSearchInput.value : '').toLowerCase().trim();

    placeCards.forEach(card => {
      let matchesTab = (activeTabCategory === 'all') || (card.dataset.category === activeTabCategory);
      let matchesSelects = true;

      filterSelects.forEach(select => {
        const key = select.dataset.filterKey;
        const val = select.value;
        if (val !== 'all' && card.dataset[key] && card.dataset[key] !== val) {
          matchesSelects = false;
        }
      });

      const cardText = card.textContent.toLowerCase();
      const matchesKeyword = !keyword || cardText.includes(keyword);

      if (matchesTab && matchesSelects && matchesKeyword) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeTabCategory = tab.dataset.filter || 'all';
      filterDirectoryCards();
    });
  });

  filterSelects.forEach(select => {
    select.addEventListener('change', filterDirectoryCards);
  });

  if (localSearchInput) {
    localSearchInput.addEventListener('input', filterDirectoryCards);
  }

  if (globalSearchInput) {
    globalSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && globalSearchInput.value.trim()) {
        if (localSearchInput) {
          localSearchInput.value = globalSearchInput.value;
          filterDirectoryCards();
        } else {
          window.location.href = 'trang2-mien-bac.html';
        }
      }
    });
  }

  // 3. Chuyển Tab 4 Mùa (Xuân / Hạ / Thu / Đông) tại Trang 07
  const seasonBtns = document.querySelectorAll('[data-season-btn]');
  const seasonPanels = document.querySelectorAll('[data-season-panel]');
  const seasonInfoBoxes = document.querySelectorAll('[data-season-info]');

  function activateSeason(seasonKey) {
    seasonBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.seasonBtn === seasonKey);
    });
    seasonPanels.forEach(panel => {
      panel.classList.toggle('active', panel.dataset.seasonPanel === seasonKey);
    });
    seasonInfoBoxes.forEach(box => {
      box.style.display = (box.dataset.seasonInfo === seasonKey) ? 'block' : 'none';
    });
  }

  seasonBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activateSeason(btn.dataset.seasonBtn);
    });
  });

  // Hỗ trợ bấm vào các thẻ "Các mùa khác trong năm" ở cuối Trang 07
  document.querySelectorAll('[data-jump-season]').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      activateSeason(card.dataset.jumpSeason);
      window.scrollTo({ top: 320, behavior: 'smooth' });
    });
  });

  // 4. Cập nhật trạng thái Active của mục lục khi cuộn trang (Trang 05 & Trang 08)
  const tocLinks = document.querySelectorAll('.toc-link');
  tocLinks.forEach(link => {
    link.addEventListener('click', () => {
      tocLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
});
