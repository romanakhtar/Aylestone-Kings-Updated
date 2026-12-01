/** Shared names for the cookie consent banner (components/analytics/CookieConsent.tsx). */
export const CONSENT_STORAGE_KEY = "ayl_cookie_consent"
export const OPEN_COOKIE_SETTINGS_EVENT = "ayl:open-cookie-settings"

/**
 * Google Consent Mode v2 defaults, run inline in <head> before any Google tag loads.
 * Everything non-essential starts "denied"; a saved "granted" choice is re-applied
 * immediately so returning visitors who accepted are measured from the first hit.
 */
export const CONSENT_DEFAULT_SCRIPT = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);try{if(localStorage.getItem('${CONSENT_STORAGE_KEY}')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}})();`
