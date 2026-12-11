---
"braid-design-system": minor
---

---
updated:
  - Tag
---

**Tag:** Add toggle interaction state

Adds `onToggle`, `toggleLabel`, and `pressed` props to support toggling a tag between an outlined and solid filled appearance.

**EXAMPLE USAGE:**

```jsx
<Tag
  pressed={pressed}
  onToggle={() => {
    ...
  }}
  toggleLabel={pressed ? 'Deselect Tag' : 'Select Tag'}
>
  Tag
</Tag>
```