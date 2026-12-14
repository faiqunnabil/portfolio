import type { ReactNode } from 'react'

const NETWORK_DEVICES = 5
const LAB_VLANS = 8
const NODES = 15
const BACKUPS = 2
const INCIDENT_NODE = 3
const TARGETS = 60
const ACTIVE_TARGETS = 58
const ALERT_RULES_PER_DOMAIN = 13
const DASHBOARDS = 8

function marks(count: number) {
  return Array.from({ length: count }, (_, index) => index)
}

function order(index: number) {
  return { '--i': index }
}

function Row({ count, name, children }: { count: ReactNode; name: string; children: ReactNode }) {
  return (
    <div className="lab-row items-center">
      <p>
        <span className="lab-count block">{count}</span>
        <span className="lab-name block">{name}</span>
      </p>
      <div aria-hidden="true" className="min-w-0">
        {children}
      </div>
    </div>
  )
}

function Cells({ count, off = 0, className }: { count: number; off?: number; className: string }) {
  return (
    <div aria-hidden="true" className={`lab-cells ${className}`}>
      {marks(count).map((index) => (
        <span key={index} className="lab-cell" data-off={index >= count - off ? '' : undefined} />
      ))}
    </div>
  )
}

export function LabMap() {
  return (
    <section aria-labelledby="lab-title" className="lab" data-testid="lab-map">
      <div className="border-ink flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b-[1.5px] px-4 py-3 sm:px-6">
        <h2 id="lab-title" className="text-xl">
          The ICN lab, drawn one mark per device
        </h2>
        <p className="text-ink-soft text-[0.9375rem]">
          Counts from December 2026. This is a drawing, not a live feed.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="grid content-start gap-y-3.5 px-4 pt-5 pb-8 [--lab-lead:2rem] sm:px-6">
          <div className="lab-row mb-5">
            <p>
              <span className="lab-count block">1</span>
              <span className="lab-name block">transit VLAN to the campus network</span>
            </p>
            <div aria-hidden="true" className="lab-campus" />
          </div>
          <Row count={NETWORK_DEVICES} name="network devices, MikroTik and Ruckus">
            <div className="lab-devices">
              {marks(NETWORK_DEVICES).map((index) => (
                <span key={index} className="lab-device" style={order(index)} />
              ))}
            </div>
          </Row>
          <Row count={LAB_VLANS} name="lab VLANs, routed with OSPF">
            <div className="lab-bus">
              {marks(LAB_VLANS).map((index) => (
                <span key={index} style={order(index)} />
              ))}
            </div>
          </Row>
          <Row
            count={
              <>
                {NODES}
                <span className="text-ink-soft"> + {BACKUPS}</span>
              </>
            }
            name="Proxmox nodes, plus backup servers"
          >
            <div className="lab-servers">
              {marks(NODES).map((index) => (
                <span
                  key={index}
                  className="lab-server"
                  data-kind={index + 1 === INCIDENT_NODE ? 'incident' : 'node'}
                  style={order(index)}
                />
              ))}
              <span />
              {marks(BACKUPS).map((index) => (
                <span
                  key={index}
                  className="lab-server"
                  data-kind="backup"
                  style={order(NODES + index)}
                />
              ))}
            </div>
          </Row>
        </div>

        <div className="border-ink grid content-between gap-6 border-t-[1.5px] px-4 py-5 sm:px-6 lg:border-t-0 lg:border-l-[1.5px]">
          <div>
            <p className="mb-2.5 flex items-baseline gap-2.5">
              <span className="lab-count">{TARGETS}</span>
              <span className="lab-name">monitoring targets, {ACTIVE_TARGETS} active</span>
            </p>
            <Cells
              count={TARGETS}
              off={TARGETS - ACTIVE_TARGETS}
              className="grid-cols-20 *:aspect-square"
            />
          </div>
          <div>
            <p className="mb-2.5 flex items-baseline gap-2.5">
              <span className="lab-count">{ALERT_RULES_PER_DOMAIN * 2}</span>
              <span className="lab-name">
                alert rules, {ALERT_RULES_PER_DOMAIN} network and {ALERT_RULES_PER_DOMAIN} Proxmox
              </span>
            </p>
            <div className="grid grid-cols-2 gap-5">
              <Cells
                count={ALERT_RULES_PER_DOMAIN}
                className="grid-cols-13 *:h-5 *:w-1 *:border-0"
              />
              <Cells
                count={ALERT_RULES_PER_DOMAIN}
                className="grid-cols-13 *:h-5 *:w-1 *:border-0"
              />
            </div>
          </div>
          <div>
            <p className="mb-2.5 flex items-baseline gap-2.5">
              <span className="lab-count">{DASHBOARDS}</span>
              <span className="lab-name">Grafana dashboards</span>
            </p>
            <Cells count={DASHBOARDS} className="grid-cols-8 gap-1.5 *:h-5 *:bg-transparent" />
          </div>
        </div>
      </div>

      <div className="border-ink grid border-t-[1.5px] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="flex gap-3 px-4 py-4 sm:px-6">
          <span
            aria-hidden="true"
            className="border-ink bg-signal mt-1 h-4 w-3 shrink-0 rounded-[2px] border-[1.5px]"
          />
          <p className="text-[0.9375rem]">
            <strong>9 November 2026, pvekomputer3.</strong> Alerting flagged a DEGRADED ZFS pool
            with 16 bad sectors while the server still ran normally. No data was damaged, and the
            disk replacement could be planned.
          </p>
        </div>
        <div className="border-ink flex items-center gap-3 border-t-[1.5px] px-4 py-4 sm:px-6 lg:border-t-0 lg:border-l-[1.5px]">
          <p className="lab-count whitespace-nowrap">500+</p>
          <p className="lab-name">
            concurrent users on my Go API for Intrivia, under 1% error rate
          </p>
        </div>
      </div>
    </section>
  )
}
