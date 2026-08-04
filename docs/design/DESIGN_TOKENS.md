# TopperSocialSciencePro Design Tokens

**Version:** 2.0.0  
**Status:** Draft  
**Author:** TopperSocialSciencePro Team  
**Last Updated:** 2026-08-04

---

# 1. Purpose

Design Tokens define the primitive visual values used throughout the project.

Every component should reference these tokens rather than hardcoded values.

---

# 2. Color Tokens

## Brand

| Token | Value |
|--------|-------|
| Primary | #2563EB |
| Primary Hover | #1D4ED8 |
| Secondary | #0EA5E9 |
| Accent | #F59E0B |

---

## Surface

| Token | Value |
|--------|-------|
| Background | #F8FAFC |
| Surface | #FFFFFF |
| Surface Secondary | #F1F5F9 |
| Surface Tertiary | #E2E8F0 |

---

## Text

| Token | Value |
|--------|-------|
| Heading | #0F172A |
| Body | #475569 |
| Muted | #64748B |
| Disabled | #94A3B8 |
| White | #FFFFFF |

---

## Border

| Token | Value |
|--------|-------|
| Light | #E2E8F0 |
| Medium | #CBD5E1 |
| Strong | #94A3B8 |

---

## Semantic

| Token | Value |
|--------|-------|
| Success | #10B981 |
| Warning | #F59E0B |
| Danger | #EF4444 |
| Info | #3B82F6 |

---

# 3. Typography Tokens

## Font Family

Heading

Playfair Display

Body

Inter

Monospace

JetBrains Mono

---

## Font Weight

300

400

500

600

700

800

900

---

## Font Sizes

| Token | Size |
|--------|------|
| Display | 72px |
| H1 | 56px |
| H2 | 40px |
| H3 | 32px |
| H4 | 24px |
| H5 | 20px |
| H6 | 18px |
| Body Large | 18px |
| Body | 16px |
| Small | 14px |
| Caption | 12px |

---

## Line Height

| Token | Value |
|--------|-------|
| Tight | 1.2 |
| Heading | 1.3 |
| Body | 1.7 |
| Relaxed | 1.9 |

---

# 4. Spacing Tokens

4px

8px

12px

16px

20px

24px

32px

40px

48px

64px

80px

96px

128px

160px

192px

Spacing should always use the nearest available token.

---

# 5. Radius Tokens

| Token | Value |
|--------|-------|
| XS | 4px |
| SM | 8px |
| MD | 12px |
| LG | 16px |
| XL | 24px |
| XXL | 32px |
| Full | 999px |

---

# 6. Shadow Tokens

## Small

0 2px 8px rgba(15,23,42,.06)

---

## Medium

0 8px 24px rgba(15,23,42,.08)

---

## Large

0 20px 48px rgba(15,23,42,.12)

---

## Floating

0 30px 70px rgba(15,23,42,.16)

---

# 7. Border Tokens

| Token | Value |
|--------|-------|
| Thin | 1px |
| Medium | 2px |
| Thick | 4px |

---

# 8. Opacity Tokens

100%

90%

80%

70%

60%

50%

40%

30%

20%

10%

---

# 9. Motion Tokens

## Duration

Fast

150ms

Normal

300ms

Slow

500ms

Extra Slow

800ms

---

## Timing

Ease

Ease In

Ease Out

Ease In Out

Linear

---

# 10. Blur Tokens

Small

4px

Medium

8px

Large

16px

Extra Large

24px

---

# 11. Z-Index Tokens

| Token | Value |
|--------|-------|
| Base | 1 |
| Sticky | 100 |
| Dropdown | 500 |
| Overlay | 700 |
| Header | 900 |
| Modal | 1000 |
| Toast | 1100 |
| Tooltip | 1200 |

---

# 12. Breakpoints

| Device | Width |
|---------|-------|
| Mobile | 576px |
| Tablet | 768px |
| Laptop | 992px |
| Desktop | 1200px |
| Wide | 1400px |

---

# 13. Container Widths

Small

720px

Medium

960px

Large

1140px

Extra Large

1320px

Fluid

92vw

---

# 14. Grid Tokens

Desktop

12 Columns

Tablet

8 Columns

Mobile

4 Columns

Gap

32px

---

# 15. Token Rules

- Never hardcode colors.
- Never hardcode spacing values.
- Never hardcode shadows.
- Always reference design tokens.
- Add new tokens only when a reusable need is identified.

---

# End of Document