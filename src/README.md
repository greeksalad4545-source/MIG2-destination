package src/README.md
# Project Overview

## Architecture Summary
- **Entry Point**: `App.jsx` configures a `BrowserRouter` with two routes:
  - `/` → `LoginScreen`
  - `/home` → `HomeScreen`
- **LoginScreen**: Displays a header and a centered `PrimaryButton`. Clicking the button navigates to `/home`.
- **HomeScreen**: Shows the text **“Welcome Home”**.

## Naming Convention
- Component and file names follow **PascalCase** (e.g., `PrimaryButton.jsx`, `LoginScreen.jsx`).

## Dependencies
- react
- react-dom
- react-router-dom (v6)
- prop-types (optional)

## Setup & Build Workflow
1. Initialize project  
   `npm init -y`
2. Install dependencies  
   `npm install react react-dom react-router-dom`  
   `npm install --save-dev prop-types`
3. Add a bundler (Vite recommended)  
   `npm install --save-dev vite @vitejs/plugin-react`  
   `npx vite`
4. Project structure  

```
src/
├─ components/
│   └─ PrimaryButton.jsx
├─ screens/
│   ├─ LoginScreen.jsx
│   └─ HomeScreen.jsx
├─ App.jsx
├─ main.jsx
└─ README.md
```

5. Run development server  
   `npm run dev`

## Testing Strategy (Optional)
- Use Jest and React Testing Library to verify:
  1. `LoginScreen` renders `PrimaryButton`.
  2. Clicking the button navigates to `/home`.
  3. `HomeScreen` displays “Welcome Home”.

## Styling Considerations
- No custom CSS required for core functionality. Default browser styling is sufficient.

---


package src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/home" element={<HomeScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

package src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

package src/components/PrimaryButton.jsx
import React from 'react';
import PropTypes from 'prop-types';

function PrimaryButton({ onClick, children }) {
  return (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  );
}

PrimaryButton.propTypes = {
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
};

PrimaryButton.defaultProps = {
  onClick: undefined,
};

export default PrimaryButton;

package src/screens/LoginScreen.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';

function LoginScreen() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/home');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1>Login</h1>
      <PrimaryButton onClick={handleLogin}>Enter</PrimaryButton>
    </div>
  );
}

export default LoginScreen;

package src/screens/HomeScreen.jsx
import React from 'react';

function HomeScreen() {
  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1>Welcome Home</h1>
    </div>
  );
}

export default HomeScreen;