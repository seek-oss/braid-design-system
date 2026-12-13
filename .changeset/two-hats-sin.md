---
"braid-design-system": patch
---

---
updated:
  - Tabs
---

**Tabs:** Update selected indicator width when tab size changes

Fixes an issue where the selected tab indicator would not resize or reposition when a tab's dimensions changed after initial render (e.g. an async `Badge` appearing on a tab).