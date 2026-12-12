import { Bot } from 'grammy';

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const bot = new Bot(TOKEN);

bot.command('start', (ctx) => {
  ctx.reply('Привет. Жми кнопку 👇', {
    reply_markup: {
      keyboard: [[{ text: '💬 Связаться' }]],
      resize_keyboard: true,
    },
  });
});

bot.on('message', (ctx) => {
  if (ctx.message.text === '💬 Связаться') {
    ctx.reply('Напиши мне — отвечу 🙂');
  }
});

bot.start();
console.log('Бот работает!');
