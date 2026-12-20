/*
Korean lunar calendar month data (1899–2028) from https://github.com/usingsky/KoreanLunarCalendar
Source blob 0c5b06064f6d33c241b3eb5d7f0e289b09348b8e
The MIT License (MIT)

Copyright (c) 2016 usingsky
Copyright (c) 2018 usingsky(usingsky@gmail.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const KOREAN_MONTHS = [
0x82c60ab5, 0x830084bd, 0x82c404ae, 0x82c60a57, 0x82fe554d, 0xc2c40d26, 0x82c60d95, 0x83014655, 
0x82c4056a, 0xc2c609ad, 0x8300255d, 0x82c404ae, 0x83006a5b, 0xc2c40a4d, 0x82c40d25, 0x83005da9, 
0x82c60b55, 0xc2c4056a, 0x83002ada, 0x82c6095d, 0x830074bb, 0xc2c4049b, 0x82c40a4b, 0x83005b4b, 
0x82c406a9, 0xc2c40ad4, 0x83024bb5, 0x82c402b6, 0x82c6095b, 0xc3002537, 0x82c40497, 0x82fe6656, 
0x82c40e4a, 0xc2c60ea5, 0x830156a9, 0x82c605b5, 0x82c402b6, 0xc30138ae, 0x82c4092e, 0x83017c8d, 
0x82c40c95, 0xc2c40d4a, 0x83016d8a, 0x82c60b69, 0x82c6056d, 0xc301425b, 0x82c4025d, 0x82c4092d, 
0x83002d2b, 0xc2c40a95, 0x83007d55, 0x82c40b4a, 0x82c60b55, 0xc3015555, 0x82c604db, 0x82c4025b, 
0x83013857, 0xc2c4052b, 0x83008a9b, 0x82c40695, 0x82c406aa, 0xc3006aea, 0x82c60ab5, 0x82c404b6, 
0x83004aae, 0xc2c60a57, 0x82c40527, 0x82fe3726, 0x82c60d95, 0xc30076b5, 0x82c4056a, 0x82c609ad, 
0x830054dd, 0xc2c404ae, 0x82c40a4e, 0x83004d4d, 0x82c40d25, 0xc3008d59, 0x82c40b54, 0x82c60d6a, 
0x8301695a, 0xc2c6095b, 0x82c4049b, 0x83004a9b, 0x82c40a4b, 0xc300ab27, 0x82c406a5, 0x82c406d4, 
0x83026b75, 0xc2c402b6, 0x82c6095b, 0x830054b7, 0x82c40497, 0xc2c4064b, 0x82fe374a, 0x82c60ea5, 
0x830086d9, 0xc2c605ad, 0x82c402b6, 0x8300596e, 0x82c4092e, 0xc2c40c96, 0x83004e95, 0x82c40d4a, 
0x82c60da5, 0xc3002755, 0x82c4056c, 0x83027abb, 0x82c4025d, 0xc2c4092d, 0x83005cab, 0x82c40a95, 
0x82c40b4a, 0xc3013b4a, 0x82c60b55, 0x8300955d, 0x82c404ba, 0xc2c60a5b, 0x83005557, 0x82c4052b, 
0x82c40a95, 0xc3004b95, 0x82c406aa, 0x82c60ad5, 0x830026b5, 0xc2c404b6, 0x83006a6e, 0x82c60a57, 
0x82c40527, 0xc2fe56a6
];

// Anchor on 2025 Lunar New Year (Korea). All calendar arithmetic uses whole UTC days.
const ONE_DAY = 86400000;
const monthTable = new Map();
let offset = 0;
KOREAN_MONTHS.forEach((record, i) => {
  const year = i + 1899, slots = [];
  const add = (n, leap, len) => {
    slots.push({n, leap, len, offset});
    offset += len;
  };
  for (let n = 1; n <= 12; n++) {
    add(n, false, 29 + ((record >>> (12-n)) & 1));
    if (n === ((record >>> 12) & 15)) add(n, true, 29 + ((record >>> 16) & 1));
  }
  monthTable.set(year, slots);
});
const epoch = Date.UTC(2025,0,29)/ONE_DAY - monthTable.get(2025)[0].offset;
const iso = day => new Date(day * ONE_DAY).toISOString().slice(0,10);
const koreaDay = () => Math.floor((Date.now()+9*3600000)/ONE_DAY);
function birthDay(year,month,day,mode) {
  if (![year,month,day].every(Number.isInteger) || year<1900 || year>2027 || month<1 || month>12 || day<1 || day>31) return null;
  let serial, lunarYear=year;
  if (mode === 'solar') {
    const ms=Date.UTC(year,month-1,day);
    if(new Date(ms).getUTCDate()!==day) return null;
    serial=ms/ONE_DAY;
    if(serial<epoch+monthTable.get(year)[0].offset) lunarYear--;
  } else {
    const slot=monthTable.get(year).find(m=>m.n===month&&m.leap===(mode==='leap'));
    if (!slot || day>slot.len) return null;
    serial=epoch+slot.offset+day-1;
  }
  return {serial, lunarYear, zodiac:(lunarYear-4)%12};
}
