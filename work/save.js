async function saveFortuneCard({ label, title, text, color, number }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('카드를 그릴 수 없어요.');
  const image = new Image();
  const loadImage = new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error('해돋이 그림을 불러오지 못했어요.'));
    image.src = './sunrise.webp';
  });
  const heading = '"Moa", "Noto Serif CJK KR", "AppleMyungjo", "Batang", serif';
  const body = '"Apple SD Gothic Neo", "Noto Sans CJK KR", "Malgun Gothic", sans-serif';
  const ink = '#35271f', red = '#be3926', gold = '#c19654';
  await Promise.all([loadImage, document.fonts?.load('700 64px ' + heading, title + '운세모아24').catch(() => [])]);

  ctx.drawImage(image, 0, 0, 1080, 720);
  const fade = ctx.createLinearGradient(0, 530, 0, 1350);
  fade.addColorStop(0, 'rgba(255,248,233,0)');
  fade.addColorStop(0.07, 'rgba(255,248,233,.18)');
  fade.addColorStop(0.18, '#fff8e9');
  fade.addColorStop(0.64, '#fffaf0');
  fade.addColorStop(1, '#fbeed6');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 530, 1080, 820);

  function flower(x, y) {
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 5; ++i) {
      ctx.rotate(2 * Math.PI / 5);
      ctx.fillStyle = red;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-15, -12, -9, -24, 0, -20);
      ctx.bezierCurveTo(9, -24, 15, -12, 0, 3);
      ctx.fill();
      ctx.fillStyle = '#ffe2a2';
      ctx.fillRect(-0.8, -10, 1.6, 10);
      ctx.beginPath();
      ctx.arc(0, -10, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const measure = value => ctx.measureText(value).width;
  ctx.textBaseline = 'middle';
  flower(75, 72);
  ctx.font = '700 36px ' + heading;
  ctx.fillStyle = ink;
  ctx.fillText('운세모아', 105, 72);
  ctx.fillStyle = red;
  ctx.fillText('24', 109 + measure('운세모아'), 72);

  ctx.textAlign = 'center';
  ctx.font = '700 33px ' + body;
  ctx.fillText(label, 540, 690, 680);
  const flank = Math.min(measure(label), 680) / 2 + 34;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(540 + side * flank, 690);
    ctx.fillStyle = gold;
    ctx.fillRect(0, -1, 83 * side, 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
  }
  ctx.fillStyle = ink;
  ctx.font = '700 68px ' + heading;
  ctx.fillText(title, 540, 772, 920);

  // Balance the paragraph at spaces so Korean words stay together.
  const words = text.trim().split(/\s+/);
  function wrap(limit) {
    const count = words.length;
    const scores = Array(count + 1).fill(Infinity), next = [];
    scores[count] = 0;
    for (let start = count - 1; start >= 0; --start) {
      let line = '';
      for (let end = start; end < count; ++end) {
        line += (line ? ' ' : '') + words[end];
        const space = limit - measure(line);
        if (space < 0 && end > start) break;
        const score = space * space + scores[end + 1];
        if (score < scores[start]) {
          scores[start] = score;
          next[start] = end + 1;
        }
      }
    }
    const lines = [];
    for (let i = 0; i < count; i = next[i]) lines.push(words.slice(i, next[i]).join(' '));
    return lines;
  }
  let lines, step;
  for (let size = 40; size >= 22; --size) {
    ctx.font = '400 ' + size + 'px ' + body;
    lines = wrap(884);
    step = Math.floor(size * 1.56);
    if ((lines.length - 1) * step + size <= 319) break;
  }
  ctx.fillStyle = '#514238';
  lines.forEach((line, i) => ctx.fillText(line, 540, 993 + (i - (lines.length - 1) / 2) * step, 884));

  ctx.fillStyle = '#d8bd8b';
  ctx.fillRect(94, 1185, 892, 2);
  ctx.fillRect(539, 1224, 2, 52);
  function lucky(x, caption, value) {
    ctx.font = '500 31px ' + body;
    const a = measure(caption);
    ctx.font = '700 42px ' + heading;
    const b = Math.min(measure(value), 205);
    ctx.fillStyle = red;
    ctx.fillText(value, x + (a + 25) / 2, 1250, 205);
    ctx.font = '500 31px ' + body;
    ctx.fillStyle = '#786249';
    ctx.fillText(caption, x - (b + 25) / 2, 1250);
  }
  lucky(318, '행운의 색', color);
  lucky(762, '행운의 숫자', String(number));

  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('카드를 PNG로 만들지 못했어요.');
  const url = URL.createObjectURL(blob);
  const download = document.createElement('a');
  download.href = url;
  download.download = '운세모아24-' + label.replace(/[^가-힣0-9]+/g, '-') + '.png';
  try {
    document.body.appendChild(download);
    download.click();
  } finally {
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}
