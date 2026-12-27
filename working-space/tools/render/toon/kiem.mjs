// kiem.mjs <trang> <WxH> [q]: mở trang bằng trình duyệt của lemo, chạy window.KIEM() và in JSON. Gọi qua dung.py.
import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os';
const LEMO = process.env.LEMO_DIR || path.join(os.homedir(), 'lemo-opuscar');
const { openDemo, closeServer } = await import(pathToFileURL(path.join(LEMO, 'core/render/page.mjs')));
const [dir, size, q = ''] = process.argv.slice(2), [w, h] = size.split('x').map(Number);
const { browser, page } = await openDemo(dir, { w, h, q });
console.log('KIEM ' + JSON.stringify(await page.evaluate(() => window.KIEM())));
await browser.close(); closeServer();
