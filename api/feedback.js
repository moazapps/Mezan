export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { rating, message, userName, appVersion } = req.body;

    if (!rating || !message) {
      return res.status(400).json({ error: 'التقييم والرسالة مطلوبين' });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({ error: 'إعدادات تليجرام مش موجودة في السيرفر' });
    }

    const text = [
      '⭐ تقييم جديد لتطبيق Mezan',
      `التقييم: ${rating}/5`,
      userName ? `المستخدم: ${userName}` : 'المستخدم: غير محدد',
      appVersion ? `الإصدار: ${appVersion}` : '',
      '',
      `الرسالة: ${message}`
    ].filter(Boolean).join('\n');

    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
      }),
    });

    if (!telegramResponse.ok) {
      const errorData = await telegramResponse.json();
      return res.status(500).json({ error: 'فشل الإرسال لتليجرام', details: errorData });
    }

    return res.status(200).json({ success: true, message: 'تم إرسال التقييم بنجاح' });
  } catch (error) {
    return res.status(500).json({ error: 'حصل خطأ في السيرفر', details: error.message });
  }
}
