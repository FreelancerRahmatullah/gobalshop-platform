// সাইটের মালিক/অ্যাডমিনের অফিসিয়াল WhatsApp নম্বর ও Telegram ইউজারনেম
export const OWNER_WHATSAPP_NUMBER = '8801774060159';
export const OWNER_TELEGRAM_USERNAME = 'rahmat597306';

// ১. WhatsApp ডাইরেক্ট লিংক (শুধুমাত্র নম্বর দিয়ে): https://wa.me
export const getWhatsAppUrl = (
  customText = 'Hello GobalShop.com Support! I need assistance.'
) => {
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(customText)}`;
};

// ২. Telegram ডাইরেক্ট লিংক (শুধুমাত্র ইউজারনেম দিয়ে): https://t.me
export const getTelegramUrl = () => {
  return `https://t.me/${OWNER_TELEGRAM_USERNAME}`;
};
