"use client"
import React from 'react'

export default function NewsForm() {
    function handleSubmit(event){
        event.preventDefault()
        
    }
  return (
    <form onSubmit={handleSubmit} className='newsletter__form'>
            <input type="text" name='name' placeholder='Navn' className='form__input'/>
            <input type="email" name="email" placeholder='Email' className='form__input'/>
            <input type="submit" value="Tilmeld" className='form__submit dark'/>
        </form>
  )
}
