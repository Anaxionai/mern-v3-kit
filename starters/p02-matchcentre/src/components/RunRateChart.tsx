import type { RunRatePoint } from '../types'

interface RunRateChartProps {
  points: RunRatePoint[]
}

/**
 * The run rate per over as a line chart, with a sentence under it that gives
 * the latest run rate in words.
 */
export default function RunRateChart({ points }: RunRateChartProps) {
  // TODO(task 13): run `npm install recharts` first. Then draw a LineChart from
  //   `points` with the over on the X axis and a Line for the run rate. Size it
  //   so it fits a 360-pixel phone, stop the line redrawing on every update,
  //   label both axes, and add the sentence under the chart.
  throw new Error('TODO(task 13): write RunRateChart')
}
