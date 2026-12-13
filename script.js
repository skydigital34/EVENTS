(() => {
  const navButtons = document.querySelectorAll('[data-nav]')
  const dropdownToggles = document.querySelectorAll('[data-dropdown-toggle]')
  const dropdownMenus = document.querySelectorAll('.nav-dropdown')
  const mobileToggle = document.getElementById('mobile-menu-toggle')
  const mobileDrawer = document.getElementById('mobile-drawer')
  const categoryTiles = document.querySelectorAll('.category-tile')
  const cycleBtn = document.getElementById('cycle-category-btn')
  const dockButtons = document.querySelectorAll('[data-dock]')
  const saveButtons = document.querySelectorAll('[data-save-btn]')
  const saveLabels = document.querySelectorAll('[data-save-label]')
  const shareButtons = document.querySelectorAll('[data-share-btn]')
  const enquiryButtons = document.querySelectorAll('[data-enquiry]')

  const toastBanner = document.getElementById('toast-banner')
  const modal = document.getElementById('enquiry-modal')
  const modalClose = document.getElementById('modal-close-btn')
  const modalDone = document.getElementById('modal-done-btn')
  const modalFormView = document.getElementById('modal-form-view')
  const modalSuccessView = document.getElementById('modal-success-view')
  const modalTopicBadge = document.getElementById('modal-topic-badge')
  const enquiryForm = document.getElementById('enquiry-form')
  const successHeading = document.getElementById('success-heading')
  const successCopy = document.getElementById('success-copy')

  let activeCategory = 0
  let isSaved = false
  let toastTimer = null

  function showToast(message) {
    if (!toastBanner || !message) return
    toastBanner.textContent = message
    toastBanner.hidden = false
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true
    }, 3200)
  }

  function closeAllDropdowns() {
    dropdownMenus.forEach((menu) => {
      menu.hidden = true
    })
    dropdownToggles.forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false')
    })
  }

  function setActiveNav(name) {
    navButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.nav === name)
    })
  }

  const heroSection = document.getElementById('top')
  const aboutSection = document.getElementById('about')
  const servicesSection = document.getElementById('services')
  const gallerySection = document.getElementById('gallery')
  const aboutReveals = document.querySelectorAll('.about-reveal')
  const pavilionCards = document.querySelectorAll('.pavilion-card')

  function scrollToSection(el) {
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return
    mobileDrawer.hidden = true
    mobileToggle?.setAttribute('aria-expanded', 'false')
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetName = btn.dataset.nav
      const isMobileDrawerItem = btn.classList.contains('mobile-nav-item')
      setActiveNav(targetName)

      const dropdownId = btn.dataset.dropdownToggle
      if (dropdownId) {
        e.stopPropagation()
        const menu = document.getElementById(dropdownId)
        const willOpen = menu.hidden
        closeAllDropdowns()
        menu.hidden = !willOpen
        btn.setAttribute('aria-expanded', String(willOpen))
      } else {
        closeAllDropdowns()
        closeMobileDrawer()
        if (targetName === 'About Us') {
          scrollToSection(aboutSection)
        } else if (targetName === 'Gallery') {
          scrollToSection(gallerySection)
        } else if (targetName === 'Home') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else if (isMobileDrawerItem && targetName === 'Services') {
          scrollToSection(servicesSection)
        } else if (isMobileDrawerItem && targetName === 'Events') {
          scrollToSection(aboutSection)
        }
      }
    })
  })

  document.querySelectorAll('[data-nav-reset]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault()
      setActiveNav('Home')
      closeAllDropdowns()
      closeMobileDrawer()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  })

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation()
      const willOpen = mobileDrawer.hidden
      mobileDrawer.hidden = !willOpen
      mobileToggle.setAttribute('aria-expanded', String(willOpen))
    })
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown-wrap')) {
      closeAllDropdowns()
    }
    if (
      mobileDrawer &&
      !mobileDrawer.hidden &&
      !e.target.closest('.navbar-wrap')
    ) {
      closeMobileDrawer()
    }
  })

  function selectCategory(idx, notify = true) {
    activeCategory = idx
    categoryTiles.forEach((tile) => {
      const match = Number(tile.dataset.categoryIdx) === idx
      tile.classList.toggle('is-selected', match)
      if (match && notify) {
        showToast(`${tile.dataset.categoryName}: ${tile.dataset.categoryTagline}`)
      }
    })
  }

  categoryTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      selectCategory(Number(tile.dataset.categoryIdx), true)
    })
  })

  document.querySelectorAll('[data-select-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllDropdowns()
      selectCategory(Number(btn.dataset.selectCategory), true)
    })
  })

  cycleBtn?.addEventListener('click', () => {
    const nextIdx = (activeCategory + 1) % categoryTiles.length
    selectCategory(nextIdx, true)
  })

  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dockButtons.forEach((item) => item.classList.remove('is-active'))
      btn.classList.add('is-active')
      if (btn.dataset.dock === 'home') {
        setActiveNav('Home')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  })

  const carouselCards = document.querySelectorAll('.carousel-card')
  const carouselViewport = document.querySelector('.about-carousel-viewport')
  const carouselPrevBtn = document.getElementById('about-prev-btn')
  const carouselNextBtn = document.getElementById('about-next-btn')
  const carouselDotBtns = document.querySelectorAll('[data-carousel-dot]')
  const serviceJumpBtns = document.querySelectorAll('[data-carousel-jump]')
  let activeCarouselIdx = 2

  function updateAboutCarousel(nextIdx) {
    const total = carouselCards.length
    if (!total) return
    activeCarouselIdx = ((nextIdx % total) + total) % total
    carouselCards.forEach((card) => {
      const idx = Number(card.dataset.slideIdx)
      let diff = idx - activeCarouselIdx
      if (diff > total / 2) diff -= total
      if (diff < -total / 2) diff += total
      card.dataset.offset = String(diff)
      card.classList.toggle('is-center', diff === 0)
    })
    serviceJumpBtns.forEach((btn) => {
      btn.classList.toggle(
        'is-active',
        Number(btn.dataset.carouselJump) === activeCarouselIdx
      )
    })
    carouselDotBtns.forEach((dot) => {
      const match = Number(dot.dataset.carouselDot) === activeCarouselIdx
      dot.classList.toggle('is-active', match)
      dot.setAttribute('aria-selected', String(match))
    })
  }

  updateAboutCarousel(2)

  carouselPrevBtn?.addEventListener('click', () => {
    updateAboutCarousel(activeCarouselIdx - 1)
  })

  carouselNextBtn?.addEventListener('click', () => {
    updateAboutCarousel(activeCarouselIdx + 1)
  })

  carouselDotBtns.forEach((dot) => {
    dot.addEventListener('click', () => {
      updateAboutCarousel(Number(dot.dataset.carouselDot))
    })
  })

  if (carouselViewport) {
    let swipeStartX = 0
    let swipeStartY = 0
    let isSwiping = false

    carouselViewport.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return
        swipeStartX = e.touches[0].clientX
        swipeStartY = e.touches[0].clientY
        isSwiping = true
      },
      { passive: true }
    )

    carouselViewport.addEventListener(
      'touchend',
      (e) => {
        if (!isSwiping || e.changedTouches.length !== 1) return
        isSwiping = false
        const dx = e.changedTouches[0].clientX - swipeStartX
        const dy = e.changedTouches[0].clientY - swipeStartY
        if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          updateAboutCarousel(dx < 0 ? activeCarouselIdx + 1 : activeCarouselIdx - 1)
        }
      },
      { passive: true }
    )
  }

  carouselCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.slideIdx)
      if (idx === activeCarouselIdx) {
        const label = card.querySelector('.carousel-card-overlay span')?.textContent
        if (label) openModal(label)
      } else {
        updateAboutCarousel(idx)
      }
    })
  })

  serviceJumpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      updateAboutCarousel(Number(btn.dataset.carouselJump))
    })
  })

  document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  })

  document.querySelectorAll('[data-scroll-services]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllDropdowns()
      setActiveNav('Services')
      scrollToSection(servicesSection)
    })
  })

  document.querySelectorAll('[data-filter-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeAllDropdowns()
      closeMobileDrawer()
      const cat = btn.dataset.filterJump
      if (galleryGridEl && cat) {
        activeGalleryFilter = cat
        renderGalleryFilters()
        renderGalleryGrid()
        syncGalleryUrl()
      }
    })
  })

  pavilionCards.forEach((card) => {
    card.addEventListener('click', () => {
      const wasLit = card.classList.contains('is-lit')
      pavilionCards.forEach((el) => el.classList.remove('is-lit'))
      if (!wasLit) {
        card.classList.add('is-lit')
      }
      const topic = card.dataset.serviceEnquiry
      if (topic && (window.matchMedia('(hover: hover)').matches || wasLit)) {
        openModal(topic)
      }
    })
  })

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 }
    )
    aboutReveals.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 60, 240)}ms`
      revealObserver.observe(el)
    })

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          if (entry.target === gallerySection) setActiveNav('Gallery')
          if (entry.target === servicesSection) setActiveNav('Services')
          if (entry.target === aboutSection) setActiveNav('About Us')
          if (entry.target === heroSection) setActiveNav('Home')
        })
      },
      { threshold: 0.28 }
    )
    if (heroSection) sectionObserver.observe(heroSection)
    if (aboutSection) sectionObserver.observe(aboutSection)
    if (servicesSection) sectionObserver.observe(servicesSection)
    if (gallerySection) sectionObserver.observe(gallerySection)
  } else {
    aboutReveals.forEach((el) => el.classList.add('is-visible'))
  }

  /* =========================================================
     DYNAMIC EVENT GALLERY & LIGHTBOX
     ========================================================= */
  const GALLERY_CATEGORIES = [
    { id: 'all', label: 'All Moments' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'social', label: 'Social & Birthdays' },
    { id: 'private', label: 'Private & Awards' },
  ]

  const GALLERY_ITEMS = [
    {
      id: 'twilight-mandap',
      category: 'weddings',
      categoryLabel: 'Weddings',
      enquiryType: 'Wedding',
      title: 'Twilight Floral Mandap & Lawn Banquet',
      location: 'Coimbatore',
      image: 'images/hero-venue.jpg',
      description:
        'Open-air sunset pavilion draped in lavender and ivory silk with crystal chandeliers, floral arches, and plum-ribbon dining tables.',
    },
    {
      id: 'executive-summit',
      category: 'corporate',
      categoryLabel: 'Corporate',
      enquiryType: 'Corporate Event',
      title: 'Executive Keynote & Leadership Summit',
      location: 'Chennai',
      image: 'images/pavilion-corporate.jpg',
      description:
        'Multi-tier architectural glass venue engineered with widescreen LED stage visuals, acoustic precision, and VIP networking lounges.',
    },
    {
      id: 'royal-wedding-pavilion',
      category: 'weddings',
      categoryLabel: 'Weddings',
      enquiryType: 'Wedding',
      title: 'Royal Chandelier Wedding Pavilion',
      location: 'Coimbatore',
      image: 'images/pavilion-weddings.jpg',
      description:
        'Bespoke floral canopy and warm golden uplighting framing the ceremonial stage for grand traditional & contemporary weddings.',
    },
    {
      id: 'milestone-neon-stage',
      category: 'social',
      categoryLabel: 'Social & Birthdays',
      enquiryType: 'Social Event',
      title: 'Neon Glow Birthday & Celebration Stage',
      location: 'Madurai',
      image: 'images/pavilion-birthday.jpg',
      description:
        'Custom sculpted balloon installations, kinetic magenta stage lighting, and interactive photo lounges designed for unforgettable milestones.',
    },
    {
      id: 'honours-awards-gala',
      category: 'private',
      categoryLabel: 'Private & Awards',
      enquiryType: 'Corporate Event',
      title: 'Annual Honours & Awards Gala Night',
      location: 'Coimbatore',
      image: 'images/pavilion-award.jpg',
      description:
        'Red-carpet reception, gold-washed proscenium lighting, and seamless show-calling for prestigious industry awards.',
    },
    {
      id: 'orchid-reception-lounge',
      category: 'weddings',
      categoryLabel: 'Weddings',
      enquiryType: 'Wedding',
      title: 'Orchid Reception & Sangeet Lounge',
      location: 'Ooty',
      image: 'images/carousel-weddings.jpg',
      description:
        'Curated floral aisles, velvet lounge seating, and atmospheric twilight illumination crafted for evening receptions.',
    },
    {
      id: 'luxury-brand-launch',
      category: 'corporate',
      categoryLabel: 'Corporate',
      enquiryType: 'Corporate Event',
      title: 'Luxury Brand Reveal & Showcase',
      location: 'Chennai',
      image: 'images/pavilion-showroom.jpg',
      description:
        'Sleek glass showroom production pairing dramatic product spotlighting with an executive hospitality dining wing.',
    },
    {
      id: 'candlelit-private-banquet',
      category: 'private',
      categoryLabel: 'Private & Awards',
      enquiryType: 'Social Event',
      title: 'Candlelit Garden Banquet',
      location: 'Pollachi',
      image: 'images/pavilion-private.jpg',
      description:
        'Intimate courtyard dining illuminated by warm chandeliers, floral runners, and bespoke table styling.',
    },
    {
      id: 'corporate-gala-experience',
      category: 'corporate',
      categoryLabel: 'Corporate',
      enquiryType: 'Corporate Event',
      title: 'Annual Corporate Gala & Mixer',
      location: 'Coimbatore',
      image: 'images/carousel-corporate.jpg',
      description:
        'Full audiovisual production, stage branding, and hospitality flow tailored for enterprise conferences and townhalls.',
    },
    {
      id: 'confetti-birthday-soiree',
      category: 'social',
      categoryLabel: 'Social & Birthdays',
      enquiryType: 'Social Event',
      title: 'Starlit Confetti Birthday Soiree',
      location: 'Tiruppur',
      image: 'images/carousel-birthday.jpg',
      description:
        'High-energy DJ booth production, themed dessert stations, and vibrant evening celebration lighting.',
    },
    {
      id: 'hillside-adventure-retreat',
      category: 'private',
      categoryLabel: 'Private & Awards',
      enquiryType: 'Social Event',
      title: 'Hillside Team Retreat & Glamping',
      location: 'Kodaikanal',
      image: 'images/pavilion-adventure.jpg',
      description:
        'Curated outdoor offsites combining luxury camp lounges, bonfire evenings, and end-to-end logistics.',
    },
    {
      id: 'intimate-courtyard-dinner',
      category: 'private',
      categoryLabel: 'Private & Awards',
      enquiryType: 'Social Event',
      title: 'Intimate Anniversary Courtyard Dinner',
      location: 'Coimbatore',
      image: 'images/carousel-private.jpg',
      description:
        'Private draped pergola dining with acoustic live music and curated multi-course hospitality.',
    },
  ]

  const galleryFiltersEl = document.getElementById('gallery-filters')
  const galleryGridEl = document.getElementById('gallery-grid')
  const galleryCountPill = document.getElementById('gallery-count-pill')
  const galleryToggleBtn = document.getElementById('gallery-toggle-btn')
  const galleryToggleLabel = document.getElementById('gallery-toggle-label')
  const galleryShuffleBtn = document.getElementById('gallery-shuffle-btn')
  const gallerySearchInput = document.getElementById('gallery-search')
  const gallerySearchClear = document.getElementById('gallery-search-clear')
  const galleryEmptyEl = document.getElementById('gallery-empty')
  const galleryResetBtn = document.getElementById('gallery-reset-btn')
  const viewModeBtns = document.querySelectorAll('[data-view-mode]')

  const lightbox = document.getElementById('gallery-lightbox')
  const lightboxImg = document.getElementById('lightbox-img')
  const lightboxCategory = document.getElementById('lightbox-category')
  const lightboxCounter = document.getElementById('lightbox-counter')
  const lightboxTitle = document.getElementById('lightbox-title')
  const lightboxLocation = document.getElementById('lightbox-location')
  const lightboxDesc = document.getElementById('lightbox-desc')
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn')
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn')
  const lightboxNextBtn = document.getElementById('lightbox-next-btn')
  const lightboxEnquireBtn = document.getElementById('lightbox-enquire-btn')
  const lightboxShareBtn = document.getElementById('lightbox-share-btn')

  const isDedicatedGalleryPage = galleryGridEl?.dataset.galleryMode === 'page'
  const INITIAL_ALL_COUNT = 5
  let activeGalleryFilter = 'all'
  let gallerySearchQuery = ''
  let galleryViewMode = 'bento'
  let isGalleryExpanded = isDedicatedGalleryPage
  let galleryOrder = [...GALLERY_ITEMS]
  let currentFilteredItems = []
  let activeLightboxIdx = 0

  function syncGalleryUrl(photoId = null) {
    if (!isDedicatedGalleryPage || !window.history?.replaceState) return
    const params = new URLSearchParams()
    if (activeGalleryFilter !== 'all') params.set('category', activeGalleryFilter)
    if (gallerySearchQuery.trim()) params.set('q', gallerySearchQuery.trim())
    if (photoId) params.set('photo', photoId)
    const query = params.toString()
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}`
    window.history.replaceState(null, '', nextUrl)
  }

  function getFilteredItems() {
    const query = gallerySearchQuery.trim().toLowerCase()
    return galleryOrder.filter((item) => {
      const catMatch =
        activeGalleryFilter === 'all' || item.category === activeGalleryFilter
      if (!catMatch) return false
      if (!query) return true
      return (
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      )
    })
  }

  function isFeaturedSlot(index, totalShown) {
    if (galleryViewMode === 'grid') return false
    if (totalShown === 2 || totalShown === 4) return true
    if (totalShown >= 5) {
      return index === 0 || index === 1 || index === 8 || index === 9 || index === 10 || index === 11
    }
    return false
  }

  function renderGalleryFilters() {
    if (!galleryFiltersEl) return
    galleryFiltersEl.innerHTML = ''
    GALLERY_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? galleryOrder.length
          : galleryOrder.filter((item) => item.category === cat.id).length
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = `gallery-filter-btn${activeGalleryFilter === cat.id ? ' is-active' : ''}`
      btn.setAttribute('role', 'tab')
      btn.setAttribute('aria-selected', String(activeGalleryFilter === cat.id))

      const labelSpan = document.createElement('span')
      labelSpan.textContent = cat.label

      const countSpan = document.createElement('span')
      countSpan.className = 'gallery-filter-count'
      countSpan.textContent = String(count)

      btn.append(labelSpan, countSpan)
      btn.addEventListener('click', () => {
        activeGalleryFilter = cat.id
        isGalleryExpanded = isDedicatedGalleryPage || cat.id !== 'all'
        renderGalleryFilters()
        renderGalleryGrid()
        syncGalleryUrl()
      })
      galleryFiltersEl.appendChild(btn)
    })
  }

  function renderGalleryGrid() {
    if (!galleryGridEl) return
    const filtered = getFilteredItems()
    currentFilteredItems = filtered
    const showAll =
      isDedicatedGalleryPage || activeGalleryFilter !== 'all' || isGalleryExpanded
    const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_ALL_COUNT)

    galleryGridEl.classList.toggle('is-uniform', galleryViewMode === 'grid')
    galleryGridEl.innerHTML = ''

    if (galleryEmptyEl) {
      galleryEmptyEl.hidden = visibleItems.length > 0
    }

    visibleItems.forEach((item, idx) => {
      const card = document.createElement('button')
      card.type = 'button'
      const featured = isFeaturedSlot(idx, visibleItems.length)
      card.className = `gallery-card${featured ? ' is-featured' : ''}`
      card.style.animationDelay = `${Math.min(idx * 45, 320)}ms`
      card.setAttribute('aria-label', `View ${item.title} in ${item.location}`)

      const img = document.createElement('img')
      img.src = item.image
      img.alt = item.title
      img.loading = 'lazy'
      img.className = 'gallery-card-img'

      const scrim = document.createElement('div')
      scrim.className = 'gallery-card-scrim'
      scrim.setAttribute('aria-hidden', 'true')

      const expandBadge = document.createElement('span')
      expandBadge.className = 'gallery-card-expand'
      expandBadge.setAttribute('aria-hidden', 'true')
      expandBadge.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="M9 21H3v-6"/><path d="m3 21 7-7"/></svg>'

      const content = document.createElement('div')
      content.className = 'gallery-card-content'

      const tags = document.createElement('div')
      tags.className = 'gallery-card-tags'

      const catSpan = document.createElement('span')
      catSpan.className = 'gallery-card-cat'
      catSpan.textContent = item.categoryLabel

      const locSpan = document.createElement('span')
      locSpan.className = 'gallery-card-loc'
      locSpan.textContent = item.location

      tags.append(catSpan, locSpan)

      const titleEl = document.createElement('h3')
      titleEl.className = 'gallery-card-title'
      titleEl.textContent = item.title

      const descEl = document.createElement('p')
      descEl.className = 'gallery-card-caption'
      descEl.textContent = item.description

      content.append(tags, titleEl, descEl)
      card.append(img, scrim, expandBadge, content)

      card.addEventListener('click', () => {
        openLightbox(idx)
      })

      galleryGridEl.appendChild(card)
    })

    if (galleryCountPill) {
      galleryCountPill.textContent = `Showing ${visibleItems.length} of ${galleryOrder.length} moments`
    }

    if (galleryToggleBtn && galleryToggleLabel) {
      const canToggle =
        !isDedicatedGalleryPage &&
        activeGalleryFilter === 'all' &&
        filtered.length > INITIAL_ALL_COUNT
      galleryToggleBtn.hidden = !canToggle
      galleryToggleLabel.textContent = isGalleryExpanded
        ? 'Show Featured 5'
        : `Explore All ${filtered.length} Moments`
    }
  }

  function updateLightboxView() {
    const item = currentFilteredItems[activeLightboxIdx]
    if (!item) return
    lightboxImg.src = item.image
    lightboxImg.alt = item.title
    lightboxCategory.textContent = item.categoryLabel
    lightboxCounter.textContent = `${String(activeLightboxIdx + 1).padStart(2, '0')} / ${String(currentFilteredItems.length).padStart(2, '0')}`
    lightboxTitle.textContent = item.title
    lightboxLocation.textContent = `${item.location}, Tamil Nadu`
    lightboxDesc.textContent = item.description
    syncGalleryUrl(item.id)
  }

  function openLightbox(idx) {
    if (!lightbox || !currentFilteredItems.length) return
    activeLightboxIdx = ((idx % currentFilteredItems.length) + currentFilteredItems.length) % currentFilteredItems.length
    updateLightboxView()
    lightbox.hidden = false
  }

  function closeLightbox() {
    if (!lightbox) return
    lightbox.hidden = true
    syncGalleryUrl()
  }

  galleryToggleBtn?.addEventListener('click', () => {
    isGalleryExpanded = !isGalleryExpanded
    renderGalleryGrid()
  })

  galleryShuffleBtn?.addEventListener('click', () => {
    for (let i = galleryOrder.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[galleryOrder[i], galleryOrder[j]] = [galleryOrder[j], galleryOrder[i]]
    }
    renderGalleryGrid()
    showToast('Gallery moments remixed')
  })

  gallerySearchInput?.addEventListener('input', (e) => {
    gallerySearchQuery = e.target.value
    if (gallerySearchClear) {
      gallerySearchClear.hidden = !gallerySearchQuery.trim()
    }
    renderGalleryGrid()
    syncGalleryUrl()
  })

  gallerySearchClear?.addEventListener('click', () => {
    gallerySearchQuery = ''
    if (gallerySearchInput) gallerySearchInput.value = ''
    gallerySearchClear.hidden = true
    renderGalleryGrid()
    syncGalleryUrl()
    gallerySearchInput?.focus()
  })

  galleryResetBtn?.addEventListener('click', () => {
    activeGalleryFilter = 'all'
    gallerySearchQuery = ''
    if (gallerySearchInput) gallerySearchInput.value = ''
    if (gallerySearchClear) gallerySearchClear.hidden = true
    renderGalleryFilters()
    renderGalleryGrid()
    syncGalleryUrl()
  })

  viewModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryViewMode = btn.dataset.viewMode || 'bento'
      viewModeBtns.forEach((el) => {
        el.classList.toggle('is-active', el.dataset.viewMode === galleryViewMode)
      })
      renderGalleryGrid()
    })
  })

  lightboxPrevBtn?.addEventListener('click', () => {
    openLightbox(activeLightboxIdx - 1)
  })

  lightboxNextBtn?.addEventListener('click', () => {
    openLightbox(activeLightboxIdx + 1)
  })

  lightboxCloseBtn?.addEventListener('click', closeLightbox)

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox()
  })

  lightboxShareBtn?.addEventListener('click', async () => {
    const item = currentFilteredItems[activeLightboxIdx]
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({
          title: item ? `${item.title} — Pinnacles` : 'Pinnacles Event Gallery',
          text: item?.description || 'Explore curated event setups by Pinnacles',
          url: shareUrl,
        })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl)
      }
      showToast('Gallery moment link copied!')
    } catch {
      showToast('Link ready to share!')
    }
  })

  lightboxEnquireBtn?.addEventListener('click', () => {
    const item = currentFilteredItems[activeLightboxIdx]
    closeLightbox()
    if (item) {
      const typeSelect = document.getElementById('inq-type')
      if (typeSelect && item.enquiryType) {
        typeSelect.value = item.enquiryType
      }
      openModal(item.title)
    } else {
      openModal('Event Gallery Enquiry')
    }
  })

  if (galleryGridEl) {
    const urlParams = new URLSearchParams(window.location.search)
    const initialCat = urlParams.get('category')
    const initialQuery = urlParams.get('q')
    const initialPhoto = urlParams.get('photo')

    if (
      initialCat &&
      GALLERY_CATEGORIES.some((cat) => cat.id === initialCat)
    ) {
      activeGalleryFilter = initialCat
    }
    if (initialQuery) {
      gallerySearchQuery = initialQuery
      if (gallerySearchInput) gallerySearchInput.value = initialQuery
      if (gallerySearchClear) gallerySearchClear.hidden = false
    }

    renderGalleryFilters()
    renderGalleryGrid()

    if (initialPhoto) {
      const photoIdx = currentFilteredItems.findIndex(
        (item) => item.id === initialPhoto
      )
      if (photoIdx !== -1) openLightbox(photoIdx)
    }
  }

  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(btn.dataset.toast)
    })
  })

  saveButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      isSaved = !isSaved
      saveButtons.forEach((el) => el.classList.toggle('is-saved', isSaved))
      saveLabels.forEach((el) => {
        el.textContent = isSaved ? 'Saved' : 'Save'
      })
      showToast(
        isSaved
          ? 'Pinnacles Event Management saved to your shortlist'
          : 'Removed from your shortlist'
      )
    })
  })

  shareButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'Pinnacles Event Management',
            text: 'New Way Of Event Experiences — Coimbatore & Across Tamil Nadu',
            url: window.location.href,
          })
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(window.location.href)
        }
        showToast('Event partner link copied to share!')
      } catch {
        showToast('Share link ready!')
      }
    })
  })

  function openModal(topic) {
    if (!modal) return
    closeAllDropdowns()
    closeMobileDrawer()
    modalTopicBadge.textContent = topic || 'Event Enquiry'
    modalFormView.hidden = false
    modalSuccessView.hidden = true
    modal.hidden = false
  }

  function closeModal() {
    if (!modal) return
    modal.hidden = true
  }

  enquiryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.enquiry)
    })
  })

  modalClose?.addEventListener('click', closeModal)
  modalDone?.addEventListener('click', closeModal)
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns()
      closeMobileDrawer()
      closeLightbox()
      closeModal()
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIdx - 1)
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIdx + 1)
    }
  })

  enquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = document.getElementById('inq-name').value.trim() || 'Guest'
    const type = document.getElementById('inq-type').value
    const city = document.getElementById('inq-city').value.trim() || 'Coimbatore'

    successHeading.textContent = `Thank You, ${name}!`
    successCopy.textContent = `Our Coimbatore event planning desk will reach out shortly regarding your ${type} in ${city}.`
    modalFormView.hidden = true
    modalSuccessView.hidden = false
    enquiryForm.reset()
    document.getElementById('inq-city').value = 'Coimbatore'
    showToast(`Enquiry received for ${type} in ${city}!`)
  })
})()
