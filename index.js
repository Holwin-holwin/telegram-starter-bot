const TelegramBot = require('node-telegram-bot-api');

const TOKEN = 'твой_токен_из_BotFather';
const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Привет. Жми кнопку 👇', {
    reply_markup: {
      keyboard: [[{ text: '💬 Связаться' }]],
      resize_keyboard: true,
    },
  });
});

bot.on('message', (msg) => {
  if (msg.text === '💬 Связаться') {
    bot.sendMessage(msg.chat.id, 'Напиши мне в личные сообщения — я отвечу 🙂');
  }
});

console.log('Бот работает!');
