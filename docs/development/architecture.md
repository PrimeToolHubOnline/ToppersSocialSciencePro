# TopperSocialSciencePro Architecture

Version: 1.0.0

Author: Nandan Verma

---

# Overview

TopperSocialSciencePro is a premium Blogger framework built using a modular, component-based architecture inspired by modern frontend engineering practices.

The project separates:

- Source Code
- Blogger Theme
- Demo Website
- Build Output
- Documentation
- Tests

This separation improves maintainability, scalability, and long-term development.

---

# Development Principle

**The `src/` directory is the single source of truth.**

All feature development must happen inside `src/`.

No new features should be developed directly inside the `theme/` directory.

---

# Project Structure

```
TopperSocialSciencePro/

├── assets/
│
├── build/
│
├── demo/
│
├── docs/
│
├── src/
│
├── tests/
│
├── theme/
│
├── CHANGELOG.md
├── README.md
├── PROJECT_STATUS.md
├── LICENSE
└── .gitignore
```

---

# Source Layer

The Source Layer contains all reusable components.

```
src/

    homepage/

        hero/

            hero.html
            hero.css
            hero.js

        categories/

            categories.html
            categories.css
            categories.js

        featured-posts/

        latest-posts/

        trending-posts/

        study-resources/

        newsletter/

        testimonials/

    header/

    footer/

    navigation/

    sidebar/

    widgets/

    templates/
```

Every feature is self-contained.

Each component owns:

- HTML
- CSS
- JavaScript
- README (optional)

This architecture makes every section independent.

---

# Theme Layer

The Theme Layer contains Blogger-specific implementation.

```
theme/

    css/

        style.css

        tokens.css

        base.css

        utilities.css

        components/

            header.css

            footer.css

            buttons.css

            cards.css

            sidebar.css

    includes/

    partials/

    xml/
```

The Theme Layer should contain Blogger integration, not feature development.

---

# Build Layer

The Build Layer contains generated production files.

```
build/

    TopperSocialSciencePro.xml

    CSS Bundle

    JS Bundle
```

Nothing inside build should be edited manually.

---

# Demo Layer

The Demo Layer contains preview pages used during development.

```
demo/

    homepage.html

    article.html

    category.html

    ...
```

The Demo Layer is only for previewing components.

---

# Documentation

```
docs/

    architecture.md

    coding-standards.md

    folder-structure.md

    roadmap.md
```

Documentation must always be kept up to date.

---

# Development Workflow

Developer

↓

src/

↓

Theme Assembly

↓

theme/

↓

Build

↓

demo/

↓

Release

---

# CSS Rules

Every component owns its own CSS.

Example:

```
hero/

    hero.css
```

No component should contain CSS belonging to another component.

---

# JavaScript Rules

Every component owns its own JavaScript.

Example:

```
newsletter/

    newsletter.js
```

Components must not directly modify unrelated components.

---

# HTML Rules

Every component owns its own HTML.

Example:

```
featured-posts/

    featured-posts.html
```

---

# Source of Truth

The following directories are editable:

✓ src/

✓ docs/

✓ tests/

The following directories are generated or integration layers:

✓ theme/

✓ build/

---

# Future Build System

Future versions of TopperSocialSciencePro will automatically assemble:

src/

↓

theme/

↓

build/

using a build pipeline.

This avoids duplicated code and guarantees consistency across releases.

---

# Architecture Principles

1. Single Source of Truth

All feature development happens inside `src/`.

2. Component Isolation

Every feature is independent.

3. Separation of Concerns

Development, integration, preview, and production are separate.

4. Maintainability

Every file has a single responsibility.

5. Scalability

The framework must support future growth without restructuring.

---

## Development Pipeline

Source
↓
src/

Integration
↓
theme/

Packaging
↓
build/

Preview
↓
demo/

Release
↓
GitHub

---

# Theme Responsibilities

theme/css/

Contains Blogger theme CSS generated from the source layer.

theme/includes/

Contains Blogger XML include fragments.

theme/partials/

Contains HTML partials used during theme assembly.

theme/xml/

Contains the Blogger XML theme structure.

theme/js/

Contains JavaScript assembled for Blogger.

---

# Build Pipeline

See:

docs/build-pipeline.md

for the complete workflow.

End of Document