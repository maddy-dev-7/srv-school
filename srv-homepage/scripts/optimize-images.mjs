// Converts the original srvedu.in photographs (assets-source/school) into
// responsive WebP files in public/img. Run: node scripts/optimize-images.mjs
import sharp from 'sharp'
import fs from 'node:fs'

const src = 'assets-source/school'
const out = 'public/img'
fs.mkdirSync(out, { recursive: true })

// name -> [source file, large width]
const map = {
  'hero-assembly': ['galleries_events_event17.jpg', 2400],
  'campus-front': ['slider3.jpg', 1349],
  'campus-gate': ['slider1.jpg', 1349],
  'campus-block': ['slider2.jpg', 1349],
  chairman: ['teachers_teacher_01.jpg', 816],
  principal: ['teachers_principal-1.jpeg', 1024],
  'kg-main': ['kindergarden_kinder_main.jpg', 780],
  'kg-circle': ['kindergarden_kd_9.jpg', 770],
  'kg-class': ['kindergarden_kd_8.jpg', 1024],
  'kg-science': ['kindergarden_kd_10.jpg', 1024],
  'kg-garden': ['kindergarden_kd_5.jpg', 720],
  'kg-outdoor': ['kindergarden_kd_7.jpg', 1280],
  'kg-friends': ['kindergarden_kd_1.jpg', 720],
  'primary-main': ['primary_primary_main.jpg', 1280],
  'primary-group': ['primary_pm1.jpg', 1280],
  'secondary-main': ['secondary_secondary_main.jpg', 1280],
  'secondary-group': ['secondary_sm1.jpg', 1280],
  'fac-classroom': ['images_image3.jpg', 300],
  'fac-classroom-2': ['images_image1.jpg', 300],
  'fac-av': ['images_image2.jpg', 300],
  'fac-activity': ['images_imagea1.jpg', 300],
  'fac-activity-2': ['images_imagea2.jpg', 300],
  'fac-activity-3': ['images_imagea3.jpg', 300],
  'fac-it': ['images_imageit1.jpg', 300],
  'fac-it-2': ['images_imageit2.jpg', 300],
  'fac-it-3': ['images_imageit3.jpg', 300],
  'fac-science': ['images_imagel2.jpg', 300],
  'fac-science-2': ['images_imagel4.jpg', 300],
  'fac-science-3': ['images_imagel3.jpg', 300],
  'fac-maths': ['images_imagem2.jpg', 300],
  'fac-maths-2': ['images_imagem1.jpg', 300],
  'fac-library': ['images_imager2.jpg', 300],
  'fac-library-2': ['images_imageli4.jpg', 300],
  'event-stage': ['galleries_events_event1.jpg', 1280],
  'event-guests': ['galleries_events_event10.jpg', 1280],
  'event-audience': ['galleries_events_event13.jpg', 1280],
  'event-bus': ['galleries_events_event14.jpg', 720],
  'event-visit': ['galleries_events_event15.jpg', 1280],
  'event-award': ['galleries_events_event18.jpg', 1280],
  'event-award-cert': ['galleries_events_event19.jpg', 1600],
  'event-art': ['galleries_card_event_main.jpg', 1600],
  'celebrate-main': ['galleries_card_celeberation_main.jpg', 1600],
  'celebrate-team': ['galleries_celebrations_celebrate11.jpg', 1600],
  'celebrate-stage': ['galleries_celebrations_celebrate13.jpg', 1600],
  'celebrate-xmas': ['galleries_celebrations_celebrate17.jpg', 1200],
  'celebrate-boys': ['galleries_celebrations_celebrate15.jpg', 1600],
  'sports-prize': ['galleries_sports_sport100.JPG', 1800],
  'sports-prize-2': ['galleries_sports_sport104.JPG', 1800],
  'sports-ground': ['galleries_sports_sport107.JPG', 1800],
  'sports-medal': ['galleries_sports_sport1.jpg', 1000],
  'sports-grade8': ['galleries_card_spot_main.jpg', 1200],
  'tour-group': ['galleries_card_tour_main.jpg', 1800],
  'tour-temple': ['galleries_tours_tour10.jpg', 1800],
  'tour-evening': ['galleries_tours_tour100.jpg', 1800],
  'tour-selfie': ['galleries_tours_tour102.jpg', 1800],
  'tour-lunch': ['galleries_tours_tour105.jpg', 1800],
  'tour-night': ['galleries_tours_tour103.jpg', 1800],
  'mud-play': ['galleries_mud_mud1.jpg', 1599],
  'mud-garden': ['galleries_mud_mud6.jpg', 1280],
  'mud-fun': ['galleries_mud_mud7.jpg', 1280],
  'red-day': ['galleries_card_red_main.jpg', 1280],
  'red-balloons': ['galleries_red_red3.jpg', 1280],
  'red-hands': ['galleries_red_red2.jpg', 1280],
  'yellow-day': ['galleries_red_red12.jpg', 1280],
  'other-achievers': ['galleries_others_other1.jpg', 1504],
  'other-snow': ['galleries_others_other10.jpg', 1600],
  'other-craft': ['galleries_others_other11.jpg', 1280],
  'other-chess': ['galleries_others_other16.jpg', 910],
  'other-stage': ['galleries_others_other18.jpg', 1600],
}

for (const [name, [file, max]] of Object.entries(map)) {
  const input = sharp(`${src}/${file}`).rotate()
  const meta = await input.metadata()
  const lg = Math.min(max, meta.width ?? max)
  await sharp(`${src}/${file}`).rotate().resize({ width: lg, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${out}/${name}.webp`)
  if (lg > 900) {
    await sharp(`${src}/${file}`).rotate().resize({ width: 800 }).webp({ quality: 74 }).toFile(`${out}/${name}-sm.webp`)
  }
}
await sharp(`${src}/logo1.png`).toFile(`${out}/logo.png`)
console.log('optimized', Object.keys(map).length)

// Record the dimensions of every large image for width/height attributes.
const dims = {}
for (const f of fs.readdirSync(out).filter(f => f.endsWith('.webp') && !f.endsWith('-sm.webp'))) {
  const m = await sharp(`${out}/${f}`).metadata()
  dims[f.replace('.webp', '')] = [m.width, m.height]
}
fs.writeFileSync('src/image-dims.json', JSON.stringify(dims, null, 1))
