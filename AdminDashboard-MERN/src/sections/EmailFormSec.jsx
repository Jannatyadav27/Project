import React from 'react'
import EmailForm from '../components/EmailForm'

const EmailFormSec = () => {
  return (
    <section className='relative overflow-x-hidden h-[calc(100vh-128px)]'>
      <EmailForm />
      <img 
        src="/HyperspacePlant.png" 
        alt="email-form-bg"
        className='absolute bottom-0 -right-5 [300px] object-cover z-1' 
      />
    </section>
  )
}

export default EmailFormSec