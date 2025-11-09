import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navigation from './components/Navigation';

export default function Layout() {
  const location = useLocation();
  const isSimulatorPage = location.pathname === '/simulator';

  return (
    <>
      {!isSimulatorPage && <Navigation />}
      <div className={isSimulatorPage ? '' : 'pt-16'}>
        <Outlet />
      </div>
      <Toaster position="top-center" />
    </>
  );
}
