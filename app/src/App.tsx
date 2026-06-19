import { useState, useEffect } from 'react'
import { DataTable } from './components/DataTable'
import { HomePage } from './components/HomePage'
import data6 from './6ano.json'
import data7 from './7ano.json'
import data8 from './8ano.json'
import data9 from './9ano.json'

const dataMap = {
  '6º Ano': data6,
  '7º Ano': data7,
  '8º Ano': data8,
  '9º Ano': data9,
}

type View = 'home' | 'table'

function App() {
  const [view, setView] = useState<View>('home')
  const [selectedYear, setSelectedYear] = useState<keyof typeof dataMap>('6º Ano')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleSelectYear = (year: string) => {
    if (year in dataMap) {
      setSelectedYear(year as keyof typeof dataMap)
      setView('table')
    }
  }

  if (view === 'home') {
    return <HomePage onSelectYear={handleSelectYear} />
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setView('home')}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
          >
            ← Voltar
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            {selectedYear}
          </h1>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
        >
          {darkMode ? '☀️ Claro' : '🌙 Escuro'}
        </button>
      </header>
      <main className="p-6">
        <DataTable data={dataMap[selectedYear]} />
      </main>
    </div>
  )
}

export default App
