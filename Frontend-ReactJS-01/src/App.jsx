import { Outlet, useLocation } from 'react-router-dom';
import HeaderComponent from './components/layouts/header';
import FooterComponent from './components/layouts/footer';

import AIChatBubble from './components/chat/AIChatBubble';

function App() {
  const location = useLocation();
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthRoute && <HeaderComponent />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isAuthRoute && <FooterComponent />}
      <AIChatBubble />
    </div>
  )
}
export default App;
