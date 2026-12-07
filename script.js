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
          if (entry.target === servicesSection) setActiveNav('Services')
          if (entry.target === aboutSection) setActiveNav('About Us')
          if (entry.target === heroSection) setActiveNav('Home')
        })
      },
      { threshold: 0.32 }
    )
    if (heroSection) sectionObserver.observe(heroSection)
    if (aboutSection) sectionObserver.observe(aboutSection)
    if (servicesSection) sectionObserver.observe(servicesSection)
  } else {
    aboutReveals.forEach((el) => el.classList.add('is-visible'))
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
      closeModal()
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
