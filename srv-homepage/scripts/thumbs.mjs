import sharp from 'sharp'
import fs from 'node:fs'

const src = 'public/images/school', out = 'public/_thumbs'
fs.mkdirSync(out, { recursive: true })
let html = '<body style="margin:0;display:grid;grid-template-columns:repeat(8,1fr);gap:3px;font:10px sans-serif;background:#222;color:#fff">'
for (const f of fs.readdirSync(src)) {
  try {
    const m = await sharp(src + '/' + f).metadata()
    await sharp(src + '/' + f).rotate().resize(260, 180, { fit: 'cover' }).jpeg({ quality: 70 }).toFile(out + '/' + f + '.jpg')
    html += `<div><img src="${f}.jpg" style="width:100%;display:block">${f.replace('galleries_', '')} ${m.width}x${m.height}</div>`
  } catch (e) {
    console.log('BAD', f)
  }
}
fs.writeFileSync(out + '/index.html', html)
