import React, { useState } from 'react';

interface DataRow {
  [key: string]: string;
}

export const DataTable: React.FC<{ data: DataRow[] }> = ({ data }) => {
  const [selectedRowId, setSelectedRowId] = useState<number | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  const handleFilterChange = (col: string, value: string) => {
    setFilters(prev => ({ ...prev, [col]: value }));
  };

  const filteredData = data.filter(row =>
    columns.every(col => {
      const filter = filters[col];
      if (!filter) return true;
      return (row[col] || '').toLowerCase().includes(filter.toLowerCase());
    })
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-600 table-fixed">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            {columns.map(col => (
              <th
                key={col}
                className="px-3 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider border border-gray-300 dark:border-gray-600 w-[12.5%] align-top"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-gray-900 dark:text-gray-100 truncate" title={col}>{col}</span>
                  <input
                    type="text"
                    value={filters[col] || ''}
                    onChange={e => handleFilterChange(col, e.target.value)}
                    placeholder="Filtrar..."
                    className="p-1 border border-gray-400 dark:border-gray-600 rounded text-black font-normal text-xs w-full"
                  />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900">
          {filteredData.map((row, index) => (
            <tr
              key={index}
              onClick={() => setSelectedRowId(index === selectedRowId ? null : index)}
              className={`${selectedRowId === index ? 'bg-yellow-100 dark:bg-yellow-900' : 'hover:bg-gray-50 dark:hover:bg-gray-800'} cursor-pointer transition-colors`}
            >
              {columns.map(col => (
                <td
                  key={col}
                  className="px-3 py-2 text-sm text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 whitespace-pre-wrap break-words"
                >
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-2">
        {filteredData.length} registro(s) encontrado(s)
      </p>
    </div>
  );
};
