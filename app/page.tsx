
import Aboutus from '@/components/Home/AboutUs'
import Beliefs from '@/components/Home/Beliefs'
import { Contact } from '@/components/Home/Contact'
import Dedicated from '@/components/Home/Dedicated'
import Digital from '@/components/Home/Digital'
import FAQ from '@/components/Home/FAQ'
import Hero from '@/components/Home/Hero'
import Team from '@/components/Home/Team'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "JK's Right Source",
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Aboutus />
      <Dedicated />
      <Digital />
      <Beliefs />
      <Team />
      <FAQ />
      <Contact />
    </main>
  )
}
