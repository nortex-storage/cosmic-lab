import React from 'react';

const DataTable = () => {
  const data = [
    { id: 1, name: 'Project Alpha', status: 'In Progress', progress: 75 },
    { id: 2, name: 'Project Beta', status: 'Completed', progress: 100 },
    { id: 3, name: 'Project Gamma', status: 'Pending', progress: 0 },
    { id: 4, name: 'Project Delta', status: 'In Progress', progress: 45 },
  ];

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-slate-100">Project Overview</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="pb-4 font-semibold">ID</th>
              <th className="pb-4 font-semibold">Project Name</th>
              <th className="pb-4 font-semibold">Status</th>
              <th className="pb-4 font-semibold">Progress</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {data.map((item) => (
              <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="py-4 font-mono text-blue-400">#{item.id}</td>
                <td className="py-4 font-medium">{item.name}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    item.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                    item.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-slate-700 text-slate-400'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-4">
                  <div className="w-full bg-slate-700 h-2 rounded-full max-w-[100px]">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full" 
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
