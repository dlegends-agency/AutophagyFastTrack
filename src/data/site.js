export const SITE_URL = 'https://autophagytools.com'

export const SITE = {
  url: SITE_URL,
  name: 'Autophagy FastTrack',
  legalName: 'Autophagy Tools',
  email: 'support@autophagytools.com',
  telephone: '+1-424-321-664',
  logo: `${SITE_URL}/logo.png`,
  address: {
    locality: 'Niagara Falls',
    region: 'NY',
    postalCode: '14301',
    country: 'US',
  },
  sameAs: [
    'https://www.facebook.com/autophagyfasttrack',
    'https://www.facebook.com/groups/autophagyfastingsupport',
    'https://www.instagram.com/autophagyfasttract/',
    'https://x.com/autophagyfast',
    'https://www.tiktok.com/@autophagyfasttrack',
    'https://www.youtube.com/@AutophagyFastTrack',
  ],
  appStoreUrl: 'https://apps.apple.com/ph/app/autophagy-fasting-tracker/id6747587753',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.digitallegends.autophagyplatform',
}

export function absoluteUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
