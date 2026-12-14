import { createFileRoute } from '@tanstack/react-router'

import { CaseStudy, Decisions, Flow } from '~/components/case-study'
import { DataTable } from '~/components/data-table'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

const summary =
  'Monitoring and alerting for a university research lab: 60 targets, 8 dashboards, and 26 alert rules over 22 devices.'

export const Route = createFileRoute('/work/icn-observability')({
  head: () =>
    pageHead({
      title: 'ICN lab observability | Muhammad Hafizh Faiqunnabil',
      description: `${summary} How it is built, and the failing disk it caught.`,
      path: '/work/icn-observability',
    }),
  component: IcnObservability,
})

function IcnObservability() {
  return (
    <CaseStudy
      title="ICN lab observability"
      summary={summary}
      facts={[
        {
          label: 'Role',
          value:
            'Head of Infrastructure Division since December 2026, division member from February 2026',
        },
        {
          label: 'Place',
          value: 'Information Centric Networking Laboratory, FILKOM, Universitas Brawijaya',
        },
        {
          label: 'Stack',
          value: 'Prometheus, Grafana, Loki, SNMP, Proxmox VE, Ceph, ZFS, MikroTik, Ruckus',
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
                  title: 'Alert on disk health as well as uptime',
                  body: 'A server with a failing disk can still answer every uptime check, so SMART data, bad sectors, and ZFS pool state have alert coverage of their own. The November incident below is the case they exist for.',
                },
                {
                  title: 'Monitor the network as closely as the servers',
                  body: 'Half of the 26 rules watch the network. A degraded uplink makes healthy servers unreachable, so optical signal, LACP, and campus routing are monitored directly.',
                },
                {
                  title: 'Collect device logs as well as metrics',
                  body: 'A metric shows that a port went down. The device log shows what the device reported at that moment. Loki keeps the logs of the network devices, so both are available for the same event.',
                },
              ]}
            />
          ),
        },
        { id: 'results', title: 'Results', body: <Results /> },
        { id: 'limits', title: 'Limits and next steps', body: <Limits /> },
      ]}
      next={{ href: '/work/clepsydra', title: 'Clepsydra' }}
    />
  )
}

function Context() {
  return (
    <>
      <p>
        The ICN lab runs a 15-node Proxmox VE cluster with Ceph and ZFS storage, and 2 backup
        servers. Its network has 9 VLANs routed with OSPF across MikroTik and Ruckus devices: 8 lab
        segments and 1 transit link to the campus network.
      </p>
      <p>
        A fault in this setup can start in a disk, a storage pool, an optical uplink, or the campus
        route. The monitoring has to cover each of those places.
      </p>
    </>
  )
}

function Built() {
  return (
    <>
      <p>
        Prometheus has 60 targets, 58 of them active, across 15 Proxmox nodes, 5 network devices,
        and 2 backup servers. Loki collects the logs of the network devices. Grafana holds 8
        dashboards, and alerts go to Discord.
      </p>
      <Flow
        label="Monitoring data flow"
        direction="row"
        steps={[
          { title: '22 devices', detail: '15 nodes, 5 network devices, 2 backup servers' },
          { title: 'Prometheus, Loki', detail: '60 metric targets, network device logs' },
          { title: 'Grafana', detail: '8 dashboards' },
          { title: 'Discord', detail: 'Alerts from 26 rules' },
        ]}
      />
      <h3>What the alert rules cover</h3>
      <DataTable
        label="Alert rule coverage"
        columns={['Domain', 'Rules', 'Signals']}
        rows={[
          [
            'Network',
            '13',
            'Device and port status, optical uplink signal, LACP, campus routing, internet, DNS, temperature, fans, PSU',
          ],
          [
            'Proxmox',
            '13',
            'Nodes and quorum, RAM, temperature, storage, Ceph, ZFS, SMART, bad sectors',
          ],
        ]}
      />
      <ScreenshotSlot {...screenshots.icnCluster} />
      <ScreenshotSlot {...screenshots.icnNetwork} />
    </>
  )
}

function Results() {
  return (
    <>
      <h3>9 November 2026: a failing disk on pvekomputer3</h3>
      <p>
        Alerting flagged the server <code className="font-mono">pvekomputer3</code> with a DEGRADED
        ZFS pool and 16 bad sectors. The server was still running normally and no data was damaged.
        Because the alert came before a full failure, the disk replacement could be planned.
      </p>
      <ScreenshotSlot {...screenshots.icnAlert} />
      <h3>Guest provisioning</h3>
      <p>
        I also built the lab’s self-service portal for creating and removing VMs. On the production
        cluster, guest setup takes 24 to 55 seconds with the portal. It took about 3 minutes before.
      </p>
    </>
  )
}

function Limits() {
  return (
    <>
      <ul>
        <li>
          The numbers on this page count coverage. They do not measure how long a fault goes
          unnoticed, or how often an alert is false.
        </li>
        <li>One incident shows that disk alerting works. It is not a detection rate.</li>
        <li>2 of the 60 targets are inactive.</li>
      </ul>
      <p>
        Next, I would record the time from fault to alert and the false alarms for each rule, then
        fix or remove the 2 inactive targets.
      </p>
    </>
  )
}
