import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Quotegenerator from '@/components/sections/home/Quotegenerator'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="quote-generator">
        <Quotegenerator />
      </section>
    </>
  )
}