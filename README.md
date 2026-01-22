# SocialFly AI - Social Media Management Platform

A modern, scalable Next.js application for managing social media accounts with AI-powered insights and automation.

## 🚀 Features

- **Dashboard Home**: Comprehensive overview with connected accounts, health metrics, trending topics, AI alerts, and content recommendations
- **Create Post Modal**: Multi-platform post creation with media upload, AI generation, and scheduling
- **Manage Connections**: Secure social media account management with authentication status tracking
- **Content Suggestions**: AI-powered content recommendations with filtering and priority management
- **Connect Account Modal**: Secure OAuth flow for connecting social media accounts

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Material Icons
- **Fonts**: Inter (Google Fonts)
- **Image Optimization**: Next.js Image Component

## 📁 Project Structure

```
socialflyai-frontend/
├── app/                          # Next.js App Router
│   ├── dashboard/               # Dashboard page
│   ├── connections/             # Manage connections page
│   ├── suggestions/             # Content suggestions page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── layout/                  # Layout components
│   │   ├── DashboardLayout.tsx  # Main dashboard layout
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── Header.tsx           # Header with search and notifications
│   ├── dashboard/               # Dashboard-specific components
│   │   ├── ConnectedAccountsCard.tsx
│   │   ├── AccountHealthCard.tsx
│   │   ├── TrendingTopicsCard.tsx
│   │   ├── AIAlertsCard.tsx
│   │   └── RecommendationsFeedCard.tsx
│   ├── connections/             # Connection management components
│   │   └── ConnectionCard.tsx
│   ├── suggestions/             # Suggestion components
│   │   └── SuggestionCard.tsx
│   └── modals/                  # Modal components
│       ├── CreatePostModal.tsx
│       └── ConnectAccountModal.tsx
├── types/                       # TypeScript type definitions
│   └── index.ts
├── lib/                         # Utility functions and data
│   └── mockData.ts              # Mock data for development
├── public/                      # Static assets
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies

```

## 🎨 Design System

### Colors
- **Primary Green**: `#0be27d` - Main brand color
- **Primary Light**: `#10b981` - Lighter shade
- **Primary Dark**: `#059669` - Darker shade
- **Slate**: Full range from 50-900 for neutrals

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold), 800 (Extra Bold)

### Spacing
- Follows 8px grid system
- Consistent padding and margins using Tailwind utilities

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd socialflyai-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔗 Page Routes

- `/` - Landing page with navigation to all features
- `/dashboard` - Main dashboard with overview cards
- `/dashboard?modal=create-post` - Dashboard with create post modal
- `/connections` - Manage social media connections
- `/suggestions` - AI-powered content suggestions

## 🧩 Component Architecture

### Scalability Features

1. **Modular Components**: Each component is self-contained and reusable
2. **Type Safety**: Full TypeScript implementation with defined interfaces
3. **Layout System**: Reusable `DashboardLayout` component for consistent UI
4. **Mock Data Layer**: Centralized data management in `lib/mockData.ts`
5. **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Key Components

#### Layout Components
- `DashboardLayout`: Wrapper with sidebar and header
- `Sidebar`: Navigation with active state management
- `Header`: Search, notifications, and user profile

#### Dashboard Components
- `ConnectedAccountsCard`: Display connected social accounts
- `AccountHealthCard`: Show account metrics and health scores
- `TrendingTopicsCard`: Display trending topics with categories
- `AIAlertsCard`: AI-generated alerts and insights
- `RecommendationsFeedCard`: Content recommendations with actions

#### Modal Components
- `CreatePostModal`: Multi-platform post creation with scheduling
- `ConnectAccountModal`: OAuth authorization flow

## 🎯 Future Enhancements

- [ ] Real API integration (replace mock data)
- [ ] Authentication system (NextAuth.js)
- [ ] Real-time notifications
- [ ] Analytics dashboard
- [ ] Content calendar view
- [ ] Advanced AI features (image generation, caption optimization)
- [ ] Team collaboration features
- [ ] Dark mode support

## 🔒 Security

- Client-side only authentication UI (backend integration needed)
- No sensitive data stored in frontend
- Environment variables for API keys (when integrated)
- HTTPS required for production

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is proprietary software.

## 👥 Contributors

Built with ❤️ by the SocialFly AI team

---

For questions or support, please contact: support@socialfly.ai
