import React from 'react'
import SearchBar from './Components/SearchBar'
import Tabs from './Components/Tabs'
import ResultGrid from './Components/ResultGrid'

function App() {
  return (
    <>
    <div className='w-full h-screen bg-gray-950'>
      <SearchBar />
      <Tabs/>
      <ResultGrid />
    </div>
    </>
  )
}

export default App