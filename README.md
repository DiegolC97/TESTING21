# TESTEST

A modern Next.js application built with TypeScript, providing a solid foundation for scalable web development.

## Features

- ⚡ **Next.js 14** - React framework with App Router
- 🔷 **TypeScript** - Type safety and enhanced developer experience
- 🎨 **ESLint + Prettier** - Code linting and formatting
- 📁 **Organized Structure** - Clean and scalable project organization
- 🔧 **Development Tools** - Pre-configured development environment

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Linting**: ESLint
- **Formatting**: Prettier
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
├── src/
│   ├── app/                 # App Router directory
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/         # Reusable components
│   ├── lib/               # Utility functions
│   └── types/             # TypeScript type definitions
├── public/                # Static assets
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── next.config.js        # Next.js configuration
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## Development

This project follows modern React and Next.js best practices:

- **App Router**: Uses Next.js 14 App Router for file-based routing
- **TypeScript**: Strict type checking enabled
- **Code Quality**: ESLint and Prettier for consistent code style
- **Import Aliases**: Configured path aliases for cleaner imports

## Deployment

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

For other deployment options, refer to the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and type checking
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).