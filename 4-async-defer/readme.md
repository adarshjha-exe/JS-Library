**Quick Decision Chart**

```text
Kya script kisi aur script pe depend karta hai?
├── Haan → defer ✅
└── Nahi → Kya use DOM chahiye?
            ├── Haan → defer ✅
            └── Nahi → async ✅ (analytics, ads, tracking)

Special cases:
- Inline script (<script> bina src ke) → na async kaam karta, na defer
```

> **script type="module" → by default DEFER hota hai!**

**1.OUTPUT**

```js
<script defer src="a.js"></script>   <!-- console.log("A") -->
<script async src="b.js"></script>   <!-- console.log("B") -->
<script defer src="c.js"></script>   <!-- console.log("C") -->
```

- B (unpredictable time pe), phir A, phir C — async ka koi guarantee nahi, defer wale document order mein chalenge.

**2.OUTPUT**

```js
<script defer>console.log(document.getElementById('app')); // null</script>
```

- Defer sirf src attribute wale scripts pe kaam karta hai. Inline script immediately execute hoga — DOM ready se pehle.
