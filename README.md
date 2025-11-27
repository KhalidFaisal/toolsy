# Toolsy - Modern Tools Directory Web Application

![Toolsy](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4) ![License](https://img.shields.io/badge/license-MIT-green)

**Toolsy** is a modern, fast, and clean tools directory website offering free online utilities. Built with Next.js 15, TypeScript, and TailwindCSS, it provides a collection of essential tools with a beautiful UI and seamless light/dark mode support.

## ✨ Features

- 🎨 **Modern UI** - Clean, vibrant design with glassmorphism effects  
- 🌓 **Light/Dark Mode** - Seamless theme switching with persistence
- ⚡ **Fast Performance** - Optimized with Next.js 15 and Turbopack
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🔍 **Search Functionality** - Quick tool discovery
- 🛠️ **11 Essential Tools** - Ready to use out of the box

## 🛠️ Available Tools

### 1. **Word Counter**
- Real-time character, word, sentence, and line counting
- Reading time estimation
- Copy text functionality

### 2. **Base64 Encoder/Decoder**
- Encode text to Base64 format
- Decode Base64 back to plain text
- Error handling for invalid input

### 3. **QR Code Generator**
- Generate QR codes from any text or URL
- Real-time canvas preview
- Download as PNG image

### 4. **Timestamp Converter**
- Convert Unix timestamps to human-readable dates
- Convert dates to Unix timestamps
- Multiple format display (ISO, UTC, Local)
- Copy any format with one click

### 5. **Image Compressor**
- Client-side image compression
- Adjustable quality slider
- Preview before/after comparison
- File size reduction percentage
- Download compressed images

### 6. **JSON Formatter**
- Format and validate JSON
- Minify JSON for production
- Syntax error detection
- Copy formatted result

### 7. **UUID Generator**
- Generate v4 UUIDs
- Bulk generation (up to 50)
- Copy single or all UUIDs

### 8. **Password Generator**
- Customizable length (8-64)
- Toggle uppercase, lowercase, numbers, symbols
- Secure random generation

### 9. **Case Converter**
- Convert text to UPPERCASE, lowercase
- Title Case, Sentence case
- camelCase, snake_case, kebab-case

### 10. **Lorem Ipsum Generator**
- Generate paragraphs, sentences, or words
- Adjustable count
- Copy generated text

### 11. **URL Encoder/Decoder**
- Encode URLs for safe transmission
- Decode URLs to read content
- Toggle between modes

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [TailwindCSS 4](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Theme:** [next-themes](https://github.com/pacocoursey/next-themes)
- **QR Generation:** [qrcode](https://www.npmjs.com/package/qrcode)
- **Image Compression:** [browser-image-compression](https://www.npmjs.com/package/browser-image-compression)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn or pnpm

### Setup Steps

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd toolsy
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

\`\`\`
toolsy/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Homepage with search and categories
│   ├── globals.css         # Global styles with color variables
│   └── tools/[slug]/page.tsx  # Dynamic tool pages
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Header with search and theme toggle
│   │   ├── Footer.tsx      # Footer component
│   │   └── ThemeToggle.tsx # Dark/Light mode switcher
│   ├── tools/              # Custom tool implementations (11)
│   │   └── templates/      # Generic templates (5)
│   │       ├── UnitConverterTool.tsx      # 20 unit converters
│   │       ├── TextTransformerTool.tsx    # 20 text tools
│   │       ├── CalculatorTool.tsx         # 15 calculators
│   │       ├── ColorTool.tsx              # 10 color tools
│   │       ├── FormatterTool.tsx          # 10 formatters
│   │       └── HashTool.tsx               # 4 hash generators
│   ├── ToolCard.tsx        # Reusable tool card component
│   └── ui/                 # ShadCN UI components
├── data/
│   └── tools.json          # Tool database (100 tools)
├── lib/
│   └── tools.ts            # Tool utility functions
└── public/                 # Static assets
\`\`\`

## 🎯 Available Tools (100 Total)

### Text Tools (31)
Word Counter, Case Converter, Lorem Ipsum, Base64 Encoder/Decoder, URL Encoder/Decoder, Text Reverser, Upside Down Text, Morse Code, Binary/Hex/ASCII Converters, Slugify, Snake/Kebab/Camel/Pascal/Title/Constant/Dot/Path/Sentence  Case, ROT13, Remove Spaces/Lines, Zalgo Text

### Unit Converters (20)
Length, Weight, Volume, Area, Speed, Time, Digital Storage, Energy, Pressure, Power, Angle, Data Transfer, Force, Density, Torque, Flow Rate, Frequency, Illuminance, Fuel Economy, Radiation

### Math & Calculators (15)
BMI, Percentage, Tip, Discount, VAT, Loan, Compound Interest, Age, Grade, Speed, Fuel Cost, Random Number, Factorial, Square Root, Power

### Color Tools (10)
Color Picker, Color Converter, Gradient Generator, Random Color, Color Shades, Contrast Checker, Color Palette, CSS Colors, Color Blindness Simulator, Image Color Picker

### Code Formatters (10)
HTML, CSS, JavaScript, SQL, XML Formatters, Markdown Preview, YAML Formatter, HTML/CSS/JS Minifiers

### Developer Tools (8)
JSON Formatter, Timestamp Converter, QR Code Generator, MD5/SHA-1/SHA-256/Bcrypt Generators

### Image Tools (1)
Image Compressor

### Security Tools (1)
Password Generator

### Miscellaneous (4)mmands

\`\`\`bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
\`\`\`

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

The app is a standard Next.js application and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- Any Node.js hosting

## 🗺️ Roadmap & Next Steps

### Immediate Enhancements
- [ ] Add more tools (JSON Formatter, Color Picker, UUID Generator, etc.)
- [ ] Implement user favorites/bookmarks
- [ ] Add PWA support for offline access
- [ ] Implement tool usage analytics

### Future Features
- [ ] User authentication (login/signup)
- [ ] Save tool results to cloud
- [ ] Share tool results via URL
- [ ] API access for tools
- [ ] Export results in multiple formats
- [ ] Tool categories expansion (AI Tools, Finance Tools, etc.)

### Infrastructure
- [ ] Migrate from JSON to Supabase database
- [ ] Add comprehensive testing (Jest, Playwright)
- [ ] Implement rate limiting
- [ ] Add API documentation
- [ ] Create mobile apps (React Native)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [ShadCN UI](https://ui.shadcn.com/) - Beautiful UI components
- [Vercel](https://vercel.com) - Deployment platform
- [Lucide](https://lucide.dev/) - Icon library

---

**Made with ❤️ by the Toolsy Team**

For questions or support, please open an issue on GitHub.
