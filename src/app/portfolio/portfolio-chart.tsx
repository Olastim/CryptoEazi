'use client';

import * as React from 'react';
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { portfolioAssets } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

const chartData = portfolioAssets.map(asset => ({
    name: asset.name,
    value: asset.value,
    symbol: asset.symbol
}));

const chartConfig = {
  value: {
    label: 'Value',
  },
  ...Object.fromEntries(
    portfolioAssets.map((asset, index) => [asset.symbol.toLowerCase(), { label: asset.name, color: `hsl(var(--chart-${index + 1}))` }])
  )
} satisfies ChartConfig;


export default function PortfolioDistributionChart() {
    const [isClient, setIsClient] = React.useState(false);

    React.useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return <Skeleton className="h-[250px] w-full" />;
    }

  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
      <ResponsiveContainer>
        <PieChart>
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel indicator="dot" />}
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={60}
            strokeWidth={2}
            stroke="var(--background)"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={chartConfig[entry.symbol.toLowerCase()]?.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}