import { createFileRoute } from '@tanstack/react-router'

import { DataTable } from '~/components/data-table'
import { Race, Section, Study } from '~/components/study'
import { pageHead } from '~/lib/head'

const REPOSITORY = 'https://github.com/gopolis/clepsydra'

const summary =
  'A Go library that decides whether a server should take each request. It works with HTTP and gRPC, and it is open source under Apache-2.0.'

export const Route = createFileRoute('/work/clepsydra')({
  head: () =>
    pageHead({
      title: 'Clepsydra | Muhammad Hafizh Faiqunnabil',
      description:
        'A Go library that limits each client and protects the whole server. Goodput held at 91.5% of capacity in a simulated 2x overload.',
      path: '/work/clepsydra',
    }),
  component: Clepsydra,
})

function Clepsydra() {
  return (
    <Study project="clepsydra" next="bcc" summary={summary}>
      <Section title="The problem">
        <p>
          A rate limiter stops one client from sending too much. It can&apos;t help when every
          client stays within its limit and the server is full anyway. A load shedder handles that,
          but it doesn&apos;t know which client is sending too much.
        </p>
        <p>Clepsydra runs both checks and gives one answer per request.</p>
      </Section>

      <Section title="At double the load, in a simulator">
        <p>
          Goodput counts only the requests that still finish in time. It is shown here as a share of
          the server&apos;s capacity.
        </p>
        <Race
          max={100}
          lanes={[
            { label: 'With Clepsydra', value: 91.5, display: '91.5%' },
            { label: 'Unprotected', value: 22, display: '22%', baseline: true },
          ]}
        />
        <DataTable
          label="Results in the simulator"
          columns={['Simulated test', 'Clepsydra', 'Compared with']}
          rows={[
            ['p99 latency at 2x load', '66 ms', '61 s unprotected'],
            [
              "Normal clients' requests served under 200 ms while one client sends 50% of traffic",
              '98.9%',
              '36% unprotected',
            ],
            ['Critical requests rejected at 2x load', '0%', '82% of sheddable requests'],
          ]}
        />
        <p>
          The simulator runs in a single process, and its code is{' '}
          <a href={`${REPOSITORY}/tree/main/sim`}>in the repository</a>. These are not production
          numbers.
        </p>
      </Section>

      <Section title="Two things I had to rework">
        <h3>Slow dependency or overload?</h3>
        <p>
          Both make requests slower, but only an overload calls for a lower limit. I reworked the
          adaptive limiter to tell them apart. Goodput during a simulated 3x slowdown then went from
          235 to 483 requests per second, and recovery dropped from 11 seconds to under 1.
        </p>
        <h3>The lock in the load shedder</h3>
        <p>
          Every request had to go through one mutex. Replacing it with sharded atomic counters cut
          the shedder&apos;s cost by 60% on 12 threads.
        </p>
      </Section>

      <Section title="How fast it is">
        <DataTable
          label="Benchmarks on a laptop"
          columns={['Operation', 'Clepsydra', 'Compared with']}
          rows={[
            ['Full decision', '213 ns, 0 allocations', ''],
            ['HTTP middleware', '428 ns, 3 allocations', ''],
            ['Load shedder', '30 ns', 'failsafe-go, 114 ns'],
            ['Load shedder, parallel', '73 ns', 'failsafe-go, 220 ns'],
            ['In-memory rate limiter', '178 ns', 'x/time/rate, 63 ns'],
          ]}
        />
        <p>
          I measured these on my laptop, an i5-13420H running Windows, and they can move by 10 to
          30% between runs. The load shedder is 3.7x faster than failsafe-go. The in-memory rate
          limiter is slower than x/time/rate.
        </p>
      </Section>

      <Section title="Under the hood">
        <p>
          Per-key limits use GCRA, and their state lives in memory or in Redis/Valkey. The load
          shedder finds its own limit, so there is no fixed number to pick. The core has no
          dependencies, so you only install a Redis client if you use Redis.
        </p>
      </Section>

      <Section title="How it is tested">
        <p>
          There are 170+ tests, plus fuzzing and the race detector on Linux, Windows, and macOS. It
          also runs against 6 Redis/Valkey versions and Redis Cluster. The OpenSSF Scorecard is 7.3
          out of 10.
        </p>
        <DataTable
          label="Test coverage by package"
          columns={['Package', 'Coverage']}
          rows={[
            ['Core', '99.6%'],
            ['HTTP, memstore, GCRA, Prometheus', '100%'],
            ['gRPC', '99.2%'],
            ['redisstore, unit tests only', '60.9%'],
          ]}
        />
        <p>Integration tests cover the rest of redisstore.</p>
      </Section>

      <Section title="What I want to do next">
        <p>
          Put it in front of a real service and compare the results with the simulated ones. The
          code is on <a href={REPOSITORY}>GitHub</a>.
        </p>
      </Section>
    </Study>
  )
}
