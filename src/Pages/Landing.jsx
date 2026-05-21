import React from 'react'
import Header from '../Components/Header/Header'
import Hero from '../Components/Hero/Hero'
import RegistrationForm from '../Components/RegistrationForm/RegistrationForm'

const Landing = () => {
  return (
    <>
      <Header />
      <Hero />
      <section id="registration"></section>
      <RegistrationForm />

    </>
  )
}

export default Landing