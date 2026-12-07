import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Activity, PieChart, Clock, Users } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Track meaningful learning metrics. Completion ≠ mastery.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Total hours" value="0" icon={Clock} />
        <StatCard title="Lessons completed" value="0" icon={BarChart3} />
        <StatCard title="Problems solved" value="0" icon={Activity} />
        <StatCard title="Revision accuracy" value="0%" icon={PieChart} />
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        <MiniCard
          title="Strongest subjects"
          items={["—", "—", "—"]}
          icon={Users}
        />
        <MiniCard
          title="Weakest subjects"
          items={["—", "—", "—"]}
          icon={Users}
        />
        <MiniCard title="Time per subject" items={["—", "—", "—"]} icon={Clock} />
        <MiniCard title="Improvement" items={["—", "—", "—"]} icon={BarChart3} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end gap-1 w-full border-b border-input pb-2">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${20 + i * 8}%` }} />
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            Mon Tue Wed Thu Fri Sat Sun
          </div>
        </CardContent>
      </Card>

      <div className="text-muted-foreground text-sm mt-4">
        A 100% completion rate should not imply mastery. Completion and demonstrated understanding are tracked separately.
      </div>
    </div>
  )
}

function StatCard({ title, value, icon: Icon }: { title: string; value: string | number; icon: any }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}

function MiniCard({ title, items, icon: Icon }: { title: string; items: string[]; icon: any }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">{title}</CardTitle>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
