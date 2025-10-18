import './styles/globals.css'

import { ArrowCircleBrokenRight, Calendar, Settings01, Star05 } from '@untitledui/icons'

import { Badge, BadgeWithDot } from '@/components/base/badges/badges'
import { GooglePlayButton } from '@/components/base/buttons/app-store-buttons'
import { Checkbox } from '@/components/base/checkbox/checkbox'
import { Avatar } from '@/components/ui/base/avatar/avatar'
import { Button } from '@/components/ui/base/buttons/button'
import { Dropdown } from '@/components/ui/base/dropdown/dropdown'

const launchChecklist = [
  {
    id: 'assets',
    label: 'Review campaign assets',
    hint: 'Ensure hero imagery matches final copy.',
    defaultSelected: true,
  },
  {
    id: 'targets',
    label: 'Confirm performance targets',
    hint: 'Align with growth team on KPIs before launch.',
    defaultSelected: true,
  },
  {
    id: 'handoff',
    label: 'Publish launch checklist',
    hint: 'Share with stakeholders in Monday standup.',
    defaultSelected: false,
  },
]

const teamMembers = [
  { name: 'Jordan Diaz', role: 'Product Design', initials: 'JD', verified: true, status: 'online', focus: 'Design QA' },
  { name: 'Alex Morgan', role: 'Growth Marketing', initials: 'AM', verified: false, status: 'online', focus: 'Channel updates' },
  { name: 'Priya Patel', role: 'Product Marketing', initials: 'PP', verified: true, status: 'offline', focus: 'Launch comms' },
]

function App() {
  return (
    <div className="min-h-screen bg-primary">
      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
        <section className="rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-secondary_alt">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-100">
                <ArrowCircleBrokenRight className="size-6 text-brand-600" />
              </span>
              <div className="flex flex-col gap-2">
                <Badge color="brand">Campaign control</Badge>
                <h1 className="text-display-sm font-semibold text-primary">Marketing dashboard</h1>
                <p className="max-w-lg text-md text-tertiary">
                  Monitor progress, celebrate wins, and keep your launch team aligned on what matters next.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button color="secondary" size="md" iconLeading={Calendar}>
                Schedule report
              </Button>
              <Button size="md" iconLeading={Star05}>
                New campaign
              </Button>
              <Dropdown.Root>
                <Dropdown.DotsButton />
                <Dropdown.Popover>
                  <Dropdown.Menu aria-label="Campaign actions">
                    <Dropdown.Item id="duplicate" label="Duplicate" />
                    <Dropdown.Item id="share" label="Share" />
                    <Dropdown.Separator />
                    <Dropdown.Item id="archive" label="Archive" />
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown.Root>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-primary_hover p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar initials="JD" size="lg" verified focusable status="online" />
                  <div>
                    <p className="text-md font-semibold text-secondary">Welcome back, Jordan!</p>
                    <p className="text-sm text-tertiary">Here’s what’s queued for today’s launch window.</p>
                  </div>
                </div>
                <BadgeWithDot color="success">On track</BadgeWithDot>
              </div>

              <div className="mt-6 space-y-3">
                {launchChecklist.map((task) => (
                  <Checkbox key={task.id} defaultSelected={task.defaultSelected} label={task.label} hint={task.hint} />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-primary_hover p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-secondary">Team snapshot</h2>
                  <p className="text-sm text-tertiary">Everyone’s synced and moving toward the launch milestone.</p>
                </div>
                <Button color="tertiary" size="sm" iconLeading={Settings01}>
                  Manage access
                </Button>
              </div>

              <div className="mt-6 space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.name} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-3 shadow-xs ring-1 ring-secondary_alt">
                    <div className="flex items-center gap-3">
                      <Avatar
                        initials={member.initials}
                        size="sm"
                        verified={member.verified}
                        status={member.status as 'online' | 'offline'}
                      />
                      <div>
                        <p className="text-sm font-semibold text-secondary">{member.name}</p>
                        <p className="text-xs text-tertiary">{member.role}</p>
                      </div>
                    </div>
                    <BadgeWithDot color="brand">{member.focus}</BadgeWithDot>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <GooglePlayButton className="shadow-xs" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
