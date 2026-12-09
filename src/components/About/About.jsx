import { cacheLife } from 'next/cache'
import React from 'react'
import "./style.css"
export default async function About() {
    "use cache"
    let data = []
    cacheLife("hours")
    try {
        const res = await fetch('http://localhost:4000/api/v1/abouts')

        if (!res.ok) {
            throw new Error(`error ${res.status}`)
        }
        data = await res.json()
    } catch (error) {
        console.error('Error fetching abouts:', error)
        return (
            <p>Error</p>
        )
    }


    return (
        <section className='about_wrapper'>
            {data.map((about) => {
                return <article className='about'
                    key={about.id}>
                    <h2 className='about_title'>{about.title}</h2>
                    <p className='about_text'>{about.content}</p>
                </article> 
            })}
        </section>
    )
}
