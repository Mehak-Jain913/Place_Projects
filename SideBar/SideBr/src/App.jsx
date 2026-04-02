import React, { useState } from 'react'
import explorer from './data/folderData'
import Folder from './components/Folder';

export default function App() {
  const[explorerData, setExplorerData] = useState(explorer);

  return (
    <div >
      <Folder explorerData={explorerData} />
    </div>
  )
}
