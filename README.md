# USPS Shipping Label Generator

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Build the project:**
   ```bash
   npm run build
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Open in your browser:**
   ```
   http://localhost:3000
   ```

## Environment Variables

Before running the project, you need to set up environment variables in a `.env.local` file at the root of the project.

Create a `.env.local` file with the following content:

```
EASYPOST_API_KEY=YOUR_EASYPOST_API_KEY_HERE
NEXT_PUBLIC_APP_URL=YOUR_APP_URL_HERE
```

## Project Architecture

```
usps-shipping-label-generator/
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Input.tsx
│   │   ├── Button.tsx
│   │   ├── Modal.tsx
│   │   └── Spinner.tsx
│   └── types/
│       ├── address.ts
│       ├── parcel.ts
│       ├── label.ts
│       └── index.ts
├── tailwind.config.js
├── package.json
├── README.md
└── ...
```

- **app/**: Main app logic and routing (Next.js).
- **components/**: Atomic, reusable UI components.
- **types/**: TypeScript type declarations for data models.

## Assumptions & What I’d Do Next

- The app is designed for modern browsers and mobile devices.
- The backend API `/api/label` is assumed to be available and returns a label URL.
- All form validation is handled client-side with react-hook-form.
- UI/UX is optimized for clarity, accessibility, and mobile responsiveness.
- **Next steps:**  
  - Add unit/integration tests (Jest, React Testing Library).
  - Integrate Storybook to showcase and test UI components and their behavior
  - Improve accessibility (a11y) and keyboard navigation.
  - Implement address autocomplete using Google Places or OpenStreetMap APIs.

## Test environment

Access the live test environment hosted on Vercel [here](https://usps-shipping-label-generator-murex.vercel.app).

## Assessment Instructions

See the full challenge and requirements here:  
[Assessment Instructions (Google Doc)](https://docs.google.com/document/d/1q6g2LEIuapiI7M11iBVZjElRe_tIc0xy5d4VZcg3rDI/edit?tab=t.0#heading=h.cjjm3fw5a9s)
