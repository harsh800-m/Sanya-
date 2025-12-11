# 📸 Application Screenshots & Features

This document describes what each page looks like and how it functions.

## 🏠 Home Page (/)

**Visual Description**:
- Large, playful headline in Dancing Script font: "Happy Birthday, Sanya"
- Soft, warm subheadline below
- Animated sunflower (left side) with gentle swaying motion
- Polaroid photo frame (right side) with slight rotation, showing placeholder or Sanya's photo
- Grid of colorful navigation cards:
  - 💌 Birthday Wishes (blush pink)
  - 📸 Our Moments (mint green)
  - 🌻 Sunflower Petals (sunflower yellow)
  - 🎥 Special Video (blush pink)
  - 🔗 Share (mint green)
- Surprise button with confetti animation at bottom
- Soft pastel gradient blobs in background (animated)

**Interactions**:
- Navigation cards have hover lift effect
- Surprise button triggers colorful confetti burst
- Polaroid tilts to 0° on hover
- All elements fade in on page load

**Mobile Behavior**:
- Stacks vertically
- Single column navigation cards
- Smaller sunflower
- Touch-optimized button sizes

---

## 💌 Wishes Page (/wishes)

**Visual Description**:
- Page title: "Birthday Wishes" in script font
- White card with rounded corners (pookie-lg border radius)
- Main birthday message in readable sans-serif font
- Small sticker decorations in corners (✨, 💛)
- Interactive sunflower below message
- "Click the sunflower for something extra" instruction
- Hidden message revealed after click with heart icon

**Interactions**:
- Sunflower bounces gently when hovering
- Click reveals hidden message with slide-up animation
- Heart icon pulses after reveal
- "See Our Moments →" button at bottom

**Mobile Behavior**:
- Full-width card with padding
- Touch-friendly sunflower
- Text scales appropriately

---

## 📸 Moments / Gallery Page (/moments)

**Visual Description**:
- Page title: "Our Silly Moments"
- Masonry grid of polaroid-style photo frames
- Each polaroid has:
  - White border with extra space at bottom
  - Slight rotation (varies per photo)
  - Caption in handwritten font
  - Soft shadow
- Images have placeholder graphics if actual photos not provided
- "Pick Sunflower Petals →" button at bottom

**Interactions**:
- Polaroids rotate to 0° on hover with scale effect
- Click opens full-screen lightbox
- Lightbox features:
  - Black overlay with 90% opacity
  - Enlarged polaroid in center
  - Previous/Next navigation arrows
  - Close button (X) top-right
  - Swipe gestures on mobile
  - Image counter at bottom

**Mobile Behavior**:
- 1-2 column grid
- Swipe navigation in lightbox
- Touch-optimized controls

---

## 🌻 Sunflower Petals Page (/petals)

**Visual Description**:
- Page title: "Pick a Sunflower Petal"
- Subtitle: "Each petal has a little something for you"
- Grid of 6 petal cards (2 columns on mobile, 3 on desktop)
- Unrevealed petals show:
  - Sunflower emoji (animated rotation)
  - "Petal 1" label
  - "Click to reveal" instruction
  - Colorful background (yellow, pink, or mint)
- Revealed petals show:
  - Sweet message text
  - Sparkle emoji (✨) in corner
  - Slightly larger scale
- Progress counter: "3 / 6 petals revealed"
- Completion message when all revealed

**Interactions**:
- Cards bounce on hover (unrevealed only)
- Click triggers reveal animation with scale effect
- Each reveal plays subtle animation
- All petals revealed → "Watch the Video" button appears
- Keyboard accessible (Tab + Enter/Space)

**Mobile Behavior**:
- 2 column grid
- Large touch targets
- Vertical scrolling

---

## 🎥 Video Page (/video)

**Desktop View (>900px)**:
- Large heading: "Sanya — Please open this on a laptop to watch the full video."
- Subtitle explanation
- White card containing:
  - Aspect-ratio video player (16:9)
  - HTML5 video controls
  - Poster image before play
  - "Made with love just for you 💛" caption below
- Fallback message if video.mp4 not found
- Navigation buttons at bottom

**Mobile View (<900px)**:
- Prominent blush-colored banner card
- Large laptop icon (🖥️)
- Warning text: "Best viewed on laptop — video may be cropped on phone."
- Download button (if enabled)
- No inline video player shown

**Interactions**:
- Standard video controls (play, pause, seek, fullscreen, volume)
- Download button opens/downloads video
- Responsive behavior based on window width

---

## 🔗 Share Page (/share)

**Visual Description**:
- Page title: "Share the Love"
- Description text
- White card containing:
  - Share link input field (read-only) with cream background
  - Copy button with clipboard icon
  - "Copied!" feedback when clicked
  - Social share buttons:
    - WhatsApp (mint background)
    - Instagram (blush background)
  - Preview card showing:
    - Site title
    - Description
    - URL
- Thank you message at bottom

**Interactions**:
- Copy button changes to "Copied!" with checkmark
- WhatsApp button opens share dialog with pre-filled text
- Instagram button prompts to copy link
- All buttons have hover and tap effects

**Mobile Behavior**:
- Full-width elements
- Native share dialogs on mobile devices

---

## 🔐 Admin Dashboard (/admin)

**Login View**:
- Centered card with rounded corners
- "Admin Dashboard" heading in script font
- Email and password inputs with pookie styling:
  - Cream background
  - Rounded corners
  - Blush focus border
- Login button (sunflower yellow)
- Error message area (red background if invalid)
- "Back to Home" link

**Dashboard View (after login)**:
- "Admin Dashboard" heading
- "View Site" button top-right
- Grid of admin action cards:
  - 📤 Media Manager (sunflower)
  - ✏️ Content Editor (blush)
  - 🖼️ Gallery (mint)
  - 👁️ Preview (sunflower)
- Quick instructions panel with tips
- All cards have icons and hover effects

**Interactions**:
- Login validates credentials
- Dashboard cards navigate to respective sections
- Hover effects on all interactive elements

---

## 🎨 Design System Elements

### Colors
- **Sunflower**: #FFF1C6 (primary CTA)
- **Blush**: #FFDDE6 (secondary accents)
- **Mint**: #CFF7E6 (tertiary accents)
- **Cream**: #FFF9F0 (backgrounds)
- **Charcoal**: #2C2C2C (text)

### Typography
- **Headings**: Dancing Script (playful script)
- **Body**: Quicksand (rounded sans-serif)
- **Captions**: Smaller Quicksand with lighter weight

### Components
- **Buttons**: Pill-shaped, shadow, hover lift
- **Cards**: Rounded (12-20px), soft shadows
- **Polaroids**: White border, extra bottom padding
- **Inputs**: Cream background, rounded, blush focus

### Animations
- **Page load**: Fade in + slide up
- **Hover**: Subtle scale (1.05) + lift
- **Click**: Scale down (0.95) briefly
- **Transitions**: 0.2-0.3s ease
- **Special**: Confetti, petal reveals, sunflower sway

### Accessibility
- **Focus**: 2px blush outline with offset
- **Contrast**: All text meets WCAG AA
- **Keyboard**: Full navigation support
- **Screen readers**: ARIA labels where needed
- **Motion**: Respects prefers-reduced-motion

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (single column, larger touch targets)
- **Tablet**: 640px - 1024px (2 columns, optimized spacing)
- **Desktop**: > 1024px (3 columns, full features)
- **Video threshold**: 900px (player vs. banner toggle)

---

## ✨ Special Effects

1. **Confetti Animation**
   - Triggered by surprise button
   - Uses pastel colors from palette
   - Spreads from bottom-center
   - ~200 particles
   - Auto-clears after 3 seconds

2. **Sunflower Animation**
   - Gentle rotation: -2° to 2°
   - 4-second loop
   - Smooth easing
   - Hover pauses animation
   - Click triggers scale pulse

3. **Petal Reveal**
   - Scale from 1 to 1.1 to 1.05
   - 0.6s cubic-bezier animation
   - Opacity shift
   - Sparkle appears after
   - Optional confetti hearts

4. **Page Transitions**
   - Fade in: 0 to 1 opacity
   - Slide up: 20px to 0
   - Stagger children by 0.1s delay
   - 0.5-0.8s duration

5. **Lightbox**
   - Background fade: 0 to 0.9 opacity
   - Image scale: 0.9 to 1
   - Smooth open/close
   - Keyboard ESC closes

---

## 🎯 User Flow

```
Home (/)
  ├─→ Wishes (/wishes)
  │     └─→ Moments (/moments)
  │           └─→ Petals (/petals)
  │                 └─→ Video (/video)
  │                       └─→ Share (/share)
  │
  ├─→ Direct to any page via nav cards
  │
  └─→ Admin (/admin)
        └─→ Login → Dashboard → Management
```

**Recommended Path**:
1. Home → Read intro
2. Wishes → Read personal message
3. Moments → Browse photos
4. Petals → Reveal all messages
5. Video → Watch on laptop
6. Share → Share with others

---

## 🔍 Testing Views

When testing, check these states:

- [ ] Default/empty state (no video, placeholder images)
- [ ] Loaded state (with actual media)
- [ ] Error state (missing files, failed uploads)
- [ ] Loading state (spinners, skeletons)
- [ ] Success state (completed actions)
- [ ] Mobile portrait (320px - 480px)
- [ ] Mobile landscape (480px - 768px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (1024px+)
- [ ] Touch interactions
- [ ] Keyboard navigation
- [ ] Screen reader (optional but recommended)

---

**Note**: Actual screenshots would show real implementations. This document describes the intended visual and interactive experience. Add actual screenshot images to a `/screenshots` folder for visual reference.
