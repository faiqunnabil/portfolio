import { createFileRoute } from '@tanstack/react-router'

import { DataTable } from '~/components/data-table'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { Flow, Race, Section, Study } from '~/components/study'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

const summary =
  'After a request is approved, it takes 37.88 seconds on average until the new machine accepts an SSH login. I measured that over 50 production test runs.'

export const Route = createFileRoute('/work/bcc-provisioning-portal')({
  head: () =>
    pageHead({
      title: 'BCC provisioning portal | Muhammad Hafizh Faiqunnabil',
      description:
        'A web portal that sets up virtual machines and containers on Proxmox after a request is approved, in 37.88 seconds on average over 50 production test runs.',
      path: '/work/bcc-provisioning-portal',
    }),
  component: BccPortal,
})

function BccPortal() {
  return (
    <Study project="bcc" next="icn" summary={summary}>
      <Section title="Before the portal">
        <p>
          BCC lends virtual machines and containers to its members. Doing that by hand meant cloning
          the machine, setting its resources and network, giving it an IP address, adding SSH keys,
          exposing SSH, and taking it all back later. We estimate 10 minutes of work for each
          request.
        </p>
      </Section>

      <Section title="What happens now">
        <Flow
          steps={[
            { title: 'Approve', detail: 'A staff member says yes' },
            {
              title: 'Clone',
              detail: 'Resources and network are set through the Proxmox REST API',
            },
            { title: 'Connect', detail: 'The machine gets an IP address and SSH keys' },
            { title: 'Expose', detail: 'Nginx Proxy Manager opens the route in' },
            { title: 'Check', detail: 'It is ready when SSH answers' },
            { title: 'Clean up', detail: 'It is removed when the loan expires' },
          ]}
        />
        <p>
          A person still approves every request, because someone has to decide who gets the
          capacity. The portal does everything after that. It is written in TypeScript with
          PostgreSQL.
        </p>
        <ScreenshotSlot {...screenshots.bccRequest} />
        <ScreenshotSlot {...screenshots.bccGuest} />
      </Section>

      <Section title="By hand and with the portal">
        <Race
          max={660}
          lanes={[
            { label: 'A container, with the portal', value: 156, display: '2 min 36 s' },
            {
              label: 'A container, by hand (estimated)',
              value: 630,
              display: '10 min 30 s',
              baseline: true,
            },
            { label: 'A VM, with the portal', value: 170, display: '2 min 50 s' },
            { label: 'A VM, by hand (estimated)', value: 660, display: '11 min', baseline: true },
          ]}
        />
        <p>
          That is 75.2% less time for containers and 74.2% less for VMs, counting the whole loan
          from start to finish.
        </p>
      </Section>

      <Section title="From approval to SSH">
        <DataTable
          label="Time from approval to SSH in production test runs"
          columns={['Machine', 'Runs', 'Fastest', 'Median', 'Average', 'Slowest']}
          rows={[
            ['Containers', '37', '16.31 s', '26.50 s', '34.44 s', '162.94 s'],
            ['VMs', '13', '42.07 s', '48.42 s', '47.67 s', '51.38 s'],
          ]}
        />
        <p>Containers are usually faster, but their times vary more.</p>
      </Section>

      <Section title="Why it works this way">
        <h3>Jobs run in a queue</h3>
        <p>
          The slowest run took almost 3 minutes, which is too long to keep a web request open. The
          queue works in the background and sends its alerts to Discord.
        </p>
        <h3>Every loan has an end date</h3>
        <p>
          A machine nobody returns keeps its address and storage. The portal removes it when the
          loan expires, so nobody has to remember.
        </p>
      </Section>

      <Section title="About these numbers">
        <ul>
          <li>The portal times come from production logs, 30 November to 2 December 2026.</li>
          <li>The manual times and steps are estimates.</li>
          <li>
            Every run used a temporary test machine, so this isn&apos;t everyday use by members yet.
          </li>
          <li>
            2 container runs that needed a retry are included. 1 that never became ready is not.
          </li>
          <li>The comparison covers lending only and leaves out the service pool.</li>
        </ul>
      </Section>

      <Section title="What I want to do next">
        <p>
          Measure again with real requests from members, time the manual steps properly, and find
          out why one container took 162.94 seconds.
        </p>
      </Section>
    </Study>
  )
}
