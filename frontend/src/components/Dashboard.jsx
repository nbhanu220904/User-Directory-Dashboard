import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { users as initialUsers } from '../data/users';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const navigate = useNavigate();

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...initialUsers];

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(lowerQuery) ||
          user.email.toLowerCase().includes(lowerQuery)
      );
    }

    if (sortConfig.key) {
      result.sort((a, b) => {
        let valA, valB;
        if (sortConfig.key === 'company') {
          valA = a.company.name.toLowerCase();
          valB = b.company.name.toLowerCase();
        } else {
          valA = a[sortConfig.key].toLowerCase();
          valB = b[sortConfig.key].toLowerCase();
        }

        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [searchQuery, sortConfig]);

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            className="w-full py-3.5 pl-11 pr-4 rounded-xl border border-slate-700 bg-slate-800 text-slate-50 text-base transition-all shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-md">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-700">
              <th onClick={() => handleSort('name')} className="p-4 px-6 font-semibold text-sm text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-50 hover:bg-white/5 transition-colors select-none">
                Name <span className="inline-block ml-2 text-indigo-400 text-base">{getSortIcon('name')}</span>
              </th>
              <th className="p-4 px-6 font-semibold text-sm text-slate-400 uppercase tracking-wider select-none">
                Email
              </th>
              <th className="p-4 px-6 font-semibold text-sm text-slate-400 uppercase tracking-wider select-none">
                Phone
              </th>
              <th onClick={() => handleSort('company')} className="p-4 px-6 font-semibold text-sm text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-50 hover:bg-white/5 transition-colors select-none">
                Company <span className="inline-block ml-2 text-indigo-400 text-base">{getSortIcon('company')}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedUsers.length > 0 ? (
              filteredAndSortedUsers.map((user) => (
                <tr 
                  key={user.id} 
                  onClick={() => navigate(`/user/${user.id}`)}
                  className="cursor-pointer hover:bg-white/5 transition-colors border-b border-slate-700 last:border-0"
                >
                  <td className="p-4 px-6 text-slate-50 font-medium flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-400 flex items-center justify-center font-semibold text-white shadow-sm shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    {user.name}
                  </td>
                  <td className="p-4 px-6 text-slate-400">{user.email}</td>
                  <td className="p-4 px-6 text-slate-50">{user.phone}</td>
                  <td className="p-4 px-6 text-slate-50">{user.company.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-16 text-slate-400 italic">
                  No users found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
