export const peopleScript = String.raw`
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const body = document.body
  const themedSections = Array.from(document.querySelectorAll('[data-theme]'))

  const themeObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) body.dataset.theme = entry.target.dataset.theme
    }
  }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 })
  themedSections.forEach(section => themeObserver.observe(section))

  const parallaxItems = Array.from(document.querySelectorAll('[data-speed]'))
  let frameRequested = false

  function updateParallax() {
    frameRequested = false
    if (reducedMotion.matches) {
      parallaxItems.forEach(item => { item.style.transform = '' })
      return
    }
    const viewportCenter = window.innerHeight / 2
    for (const item of parallaxItems) {
      const rect = item.getBoundingClientRect()
      if (rect.bottom < -100 || rect.top > window.innerHeight + 100) continue
      const speed = Number(item.dataset.speed || 0.1)
      const offset = (rect.top + rect.height / 2 - viewportCenter) * speed * -0.22
      item.style.transform = 'translate3d(0,' + offset.toFixed(2) + 'px,0)'
    }
  }

  function requestParallax() {
    if (frameRequested) return
    frameRequested = true
    requestAnimationFrame(updateParallax)
  }

  window.addEventListener('scroll', requestParallax, { passive: true })
  window.addEventListener('resize', requestParallax)
  reducedMotion.addEventListener('change', requestParallax)
  updateParallax()

  const dialog = document.getElementById('portrait-lightbox')
  const dialogImage = dialog.querySelector('img')
  const dialogCaption = dialog.querySelector('figcaption')
  const closeButton = dialog.querySelector('button')

  document.querySelectorAll('.portrait-button').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img')
      dialogImage.src = image.currentSrc || image.src
      dialogImage.alt = image.alt
      dialogCaption.textContent = image.alt
      dialog.showModal()
    })
  })

  closeButton.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    dialogImage.src = ''
  })
})()
`;
