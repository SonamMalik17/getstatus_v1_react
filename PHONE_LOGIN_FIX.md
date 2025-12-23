# Phone Login Fix

## Issue
The "Get Login Code" button was disabled even when entering a valid phone number (052-3596114).

## Root Cause
The Redux `loginSlice` initial state was missing the `phone` property, even though the component was trying to read from `state.login.phone`. This caused the phone value to be `undefined`, making the button validation fail.

## Fix Applied

### 1. Updated `loginSlice` Initial State
Added missing properties to match the TypeScript interface:

```typescript
const initialState: LoginSliceState = {
  // ... existing properties
  phone: getCellPhone() ?? '', // Added: alias for cellPhone
  failAttempt: 0, // Added
  maxFailAttempt: 10, // Added
  captchaVerified: false, // Added
  renderCaptchaWidgetId: null, // Added
  isNeed2FA: false, // Added
  isNeedMFA: false, // Added
  isExpireDeviceLastLogin: false, // Added
  invalidEmailErr: null, // Added
  invalidCellPhoneErr: null, // Added
};
```

### 2. Updated `setPhone` Action
Made sure both `phone` and `cellPhone` are kept in sync:

```typescript
setPhone: (state, action: PayloadAction<string>) => {
  state.cellPhone = action.payload;
  state.phone = action.payload; // Keep both in sync
},
```

## Testing
After the fix:
1. Refresh the page (`Cmd+R` or `Ctrl+R`)
2. Click on the "Phone" tab
3. Enter a valid Israeli phone number (e.g., `052-3596114`)
4. The "Get Login Code" button should now be enabled

## Valid Phone Formats
The validation accepts Israeli phone numbers in these formats:
- `0523596114` (10 digits starting with 05)
- `052-3596114` (with dash after 3rd digit)
- `9720523596114` (with country code 972)

## If Issue Persists
Check the browser console for errors:
1. Open DevTools (F12)
2. Go to Console tab
3. Look for any Redux state errors
4. Check if `state.login.phone` has a value when you type

The phone validation function is working correctly - the issue was purely that the Redux state wasn't initialized with the `phone` property.
