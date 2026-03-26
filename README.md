# AT Wallet — React App

A mobile wallet UI built from your Figma design, with 5 fully navigable screens.

## Screens
- **Login Screen** — Email/password sign in
- **Dashboard** — Balance card + quick actions
- **Top Up Screen** — Select amount & payment method
- **Payment Successful** — Confirmation with receipt
- **Transaction History** — List of all transactions

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Root with screen router
├── App.css              # Global styles & design tokens
├── main.jsx             # Entry point
├── components/
│   └── BottomNav.jsx    # Shared bottom navigation
└── pages/
    ├── LoginScreen.jsx
    ├── Dashboard.jsx
    ├── TopUpScreen.jsx
    ├── PaymentSuccess.jsx
    └── TransactionHistory.jsx
```

## Tech Stack
- React 18
- Vite
- CSS Variables (no external UI library)
- DM Sans + DM Mono fonts (Google Fonts)
