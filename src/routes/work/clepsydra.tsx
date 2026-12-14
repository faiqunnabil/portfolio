import { createFileRoute } from '@tanstack/react-router'

import { CaseStudy, Decisions, Flow } from '~/components/case-study'
import { BarChart } from '~/components/charts'
import { DataTable } from '~/components/data-table'
import { pageHead } from '~/lib/head'

const summary =
  'An open-source Go library that answers two questions in one step: is this client over its limit, and can the server take more work right now?'

export const Route = createFileRoute('/work/clepsydra')({
  head: () =>
    pageHead({
      title: 'Clepsydra | Muhammad Hafizh Faiqunnabil',
      description:
        'A Go library that combines per-key rate limiting and adaptive load shedding. Goodput held at 91.5% of capacity under a simulated 2x overload.',
      path: '/work/clepsydra',
    }),
  component: Clepsydra,
})

function Clepsydra() {
  return (
    <CaseStudy
      title="Clepsydra"
      summary={summary}
      repo="https://github.com/gopolis/clepsydra"
      facts={[
        { label: 'Date', value: 'December 2026' },
        { label: 'License', value: 'Apache-2.0' },
        { label: 'Stack', value: 'Go, Redis/Valkey, Lua, gRPC, Prometheus, GitHub Actions' },
        { label: 'Size', value: 'About 3,900 lines of library code and 5,500 lines of tests' },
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
                  title: 'Tell a slow dependency from an overload',
                  body: 'Both make requests slower, but only an overload calls for a lower limit. I reworked the adaptive limiter to separate the two. During a simulated 3x slowdown, goodput went from 235 to 483 requests per second, and recovery dropped from 11 seconds to under 1.',
                },
                {
                  title: 'Replace the mutex in the load shedder',
                  body: 'Every request passes through the shedder, so threads compete for its lock. Sharded atomic counters cut its cost by 60% on 12 threads.',
                },
                {
                  title: 'Shed by priority',
                  body: 'Some requests matter more than others. A caller can mark a request as critical or sheddable, and the sheddable ones are rejected first.',
                },
                {
                  title: 'Keep the core free of dependencies',
                  body: 'A service that only wants in-memory limiting does not have to install a Redis client.',
                },
              ]}
            />
          ),
        },
        { id: 'results', title: 'Simulated results', body: <Results /> },
        { id: 'benchmarks', title: 'Benchmarks', body: <Benchmarks /> },
        { id: 'quality', title: 'Testing', body: <Quality /> },
        { id: 'limits', title: 'Limits and next steps', body: <Limits /> },
      ]}
      next={{ href: '/work/bcc-provisioning-portal', title: 'BCC provisioning portal' }}
    />
  )
}

function Context() {
  return (
    <p>
      A rate limiter stops one client from taking too much. It does not help when every client stays
      within its limit and the server is still full. A load shedder covers that case, but on its own
      it does not know which client is taking too much. Clepsydra runs both checks and returns a
      single answer for each request.
    </p>
  )
}

function Built() {
  return (
    <>
      <p>
        The library covers HTTP and gRPC servers. Per-key limits use GCRA, with state in memory or
        in Redis/Valkey. The load shedder is adaptive: it finds its own limit instead of taking a
        fixed one.
      </p>
      <Flow
        label="Path of one request"
        direction="row"
        steps={[
          { title: 'Request', detail: 'HTTP or gRPC' },
          { title: 'Admission decision', detail: 'Per-key rate limit and adaptive load shedding' },
          { title: 'Admit or reject', detail: 'One answer per request' },
        ]}
      />
    </>
  )
}

function Results() {
  return (
    <>
      <p>
        These results come from an in-process simulator, not from production traffic. The simulator
        is part of the{' '}
        <a href="https://github.com/gopolis/clepsydra/tree/main/sim" className="text-link">
          repository
        </a>
        .
      </p>
      <BarChart
        title="Goodput under a simulated 2x overload, as a share of capacity"
        max={100}
        bars={[
          { label: 'With Clepsydra', value: 91.5, display: '91.5%' },
          { label: 'Unprotected', value: 22, display: '22%', baseline: true },
        ]}
      />
      <DataTable
        label="Simulated scenarios"
        columns={['Simulated scenario', 'Clepsydra', 'Comparison']}
        rows={[
          ['2x overload, p99 latency', '66 ms', '61 s unprotected'],
          ['Dependency 3x slower, goodput', '483 req/s', '235 req/s before the rework'],
          ['Dependency 3x slower, recovery time', 'under 1 s', '11 s before the rework'],
          [
            'One client sends 50% of traffic, normal clients served under 200 ms',
            '98.9%',
            '36% unprotected',
          ],
        ]}
      />
      <p>
        With priorities switched on, the same simulated 2x overload rejected 0% of critical requests
        and 82% of sheddable ones.
      </p>
    </>
  )
}

function Benchmarks() {
  return (
    <>
      <p>
        Measured on a laptop with an i5-13420H running Windows. Results can vary by 10 to 30%
        between runs.
      </p>
      <DataTable
        label="Benchmark timings"
        columns={['Operation', 'Clepsydra', 'Compared with']}
        rows={[
          ['Full admission decision', '213 ns, 0 allocations', 'not compared'],
          ['HTTP middleware', '428 ns, 3 allocations', 'not compared'],
          ['Load shedder', '30 ns', 'failsafe-go, 114 ns'],
          ['Load shedder, parallel', '73 ns', 'failsafe-go, 220 ns'],
          ['In-memory rate limiter', '178 ns', 'x/time/rate, 63 ns'],
        ]}
      />
      <p>
        The load shedder is 3.7x faster than failsafe-go and makes about 14 million decisions per
        second. The in-memory rate limiter is slower than{' '}
        <code className="font-mono">x/time/rate</code>.
      </p>
    </>
  )
}

function Quality() {
  return (
    <>
      <p>
        The library has 170+ tests, plus fuzzing and the race detector on Linux, Windows, and macOS.
        It is tested against 6 Redis/Valkey versions and Redis Cluster. Its OpenSSF Scorecard is 7.3
        out of 10.
      </p>
      <DataTable
        label="Test coverage by package"
        columns={['Package', 'Coverage']}
        rows={[
          ['Core', '99.6%'],
          ['HTTP, memstore, GCRA, Prometheus', '100%'],
          ['gRPC', '99.2%'],
          ['redisstore, unit tests alone', '60.9%'],
        ]}
      />
      <p>
        Integration tests cover the rest of <code className="font-mono">redisstore</code>.
      </p>
    </>
  )
}

function Limits() {
  return (
    <>
      <p>
        The overload results are simulated in one process. They do not include the effects of a
        network or a real workload. The benchmarks come from one laptop.
      </p>
      <p>
        Next, I would put Clepsydra in front of a real service and publish those numbers next to the
        simulated ones.
      </p>
    </>
  )
}
