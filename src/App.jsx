import { useState } from 'react'
import './App.css'
import fundo from './assets/fundo.png'
import { Share, Heart, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
  <main>
    <header>
      <button><ArrowLeft /></button>
      <button className='botao2' ><Heart /></button>
      <button className='botao2' ><Share /></button>
    </header>
    <button className='bo'><ChevronLeft /></button>
    <button className='tao'><ChevronRight /></button>
    <footer>
      <button className='bmaior'></button>
    </footer>
    
  </main>
    </>
  )
}


