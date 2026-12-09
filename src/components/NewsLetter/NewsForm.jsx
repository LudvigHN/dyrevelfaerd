"use client"
import React from 'react'

export default function NewsForm() {
    function handleSubmit(event){
        event.preventDefault()
        
    }
  return (
    <form onSubmit={handleSubmit}>
            <input type="text" name='name' placeholder='Navn' />
            <input type="email" name="email" placeholder='Email'/>
            <input type="submit" value="Tilmeld" />
        </form>
  )
}
