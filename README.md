# PromptArena

Master AI Prompt Engineering. Score, Compete, Improve.

A comprehensive platform for creators to practice prompt engineering, receive AI and peer feedback, and compete in challenges within the Farcaster ecosystem.

## 🚀 Features

### Core Functionality
- **Prompt Practice Challenges**: Timed and untimed challenges focusing on specific AI creative skills
- **AI-Powered Scoring & Feedback**: Automatic evaluation using OpenAI's GPT models with detailed breakdowns
- **Leaderboards & Gamification**: Track progress, earn badges, and compete with other users
- **Community Peer Review**: Collaborative learning through peer feedback and reviews
- **Farcaster Integration**: Seamless authentication and social features within the Farcaster ecosystem

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom design system
- **Prisma** with SQLite database
- **OpenAI API** integration for AI scoring
- **Farcaster Frame SDK** for Base Mini App functionality
- **Responsive Design** optimized for mobile and desktop

## 🏗️ Architecture

### Data Model
- **Users**: Farcaster-integrated profiles with achievements and stats
- **Prompts**: Curated prompts with categories, difficulty levels, and tags
- **Challenges**: Time-bound competitions with scoring rubrics
- **Submissions**: User responses with AI and peer evaluations
- **Reviews**: Community feedback and ratings

### API Endpoints
- `GET/POST /api/challenges` - Challenge management
- `GET/POST /api/submissions` - Submission handling and AI scoring
- `GET/POST /api/reviews` - Peer review system
- `GET/POST/PUT /api/users` - User management
- `GET /api/leaderboard` - Rankings and statistics

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd promptarena
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your API keys:
   ```env
   OPENAI_API_KEY="your-openai-api-key"
   DATABASE_URL="file:./dev.db"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Background**: `hsl(220, 20%, 10%)`
- **Text**: `hsl(220, 10%, 95%)`
- **Accent**: `hsl(160, 80%, 50%)`
- **Primary**: `hsl(210, 90%, 50%)`
- **Surface**: `hsl(220, 20%, 15%)`

### Typography
- **Display**: 4xl font-bold
- **Heading**: 2xl font-semibold
- **Body**: base font-normal
- **Caption**: sm text-gray-400

### Components
- Responsive 12-column grid system
- Consistent spacing (4px increments)
- Smooth animations (200ms ease-in-out)
- Accessible design patterns

## 🔧 Development

### Project Structure
```
promptarena/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── components/        # React components
│   ├── lib/              # Utility libraries
│   └── globals.css       # Global styles
├── components/            # Shared components
│   ├── ui/               # UI primitives
│   └── screens/          # Screen components
├── lib/                   # Business logic
│   ├── db/               # Database operations
│   └── ai/               # AI integration
├── types/                 # TypeScript definitions
└── prisma/               # Database schema
```

### Key Components

#### UI Components
- `Button` - Customizable button with variants
- `Card` - Content container with header/footer
- `Input`/`Textarea` - Form inputs
- `Badge` - Status and category indicators
- `Avatar` - User profile images
- `Progress` - Progress bars and indicators

#### Screen Components
- `HomeScreen` - Dashboard with user stats and quick actions
- `ChallengesScreen` - Browse and filter challenges
- `LeaderboardScreen` - Rankings and competition
- `ProfileScreen` - User profile and achievements
- `ChallengeSubmissionScreen` - Submit responses to challenges
- `SubmissionReviewScreen` - Review peer submissions

#### Business Logic
- **Database Layer**: Prisma-based data operations
- **AI Scoring**: OpenAI integration for automated evaluation
- **User Management**: Farcaster authentication and profiles
- **Challenge System**: Time-based competitions with scoring

### API Integration

#### OpenAI
- **Purpose**: AI-powered scoring and feedback
- **Models**: GPT-4 for evaluation, GPT-3.5 for suggestions
- **Features**: Automated rubric-based assessment

#### Farcaster
- **Authentication**: User identity and profiles
- **Social Features**: Casts, reactions, and social interactions
- **Frames**: Base Mini App integration

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables for Production
```env
OPENAI_API_KEY="your-production-openai-key"
FARCASTER_HUB_API_KEY="your-farcaster-key"
BASE_RPC_URL="https://mainnet.base.org"
DATABASE_URL="your-production-database-url"
```

### Base Mini App Configuration
- Configure frame metadata for Farcaster
- Set up proper CORS policies
- Implement wallet connection for on-chain features

## 📊 Business Model

### Revenue Streams
- **Freemium Model**: Basic features free, premium features paid
- **Micro-transactions**: Challenge entry fees, boost purchases
- **Subscriptions**: Pro tier with advanced analytics and credits
- **Tokenized Features**: Platform-specific tokens for rewards

### Monetization Features
- Premium challenge packs
- Advanced AI scoring credits
- Enhanced analytics and insights
- Exclusive tournaments and badges

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js and the Farcaster ecosystem
- Powered by OpenAI's GPT models
- Designed for the Base network
- Inspired by the prompt engineering community

---

**PromptArena** - Where AI prompt engineering meets competitive gaming! 🎯🤖🏆

