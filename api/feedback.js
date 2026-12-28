export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};
    const rating = body.rating;
    const message = body.message || body.comment || '';
    const userName = body.userName || body.name || 'غير محدد';
    const appVersion = body.appVersion || '';

    if (!rating) {
      return res.status(400).json({ error: 'التقييم مطلوب' });
    }

    // trim بتشيل أي مسافة أو سطر جديد اتلصقوا بالغلط
    const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim().replace(/^bot/i, '');
    const chatId = (process.env.TELEGRAM_CHAT_ID || '').trim();

    if (!token || !chatId) {
      console.error('ENV', { hasToken: !!token, hasChatId: !!chatId });
      return res.status(500).json({ error: 'إعدادات تليجرام مش موجودة في السيرفر' });
    }

    const text = [
      '⭐ تقييم جديد لتطبيق Mezan',
      `التقييم: ${rating}/5`,
      `المستخدم: ${userName}`,
      appVersion ? `الإصدار: ${appVersion}` : '',
      '',
      message ? `الرسالة: ${message}` : 'الرسالة: بدون تعليق'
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
      console.error('TELEGRAM', telegramResponse.status, errorData.description);
      return res.status(500).json({ error: 'فشل الإرسال لتليجرام', details: errorData });
    }

    return res.status(200).json({ success: true, message: 'تم إرسال التقييم بنجاح' });
  } catch (error) {
    console.error('SERVER', error.message);
    return res.status(500).json({ error: 'حصل خطأ في السيرفر', details: error.message });
  }
}
