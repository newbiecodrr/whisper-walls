# Interview Prep: Whisper Wall

### 1. What is this project and what problem does it solve?
Whisper Wall is a frontend-only, anonymous confession board designed for small communities like college batches, offices, or friend groups. The problem it solves is providing a safe, temporary space for people to vent, share secrets, or post hot takes without the pressure of tying it to their identity. It acts like a digital version of a physical corkboard where people can pin up anonymous notes.

### 2. What's the tech stack and why?
- **React**: For building the UI. Since this project is highly interactive (posting, reacting, switching tabs), React's component-based architecture makes it easy to manage state and modularize the UI.
- **Vite**: Used for scaffolding and building the app. It's incredibly fast compared to Create React App, providing instant hot module replacement (HMR) during development.
- **Tailwind CSS (v4)**: For styling. It allowed me to rapidly build the custom "zine/paper" aesthetic without writing a ton of custom CSS, while still giving me the flexibility to use custom tokens for fonts and colors.
- **Framer Motion**: For animations. It makes it incredibly easy to add high-quality, physics-based animations (like the bouncy reactions or staggered card entrances) which makes the app feel polished and alive.

### 3. What React concepts are used and where?
- **useState**: Used in `Composer.jsx` to track the text input and selected mood. Also used in `Feed.jsx` to store the array of confessions.
- **useEffect**: Used in `Feed.jsx` to save confessions to `localStorage` whenever the array changes. Also used in `Composer.jsx` to set up an interval that rotates the placeholder text every 3 seconds.
- **Props**: Passed down everywhere, like passing the `confession` object and `onReact` callback from `Feed.jsx` down to `ConfessionCard.jsx`.
- **Component Composition**: Seen in `Feed.jsx`, which acts as a container that composes `ConfessionCard`, `Composer`, and `EmptyState` together to build the full page.
- **Lifting State Up**: The confessions array is kept in `Feed.jsx` rather than in individual cards. When a user clicks a reaction in `ReactionBar.jsx`, it calls an `onReact` function passed down from `Feed.jsx`, which actually updates the state.
- **Conditional Rendering**: In `Feed.jsx`, we conditionally render either the `<EmptyState />` or the masonry grid of cards based on whether `confessions.length === 0`.
- **Controlled Inputs**: The `<textarea>` in `Composer.jsx` is a controlled component—its `value` is driven entirely by React state, allowing me to easily enforce the 500-character limit.

### 4. How is state managed here?
State is managed entirely locally using React's `useState` hook, and persisted using the browser's `localStorage` (implemented via `useEffect` in `Feed.jsx`). This is perfectly fine for a frontend-only portfolio demo to prove I can build complex UIs and manage data flow. However, in a real app, this would need to change. A real backend would add:
- **Database**: To store confessions globally so everyone sees the same wall.
- **Auth & Session Management**: Even though it's anonymous, we'd need session IDs or tokens to prevent users from spamming the wall or reacting to a post 1,000 times.
- **Server-Side Filtering**: To automatically block hate speech or doxing before it reaches the wall.

### 5. How does the animation system work?
I used Framer Motion for declarative animations. The core concepts used are:
- `initial` and `animate`: To define the start and end states (e.g., fading in a modal).
- `whileHover` and `whileTap`: For micro-interactions, like the slight lift of a card on hover, or the "bounce" when clicking a reaction emoji.
- `delay`: Used with the `index` prop in `ConfessionCard.jsx` to create a staggered entrance effect.

Here’s a snippet showing how I used `whileTap` with a spring transition to create a satisfying bounce effect for the reaction buttons:
```jsx
<motion.button
  whileTap={{ scale: 1.3 }}
  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
  onClick={() => onReact(key)}
>
  {emoji}
</motion.button>
```

### 6. What design decisions were made and why?
I specifically wanted to avoid the generic "AI-app" look (dark mode, purple gradients, excessive glassmorphism). Instead, I aimed for an organic, editorial "zine" aesthetic:
- **Paper Texture**: Added a subtle SVG noise filter (`.grain-overlay`) over warm off-white backgrounds to make it feel like physical paper.
- **Typography Pairing**: I used a sharp editorial serif (`Fraunces`) for headlines, a readable serif (`Newsreader`) for body text, and a typewriter-style monospace (`JetBrains Mono`) for UI elements like buttons and timestamps. It gives a raw, analog feel.
- **Irregularities**: Cards have slightly randomized rotations and irregular border radii. This breaks the perfect grid and makes the wall feel hand-crafted and alive.
- **Neumorphism**: Buttons and cards use soft, layered shadows that blend into the background to look debossed/embossed, reinforcing the physical feel.

### 7. What would you build next if this had a real backend?
If I were hooking this up to a Node.js/PostgreSQL backend, my Phase 2 features would include:
1. **Replies/Threads**: Allowing users to anonymously reply to specific confessions.
2. **Anonymous Handles**: Generating fun, random animal names (e.g., "Secretive Badger") per session so users could track who said what within a single thread without knowing their real identities.
3. **Push Notifications**: Letting users know when their specific confession got a lot of reactions or replies.
