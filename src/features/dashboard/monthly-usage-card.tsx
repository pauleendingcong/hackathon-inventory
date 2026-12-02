// Created by: Hanz Patrick Yu
// Description: This component is used to display the current month's consumption of pantry goods
"use client";

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"


const chartData = [
  { group: "consumed", quantity: 275, fill: "var(--color-consumed)" },
  { group: "unconsumed", quantity: 200, fill: "var(--color-unconsumed)" },
]
const chartConfig = {
  quantity: {
    label: "Quantity",
  },
  consumed: {
    label: "Consumed",
    color: "var(--chart-1)",
  },
  unconsumed: {
    label: "Unconsumed",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export default function MonthlyUsageCard(){
    // const percentage = chartData.quan
    // const [currentTotal, setTotal] = useState();

    return(
    <Card className="flex flex-col w-[400px] h-[300px] justify-center">
      <CardHeader className="items-center pb-0">
        <CardTitle>Consumption this Month</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0 flex flex-row">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie data={chartData} dataKey="quantity" nameKey="group" />
          </PieChart>
        </ChartContainer>
        <div className="m-auto text-xl">
            60% Used
        </div>
      </CardContent>
    </Card>
    );
}