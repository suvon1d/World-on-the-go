import { Suspense } from 'react'
import './App.css'
import Counries from './assets/components/Countries/Counries'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>
      <Suspense fallback={ <p>Loding....</p>}>
        <Counries countriesPromise={countriesPromise}></Counries>
      </Suspense>
    </>
  )
}

export default App
