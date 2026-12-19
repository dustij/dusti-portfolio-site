import { type Metadata } from 'next'
import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { PageIntro } from '@/components/PageIntro'
import { PageLinks } from '@/components/PageLinks'
import { StatList, StatListItem } from '@/components/StatList'
import imageDusti from '@/images/dusti/Dusti Johnson.jpg'
import { loadArticles } from '@/lib/mdx'
import { RootLayout } from '@/components/RootLayout'

function Capabilities() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-24 sm:mt-32 lg:mt-40 lg:py-32">
      <Container>
        <FadeIn>
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              I like work where systems, data, and people have to line up.
            </h2>
            <p className="mt-6 text-base text-neutral-300">
              Integration work rewards the same habits I value in application
              development: understand the workflow, make the data path explicit,
              test before production, and document the logic so the next person
              can trust it.
            </p>
          </div>
        </FadeIn>
        <GridList className="mt-16">
          <GridListItem title="Custom applications" invert>
            Owning internal tools end to end, from requirements and architecture
            through testing, deployment, and support, including custom apps
            embedded in the GoHighLevel marketplace.
          </GridListItem>
          <GridListItem title="Serverless and integrations" invert>
            Node.js and TypeScript services on AWS Lambda and API Gateway, with
            REST APIs, webhooks, OAuth, and monitoring that surfaces failures
            before users notice them.
          </GridListItem>
          <GridListItem title="CRM and marketing platforms" invert>
            Custom connectors for multiple CRM platforms, including Salesforce,
            plus direct-mail and marketing vendor APIs, Make automations, and
            field mappings tested in sandboxes first.
          </GridListItem>
          <GridListItem title="Clear communication" invert>
            Translating technical work into requirements, acceptance criteria,
            documentation, and explanations that non-technical stakeholders can
            act on.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Dusti Johnson, a MarTech Solutions Engineer and Computer Information Science student building custom applications, serverless services, and CRM integrations.',
}

export default async function About() {
  let blogArticles = (await loadArticles()).slice(0, 2)

  return (
    <RootLayout>
      <PageIntro
        eyebrow="About"
        title="I build integrations and applications with the workflow in mind."
      >
        <p>
          I’m Dusti Johnson, a MarTech Solutions Engineer and Computer
          Information Science student at Washburn University. I design, build,
          and support custom software for internal teams and advisor-facing
          platforms.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            I was promoted from CRM Integration Developer into this role, and my
            work has grown from configuring automations to owning solutions end
            to end. Stakeholders bring me a problem; I scope the requirements,
            choose the architecture, and build, test, deploy, and support the
            result. That includes Node.js and TypeScript services on AWS Lambda
            and API Gateway, custom apps embedded in the GoHighLevel
            marketplace, and integrations with multiple CRM platforms and
            marketing vendor APIs.
          </p>
          <p>
            I’m currently leading the build of a scalable CRM onboarding
            platform with custom connectors, designed to cut the manual work of
            connecting new CRMs.
          </p>
          <p>
            I use AI-assisted development deliberately. I work in Claude Code
            with skills and MCP servers to write specs, model domains with
            domain-driven design, drive features test-first, and create
            tickets, with CI running on GitHub Actions. I review all generated
            code so that what ships stays lean, secure, and maintainable.
          </p>
          <p>
            Outside of work, I build Flutter and Java projects for school and
            volunteer work. My background includes full-stack volunteer
            development at Center for Supportive Communities,
            faculty-mentored research at Washburn, and hands-on process
            troubleshooting in manufacturing.
          </p>
        </div>
      </PageIntro>

      <Container className="mt-16">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl bg-neutral-100">
            <Image
              src={imageDusti}
              alt="Dusti Johnson"
              className="aspect-16/9 w-full object-cover"
              sizes="(min-width: 1216px) 76rem, 100vw"
            />
          </div>
        </FadeIn>
      </Container>

      <Container className="mt-16">
        <StatList>
          <StatListItem value="01" label="Custom applications and integrations" />
          <StatListItem value="02" label="TypeScript and AWS serverless" />
          <StatListItem value="03" label="Research, documentation, and support" />
        </StatList>
      </Container>

      <Capabilities />

      <PageLinks
        className="mt-24 sm:mt-32 lg:mt-40"
        title="Recent writing"
        intro="Practical notes on workflow logic, maintainability, documentation, and the engineering habits that keep systems understandable."
        pages={blogArticles}
      />

      <ContactSection />
    </RootLayout>
  )
}
