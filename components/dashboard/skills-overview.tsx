'use client'

import { Bar, BarChart, Cell, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { SectionCard, SkillChip } from '@/components/shared/section-card'
import { skillCategories } from '@/lib/sample-data'

const barColors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

const chartConfig = {
  count: { label: 'Skills', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function SkillsOverview() {
  const data = skillCategories.map((c) => ({ category: c.category, count: c.skills.length }))
  const total = data.reduce((sum, d) => sum + d.count, 0)

  return (
    <SectionCard
      title="Skills Overview"
      description={`${total} skills identified from your sample resume, grouped by category.`}
    >
      <ChartContainer config={chartConfig} className="h-44 w-full">
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 12, top: 0, bottom: 0 }}>
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="category"
            width={92}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12 }}
          />
          <ChartTooltip cursor={{ fill: 'var(--muted)' }} content={<ChartTooltipContent hideLabel={false} />} />
          <Bar dataKey="count" radius={6} barSize={18}>
            {data.map((d, i) => (
              <Cell key={d.category} fill={barColors[i % barColors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>

      <ul className="flex flex-col gap-4 border-t pt-4">
        {skillCategories.map((group, i) => (
          <li key={group.key} className="flex flex-col gap-2">
            <p className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="size-2 rounded-full" style={{ backgroundColor: barColors[i % barColors.length] }} aria-hidden="true" />
              {group.category}
              <span className="font-normal text-muted-foreground">· {group.skills.length}</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((s) => (
                <SkillChip key={s}>{s}</SkillChip>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
