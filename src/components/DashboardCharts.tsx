import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell, CartesianGrid,
} from "recharts";
import { weeklyActivity, intentSummary, categoryDistribution } from "@/lib/mock-data";

const colors = ["#2563EB", "#10B981", "#1E3A8A", "#F59E0B", "#3B82F6", "#34D399", "#0D1B2A"];

const tooltipStyle = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 } as const;

export function WeeklyLine() {
  return (
    <ResponsiveContainer>
      <LineChart data={weeklyActivity}>
        <defs>
          <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
        <YAxis stroke="var(--muted-foreground)" fontSize={11} />
        <Tooltip contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="queries" stroke="url(#line)" strokeWidth={3} dot={{ r: 4, fill: "#2563EB" }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CategoryPie() {
  return (
    <ResponsiveContainer>
      <PieChart>
        <Pie data={categoryDistribution} dataKey="value" innerRadius={45} outerRadius={80} paddingAngle={2}>
          {categoryDistribution.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function IntentBar() {
  return (
    <ResponsiveContainer>
      <BarChart data={intentSummary}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="intent" stroke="var(--muted-foreground)" fontSize={11} />
        <YAxis stroke="var(--muted-foreground)" fontSize={11} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export { colors };
