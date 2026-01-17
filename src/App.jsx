import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, RefreshCw, Check } from 'lucide-react'
import './App.css'

function App() {
  const [color, setColor] = useState('#646cff')
  const [history, setHistory] = useState(['#646cff'])
  const [copied, setCopied] = useState(false)

  const generateRandomColor = useCallback(() => {
    const hex = '0123456789ABCDEF'
    let newColor = '#'
    for (let i = 0; i < 6; i++) {
      newColor += hex[Math.floor(Math.random() * 16)]
    }
    return newColor
  }, [])

  const changeColor = (targetColor = null) => {
    const newColor = targetColor || generateRandomColor()
    setColor(newColor)
    setHistory(prev => [newColor, ...prev.filter(c => c !== newColor)].slice(0, 5))
    document.body.style.backgroundColor = newColor
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    const initialColor = generateRandomColor()
    setColor(initialColor)
    setHistory([initialColor])
    document.body.style.backgroundColor = initialColor
  }, [generateRandomColor])

  return (
    <div className="container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h1>Trocador de Cores</h1>

        <div className="color-section">
          <span className="color-label">Cor de Fundo Atual</span>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="color-value-wrapper"
            onClick={copyToClipboard}
          >
            <span className="color-code">{color}</span>
            {copied ? <Check size={20} color="#4CAF50" /> : <Copy size={20} />}
          </motion.div>
          <span className="copy-hint">Clique para copiar o código hex</span>
        </div>

        <button className="main-button" onClick={() => changeColor()}>
          <RefreshCw size={20} />
          Mudar Cor
        </button>

        {history.length > 1 && (
          <div className="history-section">
            <p className="history-title">Usados recentemente</p>
            <div className="history-list">
              {history.map((prevColor, index) => (
                <motion.div
                  key={`${prevColor}-${index}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="history-item"
                  style={{ backgroundColor: prevColor }}
                  onClick={() => changeColor(prevColor)}
                  title={prevColor}
                />
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="toast"
          >
            Copiado para a área de transferência!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
