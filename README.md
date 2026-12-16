# Carlos Ledoux — Developer Portfolio

[![Portfolio](https://img.shields.io/badge/Live-cledoux.org-00ff41?style=flat-square&logo=netlify)](https://cledoux.org/)
![Ruby](https://img.shields.io/badge/Ruby-3.3.5-CC342D?style=flat-square&logo=ruby)
![Middleman](https://img.shields.io/badge/Middleman-Static%20Site-F1C40F?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)

I'm Carlos Ledoux, a full-stack developer focused on backend systems. I work with Ruby on Rails, React, Node.js and AWS. My projects range from a multiplayer board game server to a shop for Japanese imports in Mexico.

**[Visit my portfolio](https://cledoux.org/)** · [Try Colony Playtest](https://colony.cledoux.org/demo) · [LinkedIn](https://www.linkedin.com/in/carlos-ledoux/) · [Email](mailto:carlosledoux@gmail.com)

[![Carlos Ledoux — portfolio preview](source/images/og-image.jpg)](https://cledoux.org/)

## Featured projects

### [Colony Playtest](https://colony.cledoux.org/)

I built this server to playtest a board game I'm designing. Humans and AI opponents share a table. The server validates moves and sends each player only what their seat can see. Players can reconnect mid-game, and I can review the logs afterward.

[Play two rounds against the AI without an account](https://colony.cledoux.org/demo)

`Node.js` `WebSockets` `AWS Cognito` `Amazon S3`

### [Otaku Mandado](https://github.com/cledx/otaku_mandado)

A shop for Japanese imports in Mexico that combines timed sales with an always-open catalog. Orders reserve inventory, prices convert from yen to pesos, and Claude drafts Spanish product descriptions from photos.

`Ruby on Rails` `React` `Claude API` `Cloudinary`

### Team projects

| Project | What it does | Built with |
| --- | --- | --- |
| [Forkcast](https://github.com/cledx/Forkcast) | Generates weekly meal plans and combines ingredients into one shopping list. | Rails, Hotwire, OpenAI |
| [A&D](https://github.com/cledx/A_n_D) | Lets players shape a text adventure through their choices while an AI game master narrates. | Rails, Stimulus, OpenAI, PostgreSQL |
| [Apex Estate Sales](https://github.com/cledx/apex) | Helps a Texas estate sale company publish listings and customers save items they want to see. | Rails, Hotwire, Cloudinary |

## How the portfolio works

The interface takes its cues from vintage CRT monitors. Each project appears inside a monitor frame. Open a project to browse its gallery, then select **Full size** to see the screenshot without scanlines. In full-screen view, use the left and right arrow keys to move between images and Escape to return to the project.

Middleman builds the site with Ruby, ERB and Sass. Bootstrap 5 provides the layout and project modal. Vanilla JavaScript handles the gallery and reveals the navigation bar when the hero scrolls out of view.

```mermaid
flowchart LR
    A[Project YAML] --> C[Middleman build]
    B[Screenshot folders] --> C
    C --> D[HTML with project cards and embedded JSON]
    D --> E[Static site on Netlify]
    E --> F[JavaScript gallery in the browser]
```

Ruby helpers discover screenshots at build time. The browser reads project details from JSON embedded in the page, so opening a project requires no separate API request.

## Run locally

Install Ruby 3.3.5 and Bundler, then run the following commands.

```bash
git clone https://github.com/cledx/profile.git
cd profile
bundle install
bundle exec middleman server
```

Open [localhost:4567](http://localhost:4567).

## Project structure

```text
├── data/projects.yml          # Project descriptions, tags and links
├── source/
│   ├── images/projects/       # One screenshot folder per project
│   ├── javascripts/site.js    # Navigation, modal and lightbox
│   ├── layouts/layout.erb     # HTML shell and social metadata
│   ├── partials/              # Page sections
│   ├── stylesheets/           # Sass configuration and components
│   └── index.html.erb         # Homepage
├── config.rb                  # Middleman settings and image helpers
├── Gemfile                    # Ruby dependencies
└── netlify.toml               # Deployment settings
```

## Add a project

Add an entry to [data/projects.yml](data/projects.yml). Entries appear in file order.

```yaml
- name: Example Project
  tagline: A short summary for the project card
  tags: [Rails, React, PostgreSQL]
  description: Explain who uses the application and what it helps them do.
  highlights:
    - Describe a technical challenge and how you solved it.
    - Explain the result for users.
  image: projects/example
  url: https://example.com
  github: https://github.com/username/example
  online: true
```

Place screenshots in `source/images/projects/example/`. The [image helpers](config.rb) accept PNG, JPG, JPEG, GIF and WebP files. The first image in the sorted gallery becomes the card preview. Files named `1` with a supported extension sort last. If the folder is missing or empty, the card uses a placeholder.

Set `online: false` to hide live links while keeping the GitHub link available. For multiple live actions, see the Colony Playtest entry in the YAML file.

## Build and deploy

To reproduce the Netlify build locally, run the command from [netlify.toml](netlify.toml).

```bash
bundle exec middleman build --verbose
```

Netlify uses Ruby 3.3.5 and publishes the generated `build/` directory.

## Acknowledgments

This site started with [dmbf29's Middleman Template](https://github.com/dmbf29/middleman-template).
