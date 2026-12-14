import type { ReactNode } from 'react'

import { ArrowIcon } from '~/components/icons'
import { Button } from '~/components/ui/button'
import { World } from '~/components/world'
import type { ProjectId } from '~/content/projects'
import { projects } from '~/content/projects'
import { site } from '~/site.config'

import { GuestScene, LabScene, MeshScene, ReminderScene } from './scenes'

interface ProjectPanelProps {
  project: ProjectId
  id?: string
  summary: string
  figures: { value: string; label: string }[]
  children: ReactNode
}

function ProjectPanel({ project, id, summary, figures, children }: ProjectPanelProps) {
  const { title, href, tone } = projects[project]

  return (
    <World id={id} tone={tone} stacked className="project">
      <div>
        <h2 data-single={title.includes(' ') ? undefined : ''}>{title}</h2>
        <p className="lead">{summary}</p>
        <div className="figures">
          {figures.map(({ value, label }) => (
            <div key={value}>
              <p className="display">{value}</p>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <Button asChild variant="link">
          <a href={href}>
            See how it works
            <span className="sr-only">: {title}</span>
            <ArrowIcon />
          </a>
        </Button>
      </div>
      <div className="scene">{children}</div>
    </World>
  )
}

export function Work() {
  return (
    <>
      <ProjectPanel
        project="icn"
        id="work"
        summary="I run the monitoring for a research lab's servers and network. Grafana shows how everything is doing, and when something goes wrong we get an alert in Discord. We can start on a problem early, even when nobody has a dashboard open."
        figures={[
          { value: '60', label: 'monitoring targets across 22 servers and network devices' },
          { value: '26', label: 'alert rules: 13 for the network, 13 for Proxmox' },
        ]}
      >
        <div className="toastbox">
          <p id="toast" className="toast" hidden />
        </div>
        <LabScene />
        <div className="controls">
          <Button id="break">Break something</Button>
          <p>
            15 Proxmox nodes, 2 backup servers, and 5 network devices. These alerts are made up, but
            the real rules watch for the same things.
          </p>
        </div>
      </ProjectPanel>

      <ProjectPanel
        project="clepsydra"
        summary="A Go library that keeps a server from taking on more than it can handle. For every request it checks whether the client has hit its limit and whether the server has room for one more."
        figures={[
          {
            value: '66 ms',
            label: 'p99 latency in a simulated 2x overload. Without Clepsydra it was 61 seconds.',
          },
          { value: '213 ns', label: 'to decide on one request, with 0 allocations, on my laptop' },
        ]}
      >
        <canvas id="water" width={1200} height={1000} aria-hidden="true" />
        <div className="controls">
          <Button id="load" aria-pressed="false">
            Double the load
          </Button>
          <p>
            Each drop is a request. The pink ones get turned away so the tank doesn&apos;t overflow.
            This is an illustration.
          </p>
        </div>
      </ProjectPanel>

      <ProjectPanel
        project="bcc"
        id="portal"
        summary="BCC lends virtual machines and containers to its members. Someone approves the request, and the portal I built does the rest: it creates the machine, sets up SSH, and removes everything when the loan expires."
        figures={[
          {
            value: '80%',
            label: 'less work for our staff, from an estimated 10 minutes per request to about 2',
          },
        ]}
      >
        <p id="clock" className="display">
          37.88 s
        </p>
        <GuestScene />
        <div className="controls">
          <Button id="borrow">Borrow a machine</Button>
          <p>
            The average time from approval to SSH ready, over 50 production test runs. It plays
            faster here.
          </p>
        </div>
      </ProjectPanel>

      <World tone="rose" stacked label="More work">
        <div className="strips">
          <article className="strip w-rose" data-tone="rose">
            <div>
              <h3>Heed</h3>
              <p>
                Sends Moodle deadlines to Discord as reminders. It records each one before sending,
                so an outage doesn&apos;t lose a reminder or send it twice.
              </p>
            </div>
            <ReminderScene />
            <CodeLink name="Heed" repository="heed" />
          </article>
          <article className="strip w-grape" data-tone="grape">
            <div>
              <h3>Hology event platform</h3>
              <p>
                The site for a FILKOM event. I led the backend team and set up its deployments and
                monitoring.
              </p>
            </div>
            <canvas id="crowd" width={900} height={900} aria-hidden="true" />
            <div>
              <p className="display">410</p>
              <p>people registered, one dot each</p>
            </div>
          </article>
          <article className="strip w-sky" data-tone="sky">
            <div>
              <h3>Enterprise backbone</h3>
              <p>
                A company network simulated in GNS3, with BGP and OSPF routing, IPv4 and IPv6, and
                more than one way out to the internet.
              </p>
            </div>
            <MeshScene />
            <CodeLink
              name="Enterprise backbone"
              repository="enterprise-backbone-network-simulation"
            />
          </article>
        </div>
      </World>
    </>
  )
}

function CodeLink({ name, repository }: { name: string; repository: string }) {
  return (
    <div>
      <Button asChild variant="link">
        <a href={`${site.github}/${repository}`}>
          Code on GitHub
          <span className="sr-only">: {name}</span>
        </a>
      </Button>
    </div>
  )
}
