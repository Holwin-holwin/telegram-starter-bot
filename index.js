import { Bot } from 'grammy';

const TOKEN = '9158467683:AAFDR1S-pls8FFrB_eZlWjJ-hFETVaIAXiE';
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
    ctx.reply('Напиши мне в личные сообщения — я отвечу 🙂');
  }
});

bot.start();
console.log('Бот работает!');
