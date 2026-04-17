(function () {
  const COOKIE_KEY = 'ff_cookie_consent'

  function setCookie(value) {
    const expires = new Date()
    expires.setFullYear(expires.getFullYear() + 1)
    document.cookie = `${COOKIE_KEY}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`
  }

  function getCookie() {
    return document.cookie.split('; ').find(r => r.startsWith(COOKIE_KEY + '='))?.split('=')[1]
  }

  function hideBanner() {
    const banner = document.getElementById('cookie-banner')
    if (banner) banner.remove()
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (getCookie()) { hideBanner(); return; }

    document.getElementById('cookie-accept')?.addEventListener('click', function () {
      setCookie('accepted')
      hideBanner()
    })

    document.getElementById('cookie-decline')?.addEventListener('click', function () {
      setCookie('declined')
      hideBanner()
    })
  })
})()
