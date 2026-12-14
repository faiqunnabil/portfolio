import { createFileRoute } from '@tanstack/react-router'

import { About } from '~/components/home/about'
import { Contact, Skills, Teaching } from '~/components/home/closing'
import { Experience } from '~/components/home/experience'
import { Hero } from '~/components/home/hero'
import { Work } from '~/components/home/work'
import { pageHead } from '~/lib/head'

export const Route = createFileRoute('/')({
  head: () =>
    pageHead({
      title: 'Muhammad Hafizh Faiqunnabil | Infrastructure and backend',
      description:
        "Informatics Engineering student at Universitas Brawijaya. I run a research lab's monitoring and servers, and write backend services in Go and TypeScript.",
      path: '/',
    }),
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Experience />
      <Teaching />
      <Skills />
      <Contact />
    </>
  )
}
