import React, { useEffect, useState } from 'react'
import {Header} from './pages_components/Header.tsx'
import './css_components/header.css'
import { Presentation } from './pages_components/Presentation.tsx'
import { InterestingSection } from './pages_components/InterestingSection.tsx'
import '../css/home.css'
import { PerfumesSection } from './pages_components/PerfumesSection.tsx'



export const Home = () =>{
    const [count, setCount] = useState<number>(0)
    const categorias: string[] = ["Perfumes", "Gaming", "Fitness", "Tecnologia", "Ropa"]
    const Presentations: React.ReactNode[] = categorias.map((categoria)=>{
       return <Presentation category={categoria}/>
    })
    const nextPage = ():void =>{
        setCount((prev:number):number=>{
            const next  = prev + 1
            if(next === Presentations.length){
                return 0
            }
            return next
        })
    }
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            nextPage()
        }, 4000)

        return ()=> clearInterval(intervalId)
    }, [])
    return(
        <>
        <Header />
        <main className="main-container">
        <section className='section-container'>  
       { Presentations[count]}
       </section>
       <InterestingSection />
       <PerfumesSection />
       </main>
        </>

    )
}