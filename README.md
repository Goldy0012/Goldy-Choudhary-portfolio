# ⚡ Goldy's Portfolio — Personal Website

> A pixel-art pong animation, a gold-on-black aesthetic, and a whole lot of curiosity.  
> Built from scratch as a CS student at Arya College of Engineering & IT, Kukas.

---

## 🖥️ Live Demo

🔗 [https://goldy-choudhary.vercel.app](https://goldy-choudhary.vercel.app)

---

## ✨ What Is This?

This is my personal portfolio website — not just a place to list projects, but a reflection of how I think, learn, and build. The whole site is built around a **gold × black** visual identity inspired by a custom canvas-based **Pong animation** that renders my name pixel by pixel as a bouncing ball destroys each letter.

Every section was designed with intention:

- **Pong Hero** — A `<canvas>` animation where a ball bounces around and chips away at pixel-art text spelling *"Hi I am / Goldy"*, complete with AI-controlled paddles and glowing gold aesthetics.
- **Curiosity Section** — Instead of a boring "About Me", this section tells the story of *how* I learn — obsessively, hands-on, and with a lot of broken code along the way.
- **Contact Section** — Email, phone, and LinkedIn — all copyable, all styled.
- **Navbar & Footer** — Cohesive, animated, and monospace-forward.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 14** (App Router) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS** |
| Animations | **Framer Motion** |
| Canvas Animation | **Vanilla Canvas API** (no library) |
| Icons | **Lucide React** |
| Deployment | **Vercel** |

---

## 🧠 What I Learned Building This

### Canvas API — deeper than I expected
The Pong hero was the hardest part. I had to manually implement:
- Pixel-art font rendering using a custom `PIXEL_MAP` object
- AABB collision detection between the ball and each individual pixel block
- Smooth paddle AI using lerp (`paddle.y += (target - paddle.y) * 0.1`)
- Responsive rescaling — everything recalculates on `resize`

I went in thinking "how hard can a bouncing ball be?" — and came out with a genuine appreciation for game loops, frame-by-frame state mutation, and why `requestAnimationFrame` exists.

### Framer Motion — animation as a design tool
I used `useInView` + `motion` to stagger-reveal every section as it scrolls into view. The mobile menu uses `AnimatePresence` for enter/exit transitions. Framer Motion changed how I think about UI — animation isn't decoration, it's *communication*.

### Design Systems — even small projects need one
Every color, font choice, and spacing decision traces back to two things: `#FFD700` gold and `#0a0800` near-black. Having a defined visual language made every new component feel like it *belonged*. I picked Bebas Neue for display and Courier New for labels — a pairing I'm genuinely proud of.

### TypeScript — past the "why bother" phase
I used to skip types and add them later. On this project, I wrote interfaces first. The `Pixel`, `Ball`, and `Paddle` interfaces in the canvas component saved me hours of debugging state mutation bugs.

### Next.js App Router — modern patterns
This project forced me to understand `"use client"` vs server components, `useEffect` cleanup functions, and layout composition. Small things that matter at scale.

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/kaustubh010/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're in.

---
