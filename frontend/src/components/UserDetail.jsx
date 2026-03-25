import { useParams, useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import { users } from '../data/users';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = useMemo(() => {
    return users.find((u) => u.id === parseInt(id));
  }, [id]);

  if (!user) {
    return (
      <div className="text-center p-16">
        <h2 className="text-slate-400 mb-6 text-xl">User not found</h2>
        <button 
          className="inline-flex items-center gap-2 text-slate-400 font-medium transition-colors py-2 px-4 rounded-md bg-slate-800 border border-slate-700 hover:text-slate-50 hover:bg-slate-700" 
          onClick={() => navigate('/')}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-left-4 duration-300">
      <button 
        className="inline-flex items-center gap-2 text-slate-400 font-medium transition-colors py-2 px-4 rounded-md bg-slate-800 border border-slate-700 w-fit hover:text-slate-50 hover:border-slate-500" 
        onClick={() => navigate('/')}
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Directory
      </button>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg">
        <div className="p-10 flex items-center gap-8 bg-gradient-to-r from-indigo-500/10 to-fuchsia-400/5 border-b border-slate-700">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-400 flex items-center justify-center text-5xl font-bold text-white shadow-md border-4 border-slate-800 shrink-0">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-50 mb-1">{user.name}</h2>
            <p className="text-lg font-medium text-indigo-400">@{user.username}</p>
          </div>
        </div>

        <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg text-slate-50 mb-5 pb-2 border-b border-slate-700 inline-block font-semibold">Contact Information</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-slate-400">
                <svg className="w-5 h-5 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <svg className="w-5 h-5 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <svg className="w-5 h-5 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <a href={`http://${user.website}`} className="text-indigo-400 hover:text-indigo-300 hover:underline transition-colors" target="_blank" rel="noopener noreferrer">{user.website}</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg text-slate-50 mb-5 pb-2 border-b border-slate-700 inline-block font-semibold">Company Detail</h3>
            <div className="flex flex-col gap-4 text-slate-400">
              <div className="flex items-start gap-2">
                <strong className="min-w-[100px] text-slate-300">Name:</strong>
                <span>{user.company.name}</span>
              </div>
              <div className="flex items-start gap-2">
                <strong className="min-w-[100px] text-slate-300">Catchphrase:</strong>
                <span className="italic">"{user.company.catchPhrase}"</span>
              </div>
              <div className="flex items-start gap-2">
                <strong className="min-w-[100px] text-slate-300">Business:</strong>
                <span>{user.company.bs}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg text-slate-50 mb-5 pb-2 border-b border-slate-700 inline-block font-semibold">Address</h3>
            <div className="bg-slate-900/50 p-5 rounded-md border border-slate-700 text-slate-300">
              <p className="mb-1">{user.address.suite} {user.address.street}</p>
              <p className="mb-1">{user.address.city}, {user.address.zipcode}</p>
              <div className="mt-3 pt-3 border-t border-slate-700 border-dashed text-slate-400 text-sm">
                Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
