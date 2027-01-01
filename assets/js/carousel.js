/**
 * About-section photo carousel.
 *
 * Deliberately kept in its own file, separate from main.js. An uncaught
 * error anywhere in a script aborts the rest of that file, so if a vendor
 * library main.js depends on ever fails to load, everything after that point
 * in main.js stops running. The carousel must not depend on that.
 *
 * Slides and dots are read from the DOM, so adding or removing a .mc-slide
 * (with a matching .mc-dot) in index.html is all that's needed.
 */
(function() {
  "use strict";

  const init = () => {
    const carousel = document.querySelector('#aboutCarousel')
    if (!carousel) return

    let slides = [...carousel.querySelectorAll('.mc-slide')]
    let dots = [...carousel.querySelectorAll('.mc-dot')]
    if (!slides.length) return

    let index = 0
    let timer = null
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const show = (next) => {
      if (!slides.length) return
      index = (next + slides.length) % slides.length
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index))
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index))
    }

    const stop = () => { if (timer) { clearInterval(timer); timer = null } }

    const start = () => {
      stop()
      if (reduceMotion || slides.length < 2) return
      timer = setInterval(() => show(index + 1), 6000)
    }

    const prev = carousel.querySelector('.mc-prev')
    const next = carousel.querySelector('.mc-next')
    if (prev) prev.addEventListener('click', () => { show(index - 1); start() })
    if (next) next.addEventListener('click', () => { show(index + 1); start() })

    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start() }))

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { show(index - 1); start() }
      if (e.key === 'ArrowRight') { show(index + 1); start() }
    })

    carousel.addEventListener('mouseenter', stop)
    carousel.addEventListener('mouseleave', start)
    carousel.addEventListener('focusin', stop)
    carousel.addEventListener('focusout', start)

    // A slide whose image fails to load (e.g. a placeholder not yet replaced)
    // drops out of the rotation along with its dot, so the carousel degrades
    // cleanly instead of showing a broken image.
    const dropSlide = (slide) => {
      const i = slides.indexOf(slide)
      if (i === -1) return
      const wasActive = slide.classList.contains('is-active')
      slide.remove()
      if (dots[i]) dots[i].remove()
      slides.splice(i, 1)
      dots.splice(i, 1)
      if (wasActive || index >= slides.length) { index = 0; show(0) }
      if (slides.length < 2) {
        stop()
        carousel.querySelectorAll('.mc-arrow, .mc-dots').forEach(el => { el.style.display = 'none' })
      }
    }

    slides.slice().forEach((slide) => {
      const img = slide.querySelector('img')
      if (!img) return
      if (img.complete && img.naturalWidth === 0) dropSlide(slide)
      else img.addEventListener('error', () => dropSlide(slide))
    })

    show(0)
    start()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }

})()
