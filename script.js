// QT TAMIL website interactions. The Telegram link is user-initiated; there is no forced redirect.
const PIXEL_ID = '1013839321341080';
const banner = document.getElementById('cookieBanner');
document.getElementById('year').textContent = new Date().getFullYear();

function loadMetaPixel(){
  if (window.qtPixelLoaded) return;
  window.qtPixelLoaded = true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)
  }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',PIXEL_ID);fbq('track','PageView');
}
const consent=localStorage.getItem('qt_analytics_consent');
if(consent==='yes') loadMetaPixel();
else if(consent===null) banner.hidden=false;
document.getElementById('acceptCookies').addEventListener('click',()=>{localStorage.setItem('qt_analytics_consent','yes');banner.hidden=true;loadMetaPixel();});
document.getElementById('declineCookies').addEventListener('click',()=>{localStorage.setItem('qt_analytics_consent','no');banner.hidden=true;});
document.querySelectorAll('[data-telegram]').forEach(link=>link.addEventListener('click',()=>{if(typeof window.fbq==='function')window.fbq('trackCustom','TelegramOutboundClick');}));
