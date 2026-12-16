import { createFileRoute } from '@tanstack/react-router'

import { DataTable } from '~/components/data-table'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { Flow, Section, Study } from '~/components/study'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

const summary =
  'The Information Centric Networking lab has its own servers and network. I run the monitoring that tells us when something goes wrong.'

export const Route = createFileRoute('/work/icn-observability')({
  head: () =>
    pageHead({
      title: 'ICN lab monitoring | Muhammad Hafizh Faiqunnabil',
      description:
        'How I monitor a research lab with 15 Proxmox nodes: Prometheus, Loki, and Grafana over 60 targets, with 26 alert rules that report to Discord.',
      path: '/work/icn-observability',
    }),
  component: IcnMonitoring,
})

function IcnMonitoring() {
  return (
    <Study project="icn" next="clepsydra" summary={summary}>
      <Section title="What we look after">
        <p>
          The lab has a 15-node Proxmox VE cluster with Ceph and ZFS storage, 2 backup servers, and
          network devices from MikroTik and Ruckus. Its 9 VLANs are routed with OSPF: 8 belong to
          the lab, and 1 connects us to the campus network.
        </p>
        <p>
          A problem can start in a disk, a fan, an optical uplink, or the route to campus. To
          someone using the lab, all of those can look like the same dead server. Monitoring tells
          us where to start looking.
        </p>
      </Section>

      <Section title="How an alert reaches us">
        <Flow
          steps={[
            { title: '22 devices', detail: '15 nodes, 5 network devices, 2 backup servers' },
            {
              title: 'Prometheus and Loki',
              detail: '60 metric targets, plus logs from the network devices',
            },
            { title: 'Grafana', detail: '8 dashboards' },
            { title: 'Discord', detail: 'Alerts from 26 rules' },
          ]}
        />
        <p>
          The dashboards are for looking into a problem. The alerts mean we hear about it without
          keeping a dashboard open.
        </p>
        <ScreenshotSlot {...screenshots.icnDashboards} />
        <ScreenshotSlot {...screenshots.icnNetwork} />
        <ScreenshotSlot {...screenshots.icnAlert} />
      </Section>

      <Section title="What the rules watch">
        <DataTable
          label="Alert rules by area"
          columns={['Area', 'Rules', 'What they check']}
          rows={[
            [
              'Network',
              '13',
              'Device and port status, optical uplink signal, LACP, campus routing, internet, DNS, temperature, fans, power supplies',
            ],
            [
              'Proxmox',
              '13',
              'Nodes and quorum, RAM, temperature, storage, Ceph, ZFS, disk health',
            ],
          ]}
        />
      </Section>

      <Section title="Why it is set up this way">
        <h3>Half the rules are about the network</h3>
        <p>
          Nobody can reach a healthy server through a failing uplink, so we watch the optical
          signal, LACP, and campus routing directly.
        </p>
        <h3>A server can be online and still have a problem</h3>
        <p>
          It may answer a ping while its storage is in trouble. Ceph, ZFS, and disk health have
          their own alerts.
        </p>
        <h3>Logs and metrics are kept together</h3>
        <p>
          A metric shows that a port went down. The device&apos;s log shows what it reported at that
          moment, so we collect both.
        </p>
      </Section>

      <Section title="Creating VMs">
        <p>
          I also built a web portal for creating and removing the lab&apos;s VMs. Setting one up
          takes 24 to 55 seconds. Before the portal, it took about 3 minutes.
        </p>
      </Section>

      <Section title="What I want to do next">
        <p>
          2 of the 60 targets are inactive, so those need fixing or removing. I also want to record
          the time between a fault and its alert, because I don&apos;t have a number for that yet.
        </p>
      </Section>
    </Study>
  )
}
