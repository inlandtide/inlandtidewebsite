// A production deployment can also be served on a vercel.app alias. Check the
// actual hostname before loading either vendor or queuing any events.
export const analyticsHosts = ["mouldingstl.com", "www.mouldingstl.com"] as const;

function publicSiteOnly(script: string) {
  return `(function () {
    if (!${JSON.stringify(analyticsHosts)}.includes(window.location.hostname)) return;
    ${script}
  })();`;
}

export const metaPixelScript = publicSiteOnly(`
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;t.fetchPriority='low';
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', '3892771434365667');
  window.fbq('track', 'PageView');
`);

export const googleAnalyticsScript = publicSiteOnly(`
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-FWKJVE2EMS');
  var tag = document.createElement('script');
  tag.async = true;
  tag.fetchPriority = 'low';
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-FWKJVE2EMS';
  document.head.appendChild(tag);
`);
