import Script from 'next/script'

export default function Analytics() {
  // Get GA ID from environment variable
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''
  const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID || ''

  return (
    <>
      {/* Google Analytics */}
      {GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
                send_page_view: true
              });

              // Custom event tracking
              window.gtag_report_conversion = function(url) {
                gtag('event', 'conversion', {
                  'send_to': '${GA_MEASUREMENT_ID}/conversion',
                  'event_callback': function() {
                    if (typeof(url) != 'undefined') {
                      window.location = url;
                    }
                  }
                });
                return false;
              }
            `}
          </Script>
        </>
      )}

      {/* Facebook Pixel */}
      {FB_PIXEL_ID && (
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Conversion tracking helper for WhatsApp clicks */}
      <Script id="conversion-tracking" strategy="afterInteractive">
        {`
          // Track WhatsApp button clicks
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href^="https://wa.me"]');
            if (target) {
              if (window.gtag) {
                gtag('event', 'whatsapp_click', {
                  'event_category': 'engagement',
                  'event_label': 'WhatsApp Contact',
                  'value': 1
                });
              }
              if (window.fbq) {
                fbq('track', 'Contact');
              }
            }
          });

          // Track phone button clicks
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href^="tel:"]');
            if (target) {
              if (window.gtag) {
                gtag('event', 'phone_click', {
                  'event_category': 'engagement',
                  'event_label': 'Phone Call',
                  'value': 1
                });
              }
              if (window.fbq) {
                fbq('track', 'Contact');
              }
            }
          });

          // Track booking form interactions
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href="/booking"]');
            const button = e.target.closest('button');

            if (target || (button && button.textContent.includes('Book'))) {
              if (window.gtag) {
                gtag('event', 'booking_initiated', {
                  'event_category': 'conversion',
                  'event_label': 'Booking Started',
                  'value': 1
                });
              }
              if (window.fbq) {
                fbq('track', 'InitiateCheckout');
              }
            }
          });
        `}
      </Script>
    </>
  )
}
