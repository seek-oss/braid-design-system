---
"braid-design-system": minor
---

---
updated:
  - Tag
---

**Tag:** Add toggle interaction state to Tag

**EXAMPLE USAGE:**
```jsx
<Tag
  toggled={toggled}
  onToggle={() => {
    ...
  }}
  toggleLabel={toggled ? 'Deselect Tag' : 'Select Tag'}
>
  Tag
</Tag>
```