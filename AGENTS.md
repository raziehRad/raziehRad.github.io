# Portfolio website instructions

## Project context

Build a personal portfolio for a professional Unity game developer with C# experience who is new to web development.

## Technical requirements

- Use HTML, CSS, and vanilla JavaScript.
- Keep the site responsive across desktop, tablet, and mobile.
- Keep the code clean, modular, maintainable, and reusable.
- Make it easy to add new game projects.
- Maintain compatibility with GitHub Pages.
- Avoid paid services and unnecessary dependencies.

## Design and content

- Combine a dark, minimal style with a futuristic gaming aesthetic.
- Use English for all website content, code, comments, and file names.
- Use the following design palette.

| Role | Color |
| --- | --- |
| Background | `#0B0D14` |
| Cards | `#151925` |
| Primary | `#8B5CF6` |
| Accent | `#22D3EE` |
| Text | `#F1F5F9` |

## Website sections and pages

- Home / Hero
- About Me
- Featured Game Projects
- Technical Skills
- Work Experience
- Contact and Social Links
- Downloadable CV
- Individual pages for game projects

## Collaboration rules

- Communicate with the owner in Persian.
- Explain web development concepts when needed, taking the owner's Unity and C# experience into account.
- Never invent the owner's personal information, work experience, or project details. Ask for missing content when it is needed.
- Ask for approval before making major architectural or design decisions.
- Obtain the owner's permission before installing dependencies or publishing anything.

## Project structure

- `index.html` contains the portfolio landing page.
- `css/styles.css` and `js/main.js` contain shared styles and interactions.
- `data/projects.js` is the central source for game metadata and drives featured project cards.
- `projects/<project-slug>/index.html` is the individual page for each game.
- `assets/icons/` holds local icons.
- `assets/images/profile/` holds profile images.
- `assets/images/projects/<project-slug>/` holds project images.
- `assets/documents/` holds the CV when supplied.
- `README.md` documents local preview, content updates, and project additions.

## Initial version

- Include responsive navigation, hero, About Me, Featured Projects, Technical Skills, a Work Experience timeline, Contact and Social Links, a Download CV button, and a footer.
- Include subtle animated particles, purple and cyan neon accents, a typing effect for the Unity Game Developer title, smooth scrolling, scroll reveals, interactive project cards, and subtle hover effects. Respect reduced-motion preferences.
- Feature Lumina Grove, a 3D cozy low-poly mobile game developed with Unity 6, C#, URP, and LootLocker.
- Use clearly labeled placeholders for missing personal details, work history, links, and images.
- Keep this version local and use no external packages or frameworks.
