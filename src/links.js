// Store links for both apps. Override any of them in web/.env (see .env.example).
// An empty App Store / Play link renders the badge as "Coming soon".
const env = import.meta.env;
const pick = (value, fallback) => (value === undefined ? fallback : value);

export const APPS = {
  onsite: {
    name: 'Biltora On-site',
    play: pick(env.VITE_PLAY_ONSITE_URL, 'https://play.google.com/store/apps/details?id=com.biltora.contractor'),
    appStore: pick(env.VITE_APPSTORE_ONSITE_URL, ''),
    apk: pick(env.VITE_APK_ONSITE_URL, 'https://faymas-dev.s3.us-east-1.amazonaws.com/buildora/app-release-worker.apk'),
  },
  insight: {
    name: 'Biltora Insight',
    play: pick(env.VITE_PLAY_INSIGHT_URL, 'https://play.google.com/store/apps/details?id=com.biltora.client'),
    appStore: pick(env.VITE_APPSTORE_INSIGHT_URL, ''),
    apk: pick(env.VITE_APK_INSIGHT_URL, 'https://faymas-dev.s3.us-east-1.amazonaws.com/buildora/app-release-client.apk'),
  },
};

export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || '';
