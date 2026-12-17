import { Navigate, Route, Routes } from 'react-router';
import Layout from './pages/Layout';
import Directory from './pages/Directory';
import { TABS } from './tabs';
import { getLastTab } from './lib/storage';

function Home() {
  const last = TABS.find((t) => t.id === getLastTab()) ?? TABS[0];
  return <Navigate to={last.path} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        {TABS.map((t) => (
          // key forces a fresh Directory (and scroll/search state) per tab
          <Route key={t.id} path={t.path} element={<Directory key={t.id} tabId={t.id} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
