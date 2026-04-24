# ပညာစံပြ ကိုယ်ပိုင်အထက်တန်းကျောင်း — Website

## Project Structure

```
/
├── app/
│   ├── globals.css          ← Design tokens, fonts, base styles
│   ├── layout.tsx           ← Root layout + metadata
│   └── page.tsx             ← Main page (assembles all sections)
│
├── components/
│   ├── Navbar.tsx           ← Sticky transparent→solid navbar
│   ├── HeroSection.tsx      ← Full-height hero with stats
│   ├── AboutSection.tsx     ← About + values cards
│   ├── CurriculumSection.tsx← Grade tabs (8–12) with detail panel
│   ├── HeadOfSchoolSection.tsx ← Founder welcome + message
│   ├── GallerySection.tsx   ← Filterable masonry gallery
│   ├── TestimonialsSection.tsx ← Teacher testimonials
│   ├── ActivitiesSection.tsx← Events grid with images
│   ├── EnrollSection.tsx    ← Application form with validation
│   ├── FaqSection.tsx       ← Accordion FAQ
│   └── Footer.tsx           ← CTA banner + links + contact
│
├── data/
│   └── school.ts            ← ALL content data (edit here)
│
└── public/
    └── images/              ← Place all images here (see list below)
```

---

## Images to Add

Place all images inside `public/images/`. Use EXACTLY these filenames:

### Hero
- `hero-school-entrance-building.jpg` — Wide shot of school entrance/facade (recommended: 1920×1080)

### About
- `about-school-building-students.jpg` — Students walking/studying near building (portrait crop, 800×1000)

### Head of School
- `head-of-school-u-aye-min.jpg` — Professional portrait of U Aye Min (portrait, 600×800)

### Curriculum (one image per grade)
- `curriculum-grade-8-classroom.jpg`
- `curriculum-grade-9-science-lab.jpg`
- `curriculum-grade-10-study-group.jpg`
- `curriculum-grade-11-exam-prep.jpg`
- `curriculum-grade-12-graduation.jpg`

### Teachers (testimonials)
- `teacher-daw-khin-mar-oo.jpg`
- `teacher-u-kyaw-zin-htun.jpg`
- `teacher-daw-su-yee-myat.jpg`
- `teacher-u-thura-win.jpg`

### Gallery (12 images)
- `gallery-school-main-building.jpg`
- `gallery-science-laboratory.jpg`
- `gallery-library-reading-room.jpg`
- `gallery-graduation-ceremony-2023.jpg`
- `gallery-students-studying-together.jpg`
- `gallery-sports-day-track-field.jpg`
- `gallery-cultural-performance-stage.jpg`
- `gallery-computer-lab-students.jpg`
- `gallery-art-class-students.jpg`
- `gallery-school-garden-outdoor.jpg`
- `gallery-prize-giving-ceremony.jpg`
- `gallery-basketball-court-students.jpg`

### Events (6 images)
- `event-matriculation-orientation-day.jpg`
- `event-science-technology-fair.jpg`
- `event-founders-day-celebration.jpg`
- `event-mathematics-olympiad.jpg`
- `event-myanmar-cultural-heritage-week.jpg`
- `event-graduation-ceremony-2025.jpg`

---

## Updating Content

All text content lives in `data/school.ts`. To update:
- School info → `schoolInfo` object
- Head of school message → `headOfSchool`
- Add/edit grades → `curriculums` array
- Teacher testimonials → `testimonials` array
- Gallery images → `galleryImages` array
- Events → `events` array
- FAQ → `faqs` array

No code changes needed — just edit the data file.

---

## Color Palette

| Token         | Value     | Usage              |
|---------------|-----------|--------------------|
| `--navy`      | `#0D1B2A` | Primary dark       |
| `--gold`      | `#C9A84C` | Accents, CTAs      |
| `--gold-light`| `#E2C472` | Hover states       |
| `--cream`     | `#FAF8F3` | Section backgrounds|
| `--slate`     | `#64748B` | Body text          |

---

## Dev Commands

```bash
npm run dev    # Start development server (http://localhost:3000)
npm run build  # Production build
npm run start  # Serve production build
```