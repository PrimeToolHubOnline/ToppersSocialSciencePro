# Build Pipeline

Version: 1.0.0

---

# Purpose

This document explains how source code flows through the framework until a production Blogger theme is produced.

The build pipeline guarantees that there is only one source of truth.

---

# Source of Truth

All development happens inside:

src/

No feature should be developed directly inside:

theme/

---

# Pipeline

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

# Source Layer

Contains:

- Components
- CSS
- JavaScript
- Templates

Everything starts here.

---

# Theme Layer

Contains Blogger integration.

Examples:

- XML
- Includes
- Blogger Layout
- Blogger Widgets

---

# Build Layer

Contains production-ready files.

Nothing inside build should be edited manually.

---

# Demo Layer

Used for testing and previewing components.

---

# Future

A future build system will automatically assemble:

src/

↓

theme/

↓

build/