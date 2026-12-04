export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('OK');

  const BOT_TOKEN = "9266978646:AAEX8uUvIRX9PhC03JimI7JY4snaAoViSOA";
  const update = req.body;

  // Admin amegusa button?
  if (update.callback_query) {
    const data = update.callback_query.data; // approve_QCL-1234
    const chatId = update.callback_query.message.chat.id;
    const msgId = update.callback_query.message.message_id;
    const [action, appId] = data.split('_');

    let newText = "";
    if (action === 'approve') {
      newText = "✅ *APPROVED* - " + appId + "\n\nLoan approved. Now send payment details to client via WhatsApp / Phone.";
    } else {
      newText = "❌ *DECLINED* - " + appId + "\n\nLoan declined. Do not send payment details.";
    }

    // Badilisha ujumbe wa zamani uonyeshe Approved / Declined
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        message_id: msgId,
        text: newText,
        parse_mode: 'Markdown'
      })
    });

    // Jibu button ili isizunguke
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ callback_query_id: update.callback_query.id, text: action === 'approve' ? 'Approved!' : 'Declined!' })
    });
  }

  res.status(200).send('OK');
}
