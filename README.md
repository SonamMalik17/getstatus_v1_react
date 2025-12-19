# GetStatus Frontend React

React-based frontend application for GetStatus login and signup flows.

## Features

### Login Flow
- **Email/Password Login**: Traditional email and password authentication
- **Email/OTP Login**: Passwordless login using email OTP
- **SMS/Phone Login**: Login using phone number and SMS OTP
- **Multi-Factor Authentication (MFA)**: Support for 2FA and MFA flows
- **CAPTCHA Integration**: Google reCAPTCHA for failed login attempts (>= 10)
- **Account Locking**: Temporary and permanent account lock handling
- **OTP Management**: 180-second countdown timer, resend functionality
- **WebOTP API**: Auto-retrieve OTP from SMS (when supported)
- **Route-Specific Branding**: Custom logos and backgrounds per route
- **Error Handling**: Comprehensive error messages with translations

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **RTK Query** - API data fetching
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client
- **js-cookie** - Cookie management
- **react-google-recaptcha** - CAPTCHA integration

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   └── login/           # Login-specific components
├── pages/               # Page components
├── store/               # Redux store and slices
│   ├── slices/          # Redux slices
│   └── api/             # RTK Query API
├── services/            # Business logic services
│   ├── api/             # API client and endpoints
│   ├── validation/      # Form validation
│   └── storage/         # LocalStorage helpers
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── styles/              # Global styles
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file:
```
VITE_API_BASE_URL=http://localhost:3000
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## API Endpoints

The application expects the following API endpoints:

- `POST /api/auth/local/otp` - Send login OTP
- `POST /api/auth/local` - Password authentication
- `POST /api/auth/local/verify` - Verify OTP login
- `POST /api/auth/validate2fa` - Verify 2FA OTP
- `POST /api/auth/local/resend` - Resend login OTP
- `POST /api/auth/resendLoginOtp` - Resend 2FA OTP
- `GET /api/checkfailedLoginCount?email={email}` - Get failed login count
- `GET /api/user/role` - Get user role
- `GET /api/validateToken` - Validate token
- `GET /api/route/preview/{routeId}` - Get route preview

## Features Implemented

### Phase 1: Login Flow ✅
- [x] Project setup with Vite
- [x] Core UI components (Button, InputField, ToggleSwitch, OTPInput, AuthMethodTabs)
- [x] Redux store setup (authSlice, loginSlice, uiSlice)
- [x] API integration with RTK Query
- [x] Form validation (email, phone)
- [x] Custom hooks (useOTPTimer, useWebOTP, useFailedLoginCount)
- [x] Login components (EmailPasswordForm, EmailOTPForm, PhoneOTPForm, OTPVerification, MFAScreen)
- [x] CAPTCHA integration
- [x] Complete login flow logic
- [x] Error handling and messages
- [x] Post-login redirects
- [x] Route-specific branding
- [x] Edge cases (invited users, WebOTP, session expiry, etc.)

### Phase 2: Signup Flow (Future)
- [ ] Signup page implementation
- [ ] Signup form components
- [ ] Signup API integration
- [ ] Different signup types (passenger, stakeholder, orgMember, guest_user)

## Usage

### Login Routes

- `/login` - Main login page
- `/login?mobile` - Pre-select SMS tab
- `/login?cellPhone=050-1234567` - Pre-fill phone number
- `/login?routeId=xxx` - Route-specific branding
- `/login?lang=he` - Language preference

### Query Parameters

- `mobile` - Pre-select SMS tab
- `cellPhone` - Pre-fill cell phone number
- `routeId` - Route/project ID for custom branding
- `lang` - Language preference (he/en)
- `background` - Background color (hex without #)
- `jobId` - Job ID (stored for signup)
- `packageId` - Package ID (stored for signup)
- `client` - Client email (for iframe login)
- `expired` - Session expired flag

## Development

The application follows the PRD specifications in `PRD_LOGIN_FLOW.md` and uses the design from `react-inspiration-design.jsx` as reference.

## License

Copyright © 2024 getStatus
