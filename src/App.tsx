import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { site } from '@/config/site'
import { env } from '@/lib/env'

const stack = [
  { label: 'React', version: '19' },
  { label: 'TypeScript', version: '5.9' },
  { label: 'Vite', version: '8' },
  { label: 'Tailwind CSS', version: '4' },
  { label: 'shadcn/ui', version: 'radix' },
]

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-svh">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-20">
        <section className="space-y-4">
          <Badge variant="secondary">{site.dates.start}</Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {site.name}
          </h1>
          <p className="text-muted-foreground text-lg">{site.tagline}</p>
          <p className="text-muted-foreground max-w-prose text-sm">
            {site.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button>Tickets</Button>
            <Button variant="outline">Lineup</Button>
            <Button variant="ghost">Venue</Button>
          </div>
        </section>

        <Separator />

        <section className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Tooling</CardTitle>
              <CardDescription>
                Everything is wired up and ready to build on.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {stack.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-muted-foreground">{item.label}</span>
                    <Badge variant="outline">{item.version}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backend connection</CardTitle>
              <CardDescription>
                Requests to the API base URL are proxied in development.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">API base URL</span>
                <code className="bg-muted rounded px-2 py-1 text-xs">
                  {env.apiUrl}
                </code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Mode</span>
                <code className="bg-muted rounded px-2 py-1 text-xs">
                  {env.isProd ? 'production' : 'development'}
                </code>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
