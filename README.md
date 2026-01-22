# miRecall Memory Assistant

A beautifully designed Memory Assistant web app built with Next.js, featuring a calm and trustworthy UI for managing your personal files and memories.

## 🎨 Design Philosophy

- **Calm & Trustworthy**: Apple/Notion-level polish with soft shadows and rounded cards
- **Emotionally Reassuring**: Designed to handle your life's important data with care
- **Neutral Colors**: Soft stone tones with teal accents for a soothing experience
- **Smooth Animations**: Gentle micro-interactions powered by Framer Motion

## 🚀 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Lucide Icons** - Beautiful, consistent iconography

## 📁 Project Structure

```
mirecall-memory-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── inbox/              # Recent uploads & smart understanding
│   │   ├── file/[id]/          # File detail view with AI summary
│   │   ├── timeline/           # Photo memories by date
│   │   ├── reminders/          # Active, snoozed, completed reminders
│   │   ├── digest/             # Weekly digest by category
│   │   ├── vault/              # Secure, locked file storage
│   │   ├── layout.tsx          # Root layout with navigation
│   │   ├── page.tsx            # Home page (redirects to inbox)
│   │   └── globals.css         # Global styles and theme
│   │
│   └── components/             # Reusable UI components
│       ├── Navigation.tsx      # Top navigation bar
│       ├── ActionSheet.tsx     # Bottom drawer modal
│       ├── FileCard.tsx        # File display card
│       ├── EmptyState.tsx      # Empty state placeholder
│       ├── SkeletonLoader.tsx  # Loading skeleton
│       └── UploadButton.tsx    # Floating upload with drag & drop
│
├── lib/
│   ├── types.ts                # TypeScript type definitions
│   └── mock-data.ts            # Mock data for demo
│
└── public/                     # Static assets
```

## 🎯 Features

### 1️⃣ Inbox (`/inbox`)
- Card-based file list with previews
- Detected categories and "Loose End" badges
- Suggested actions for each file
- Empty state with upload encouragement

### 2️⃣ Upload Experience (Global)
- Floating "+ Upload" button
- Drag & drop full-screen overlay
- Upload progress animation
- Success state notifications

### 3️⃣ File Detail (`/file/[id]`)
- Large file preview (PDF/image/audio)
- AI-generated summary (expandable)
- Extracted key info (dates, names, amounts, locations)
- Action panel with:
  - Set reminder
  - Extract dates
  - Generate summary
  - Move to Vault

### 4️⃣ Timeline (`/timeline`)
- Vertical timeline organized by date
- Event clusters with photo grids
- Location and date chips
- Hover to expand events

### 5️⃣ Reminders (`/reminders`)
- Tabbed interface: Active, Snoozed, Completed, Stale
- Linked file previews
- Reminder reason text
- Quick actions: Done, Snooze, Help, Ignore

### 6️⃣ Weekly Digest (`/digest`)
- Grouped by category (medical, receipts, photos)
- Calm summary tone
- Bulk actions: Restart reminders, Mark done, Dismiss

### 7️⃣ Vault (`/vault`)
- Secure, locked aesthetic
- Password protection (demo mode)
- Encrypted file indicators
- Security reassurance messaging

## 🎨 Visual Guidelines

- **Background**: Light neutral stone tones (`stone-50`)
- **Cards**: White with subtle shadows and `xl` rounded corners
- **Typography**: 
  - Headings: `font-semibold`
  - Body: `font-regular`, readable sizes
- **Motion**: Fade + slide transitions, gentle micro-interactions
- **Colors**:
  - Primary: Teal (`teal-600`, `teal-700`)
  - Accent: Soft teal (`teal-50`)
  - Neutral: Stone palette

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd mirecall-memory-frontend

# Install dependencies (already done)
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📝 Mock Data

The app uses mock data defined in `lib/mock-data.ts`:
- Sample files (PDFs, images, audio)
- Reminders with various statuses
- Timeline events with photo clusters
- Weekly digest items by category

## 🎭 UI Components

### Shared Components

- **Navigation**: Top navigation bar with active tab indicator
- **ActionSheet**: Bottom drawer modal for actions
- **FileCard**: Reusable file display card with metadata
- **EmptyState**: Friendly empty state placeholders
- **SkeletonLoader**: Animated loading states
- **UploadButton**: Floating upload button with drag & drop

## 🎨 Customization

### Colors
Edit Tailwind theme in `tailwind.config.ts` and CSS variables in `src/app/globals.css`

### Mock Data
Modify `lib/mock-data.ts` to change sample files, reminders, and events

### Components
All components are in `src/components/` - fully customizable

## 📱 Responsive Design

- Fully responsive layout
- Mobile-optimized navigation
- Touch-friendly interactions
- Adaptive grid systems

## ⚠️ Important Notes

- **UI-Only**: No backend APIs or real file processing
- **Mock Data**: All data is hardcoded for demonstration
- **Demo Mode**: Authentication is simulated (any password works in Vault)
- **Placeholders**: File previews use placeholder images from Unsplash

## 🔮 Future Enhancements

To make this production-ready, you would need:
- Real file upload and storage
- AI processing for summaries and extraction
- User authentication
- Database for persistence
- API routes for data management
- Real encryption for Vault
- Push notifications for reminders

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons**

