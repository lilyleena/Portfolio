# Tha Lina — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

All content lives in `src/data/` — you rarely need to touch components.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, title, email, **GitHub / LinkedIn URLs**, portrait, hero video, "currently learning" |
| `projects.ts` | Projects: description, highlights, tech, screenshot, repo / demo links |
| `skills.ts` | Skill groups. `learning: true` marks a skill as "currently learning" |
| `journey.ts` | HRD Advanced Course learning tracks (Microservices, Local LLM & RAG) |
| `education.ts` | Education timeline, soft skills, languages |

- **Social links**: set `github` and `linkedin` in `site.ts`. Empty values are hidden everywhere.
- **Screenshots**: put images in `public/projects/` and set `image: "/projects/webblock.png"`.
  Without an image, a designed illustration is shown.
- **New project**: add an object to `projects` in `projects.ts` (`layout: "split"`, `preview: "generic"`).
- **Portrait**: put a photo at `public/images/portrait.jpg` and set `portrait` in `site.ts`.

## Structure

```
src/
  app/            layout (fonts, theme script) + page
  components/
    layout/       Navbar, Footer
    sections/     Hero, About, Projects, Skills, Journey, Education, Contact
    projects/     ProjectPreview (screenshot or illustration)
    journey/      RagPipeline, MicroservicesMap
    ui/           Reveal, ButtonLink, SectionHeader, VideoBackground, ThemeToggle, CopyEmail
  data/           all editable content
```
