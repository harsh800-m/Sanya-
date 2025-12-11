# 🎯 Acceptance Checklist

Use this checklist to verify that the Sanya Birthday App is working correctly.

## ✅ Setup & Installation

- [ ] Repository clones successfully
- [ ] `.env.example` exists with all required variables
- [ ] `npm install` runs without errors in both frontend and backend
- [ ] Docker Compose file is present and valid
- [ ] All scripts in `/scripts` are executable

## ✅ Local Development

- [ ] `docker-compose up` starts all services (postgres, minio, frontend, backend)
- [ ] PostgreSQL accessible on port 5432
- [ ] MinIO accessible on ports 9000 (API) and 9001 (console)
- [ ] Frontend runs on http://localhost:3000
- [ ] Backend API runs on http://localhost:4000
- [ ] Database migrations run successfully
- [ ] Database seeding creates admin user

## ✅ Frontend Pages

### Home Page (/)
- [ ] Hero section displays with headline "Happy Birthday, Sanya"
- [ ] Subheadline renders correctly
- [ ] Animated sunflower appears
- [ ] Polaroid image placeholder shows (or actual image if provided)
- [ ] Navigation cards display (Wishes, Moments, Petals, Video, Share)
- [ ] Surprise button triggers confetti animation
- [ ] All elements are responsive on mobile

### Wishes Page (/wishes)
- [ ] Page loads successfully
- [ ] Birthday message displays
- [ ] Sunflower click reveals hidden message
- [ ] Back to home link works
- [ ] "See Our Moments" button navigates correctly
- [ ] Animations play smoothly

### Moments/Gallery Page (/moments)
- [ ] Gallery grid displays
- [ ] Polaroid frames render correctly
- [ ] Images have proper placeholders if actual images missing
- [ ] Lightbox opens when clicking images
- [ ] Lightbox navigation (prev/next) works
- [ ] Lightbox close button works
- [ ] "Pick Sunflower Petals" button navigates correctly

### Sunflower Petals Page (/petals)
- [ ] All 6 petal cards display
- [ ] Clicking a petal reveals its message
- [ ] Revealed petals show different state
- [ ] Progress counter updates correctly
- [ ] All petals can be revealed
- [ ] Completion message shows when all revealed
- [ ] Keyboard navigation works (Tab + Enter/Space)
- [ ] "Watch the Video" button appears after completion

### Video Page (/video)
- [ ] Page loads successfully
- [ ] Desktop (>900px): Inline video player shows
- [ ] Mobile (<900px): "Best on laptop" banner displays
- [ ] Mobile: Download button present (if enabled)
- [ ] Video controls work (play, pause, fullscreen)
- [ ] Fallback message shows if video.mp4 missing
- [ ] "Share This" and "Back to Home" buttons work

### Share Page (/share)
- [ ] Page loads successfully
- [ ] Share URL displays correctly
- [ ] Copy button copies URL to clipboard
- [ ] Copy button shows "Copied!" feedback
- [ ] WhatsApp share button opens correct URL
- [ ] Instagram share shows copy prompt
- [ ] Preview card displays site metadata

### Admin Dashboard (/admin)
- [ ] Login page displays
- [ ] Login form validates inputs
- [ ] Default credentials work (admin@example.com / admin123)
- [ ] Invalid credentials show error
- [ ] Dashboard shows after successful login
- [ ] All admin cards display (Media, Content, Gallery, Preview)
- [ ] "View Site" button navigates to home

## ✅ Backend API

- [ ] Health check endpoint responds
- [ ] Auth login endpoint works (POST /api/auth/login)
- [ ] JWT token returned on successful login
- [ ] Media upload endpoint exists (POST /api/media/upload)
- [ ] Content endpoints work (GET/PUT /api/content)
- [ ] CORS configured correctly for frontend
- [ ] Validation works on API endpoints
- [ ] Error responses are properly formatted

## ✅ Design & Styling

- [ ] Pookie color palette applied throughout
- [ ] Quicksand font loads for body text
- [ ] Dancing Script font loads for headings
- [ ] Rounded corners (pookie style) on all cards
- [ ] Pill-shaped buttons throughout
- [ ] Soft shadows on interactive elements
- [ ] Smooth animations and transitions
- [ ] No layout shifts or flickering

## ✅ Animations & Interactions

- [ ] Framer Motion animations load correctly
- [ ] Sunflower sways/rotates gently
- [ ] Buttons have hover effects
- [ ] Buttons have bounce-on-click effect
- [ ] Page transitions are smooth
- [ ] Confetti animation works on surprise button
- [ ] Lightbox has entrance animation
- [ ] Petal reveal animation plays correctly

## ✅ Accessibility

- [ ] All interactive elements reachable by Tab key
- [ ] Focus outlines visible on focused elements
- [ ] Images have alt text
- [ ] Buttons have aria-labels where needed
- [ ] Color contrast meets WCAG AA
- [ ] Heading hierarchy is correct (h1, h2, h3)
- [ ] Screen reader tested (optional but recommended)
- [ ] Reduced motion respected (prefers-reduced-motion)

## ✅ Mobile Responsive

- [ ] All pages work on mobile (320px - 768px)
- [ ] Touch interactions work properly
- [ ] Buttons are large enough for touch (44x44px min)
- [ ] Text is readable on small screens
- [ ] No horizontal scrolling
- [ ] Lightbox swipe gestures work
- [ ] Video page shows mobile banner
- [ ] Navigation is easy on touch devices

## ✅ Performance

- [ ] Page loads in under 3 seconds
- [ ] Images lazy load
- [ ] No console errors in browser
- [ ] No 404 errors for resources
- [ ] Animations are smooth (60fps)
- [ ] No memory leaks in React DevTools
- [ ] Build size is reasonable (<1MB JS)

## ✅ Testing

- [ ] Frontend unit tests pass (`npm test` in frontend)
- [ ] Sunflower component tests pass
- [ ] Wishes page tests pass
- [ ] Backend tests pass (`npm test` in backend)
- [ ] E2E tests pass (`npm run test:e2e` in frontend)
- [ ] No linting errors
- [ ] TypeScript compilation succeeds

## ✅ CI/CD

- [ ] GitHub Actions workflow file exists
- [ ] Workflow runs on push/PR
- [ ] Frontend CI job passes (lint, test, build)
- [ ] Backend CI job passes (lint, test, build)
- [ ] No failing tests in CI

## ✅ Documentation

- [ ] README.md is comprehensive
- [ ] DEPLOYMENT.md has clear instructions
- [ ] .env.example includes all variables
- [ ] Code comments where needed
- [ ] API endpoints documented
- [ ] Scripts have usage instructions

## ✅ Video Integration

- [ ] Placeholder video path configured: `/media/video.mp4`
- [ ] README explains how to add final video
- [ ] Video upload via admin documented
- [ ] Video player has proper controls
- [ ] Mobile fallback works correctly
- [ ] Video poster image supported

## ✅ Security

- [ ] No secrets committed to repository
- [ ] .env files in .gitignore
- [ ] JWT secret is configurable
- [ ] File upload validates file types
- [ ] File upload enforces size limits
- [ ] SQL injection prevented (Prisma)
- [ ] XSS prevented (React escaping)
- [ ] CORS properly configured

## ✅ Production Ready

- [ ] Environment variables documented
- [ ] Database migrations defined
- [ ] Production build succeeds
- [ ] Dockerfile for frontend works
- [ ] Dockerfile for backend works
- [ ] Docker Compose for production works
- [ ] Deployment guide is complete
- [ ] Monitoring strategy documented (optional)

## 📊 Final Score

Count your checkmarks:
- **80-90**: Excellent! Ship it! 🚀
- **70-79**: Very good, minor fixes needed
- **60-69**: Good foundation, some work required
- **<60**: Needs more development

## 🐛 Known Issues

List any known issues or limitations:

1. _Example: Video upload in admin is mock implementation_
2. _Add actual issues here_

## 📝 Notes

Add any additional notes or observations:

---

**Date Tested**: ___________
**Tested By**: ___________
**Environment**: Local / Staging / Production
**Overall Status**: ✅ Pass / ⚠️ Partial / ❌ Fail
