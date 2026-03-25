import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import UserDetail from './components/UserDetail';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-50 font-sans antialiased">
      <header className="sticky top-0 z-10 bg-slate-800/85 backdrop-blur-md px-8 py-6 border-b border-slate-700 shadow-sm">
        <h1 className="text-2xl font-bold bg-gradient-to-br from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent m-0">
          User Directory
        </h1>
      </header>
      <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;