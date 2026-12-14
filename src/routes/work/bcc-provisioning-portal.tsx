import { createFileRoute } from '@tanstack/react-router'

import { CaseStudy, Decisions, Flow } from '~/components/case-study'
import { BarChart, RangeChart } from '~/components/charts'
import { DataTable } from '~/components/data-table'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

const summary =
  'A web portal that automates the life of a VM or container on Proxmox, from request approval to cleanup on expiry.'

export const Route = createFileRoute('/work/bcc-provisioning-portal')({
  head: () =>
    pageHead({
      title: 'BCC provisioning portal | Muhammad Hafizh Faiqunnabil',
      description: `${summary} 37.88 s on average from approval to SSH ready across 50 production test runs.`,
      path: '/work/bcc-provisioning-portal',
    }),
  component: BccPortal,
})

function BccPortal() {
  return (
    <CaseStudy
      title="BCC provisioning portal"
      summary={summary}
      facts={[
        {
          label: 'Role',
          value: 'Head of Cloud Infrastructure Division since January 2026, team of 5',
        },
        { label: 'Place', value: 'Basic Computing Community, FILKOM, Universitas Brawijaya' },
        {
          label: 'Stack',
          value: 'TypeScript, PostgreSQL, Proxmox REST API, Nginx Proxy Manager, Discord',
        },
      ]}
      sections={[
        { id: 'context', title: 'Context', body: <Context /> },
        { id: 'built', title: 'What I built', body: <Built /> },
        {
          id: 'decisions',
          title: 'Key decisions',
          body: (
            <Decisions
              items={[
                {
                  title: 'A person approves, the portal does the rest',
                  body: 'Approval stays manual because it decides who gets capacity. The portal runs every step after it.',
                },
                {
                  title: 'A guest is ready when SSH answers',
                  body: 'A cloned guest still needs an address, keys, and a route in. The last provisioning step checks SSH, and every portal duration on this page is measured to that point.',
                },
                {
                  title: 'Provisioning runs in a job queue',
                  body: 'A run takes from 16 seconds to almost 3 minutes, which is too long to hold a web request open. The queue does the work in the background, with alerts in Discord.',
                },
                {
                  title: 'Every guest expires',
                  body: 'A lent guest that nobody returns keeps its address and its storage. Cleanup follows an expiry date, so it does not depend on someone remembering.',
                },
              ]}
            />
          ),
        },
        { id: 'results', title: 'Results', body: <Results /> },
        { id: 'method', title: 'How it was measured', body: <Method /> },
        { id: 'limits', title: 'Limits and next steps', body: <Limits /> },
      ]}
      next={{ href: '/work/icn-observability', title: 'ICN lab observability' }}
    />
  )
}

function Context() {
  return (
    <p>
      BCC lends VMs and containers from the Proxmox infrastructure that my division runs. By hand,
      one request took an estimated 10 minutes of active staff work: clone the guest, set its
      resources and network, assign an address, install SSH keys, expose SSH, and take the guest
      back later.
    </p>
  )
}

function Built() {
  return (
    <>
      <p>
        The portal is written in TypeScript with PostgreSQL. It drives Proxmox through its REST API
        and handles the full VM and LXC lifecycle.
      </p>
      <Flow
        label="Guest lifecycle"
        steps={[
          { title: 'Approve', detail: 'A staff member approves the request' },
          {
            title: 'Clone and configure',
            detail: 'Guest, resources, and network through the Proxmox REST API',
          },
          {
            title: 'Address and access',
            detail: 'IP allocation, SSH keys, and notes on the Proxmox guest',
          },
          { title: 'Expose', detail: 'Stream setup in Nginx Proxy Manager' },
          { title: 'Check', detail: 'The guest is ready when SSH answers' },
          { title: 'Clean up', detail: 'The guest is removed when it expires' },
        ]}
      />
      <ScreenshotSlot {...screenshots.bccRequest} />
      <ScreenshotSlot {...screenshots.bccGuest} />
    </>
  )
}

function Results() {
  return (
    <>
      <p>
        Across 50 successful production test runs, a guest was ready for SSH 37.88 seconds after
        approval on average.
      </p>
      <RangeChart
        title="Approval to SSH ready, production test runs"
        rows={[
          { label: 'Containers', fastest: 16.31, median: 26.5, average: 34.44, slowest: 162.94 },
          { label: 'VMs', fastest: 42.07, median: 48.42, average: 47.67, slowest: 51.38 },
        ]}
      />
      <DataTable
        label="Provisioning time in production test runs"
        columns={['Guest', 'Runs', 'Fastest', 'Median', 'Average', 'Slowest']}
        rows={[
          ['Containers', '37', '16.31 s', '26.50 s', '34.44 s', '162.94 s'],
          ['VMs', '13', '42.07 s', '48.42 s', '47.67 s', '51.38 s'],
        ]}
      />
      <p>
        Containers are faster but less even. Their average sits 8 seconds above their median, and
        the slowest run took 162.94 seconds.
      </p>
      <h3>Against the manual workflow</h3>
      <BarChart
        title="Lending one guest, end to end"
        max={660}
        bars={[
          { label: 'Container, portal', value: 156, display: '2 min 36 s' },
          {
            label: 'Container, by hand (estimated)',
            value: 630,
            display: '10 min 30 s',
            baseline: true,
          },
          { label: 'VM, portal', value: 170, display: '2 min 50 s' },
          { label: 'VM, by hand (estimated)', value: 660, display: '11 min', baseline: true },
        ]}
      />
      <p>
        Against the estimated manual times, that is 75.2% less for containers and 74.2% less for
        VMs. Active staff work falls by about 80%, from an estimated 10 minutes to about 2.
      </p>
    </>
  )
}

function Method() {
  return (
    <ul>
      <li>
        Portal durations come from production logs, 30 November to 2 December 2026, timed from
        approval to SSH ready.
      </li>
      <li>Manual durations and manual steps are estimates.</li>
      <li>
        All samples used temporary test guests, so they do not yet represent routine member usage.
      </li>
      <li>
        The sample includes 2 container runs that needed a retry. It excludes 1 failed container run
        that never became ready.
      </li>
      <li>
        The manual comparison covers the lending workflow only and leaves out the{' '}
        <code className="font-mono">service</code> pool.
      </li>
    </ul>
  )
}

function Limits() {
  return (
    <>
      <p>
        The sample is 50 test runs over 3 days. It shows how fast the portal provisions a guest. It
        does not show how the portal behaves under daily use by members.
      </p>
      <p>
        Next, I would repeat the measurement on real member requests, time a few manual runs to
        replace the estimates, and find out why the slowest container run took 162.94 seconds.
      </p>
    </>
  )
}
