import * as React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import { useTheme } from '@mui/material/styles'
import Grid from '@mui/material/Grid'
import ArrowBack from '@mui/icons-material/ArrowBack'
import { BarChart } from '@mui/x-charts/BarChart'
import { combinedData, seriesConfig, BarData } from './data'

export default function IITDashboard() {
  const theme = useTheme()
  const [selectedBar, setSelectedBar] = React.useState<BarData | null>(null)
  const [filteredYear, setFilteredYear] = React.useState<string | null>(null)
  const [filteredIit, setFilteredIit] = React.useState<string | null>(null)

  const iitOrder = ['IITB', 'IITK', 'IITD', 'IITM']
  const formatIitLabel = (iit: string) => (iit === 'IITB' ? 'iitb' : iit.toLowerCase())

  const dataset: BarData[] = combinedData
    .filter((d) => (filteredYear ? d.year === filteredYear : true))
    .filter((d) => (filteredIit ? formatIitLabel(d.iit) === filteredIit : true))
    .slice()
    .sort((a, b) => {
      const yearCompare = a.year.localeCompare(b.year)
      if (yearCompare !== 0) return yearCompare
      return iitOrder.indexOf(a.iit) - iitOrder.indexOf(b.iit)
    })

  const chartRef = React.useRef<HTMLDivElement | null>(null)

  // Attach one delegated click handler so clicking a year or IIT label filters the chart
  React.useEffect(() => {
    const root = chartRef.current
    if (!root) return

    const handleClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const label = target.closest('.MuiChartsAxis-tickLabel') as SVGTextElement | null
      if (!label) return

      const clickedLabel = label.textContent?.trim() || null
      if (!clickedLabel) return

      const yearMatch = combinedData.some((d) => d.year === clickedLabel)
      const iitMatch = combinedData.some((d) => formatIitLabel(d.iit) === clickedLabel)

      if (!yearMatch && !iitMatch) return

      setSelectedBar(null)
      if (yearMatch) {
        setFilteredYear((prev) => (prev === clickedLabel ? null : clickedLabel))
        setFilteredIit(null)
      }
      if (iitMatch) {
        setFilteredIit((prev) => (prev === clickedLabel ? null : clickedLabel))
        setFilteredYear(null)
      }
    }

    root.addEventListener('click', handleClick)

    return () => {
      root.removeEventListener('click', handleClick)
    }
  }, [filteredYear, dataset, theme])

  const handleBarClick = (_event: any, params: any) => {
    // Robust check for params to avoid 'dataIndex' of undefined error
    if (!(params && typeof params.dataIndex === 'number')) return

    const clicked = dataset[params.dataIndex]
    if (!clicked) return

    // If a year is already filtered, drill into a specific IIT for that year
    if (filteredYear) {
      setSelectedBar(clicked)
    } else {
      // First click filters to the clicked bar's year (year-level drilldown)
      setFilteredYear(clicked.year)
    }
  }

  const handleBack = () => {
    if (selectedBar) {
      setSelectedBar(null)
      return
    }
    if (filteredYear) {
      setFilteredYear(null)
      return
    }
    if (filteredIit) {
      setFilteredIit(null)
    }
  }

  if (selectedBar) {
    return (
      <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
        <IconButton onClick={handleBack} sx={{ mb: 2, bgcolor: 'action.hover' }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, color: 'text.primary' }}>
          {selectedBar.year} Analysis: {selectedBar.iit}
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {seriesConfig.map((series) => {
            const value = selectedBar[series.dataKey as keyof BarData] as number
            const total = selectedBar.c1 + selectedBar.c2 + selectedBar.c3
            const percent = ((value / total) * 100).toFixed(1)

            return (
              <Grid key={series.dataKey} item xs={12} sm={6} md={4}>
                <Paper elevation={0} sx={{ 
                  p: 3, 
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderLeft: `6px solid ${series.color}`,
                  bgcolor: 'background.paper',
                }}>
                  <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    {series.label}
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 800, my: 1, color: 'text.primary' }}>
                    {value.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: series.color, fontWeight: 700 }}>
                    {percent}% Contribution
                  </Typography>
                </Paper>
              </Grid>
            )
          })}
        </Grid>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, color: theme.palette.text.primary, letterSpacing: '-0.02em' }}>
        IIT Performance Metrics
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
        Consolidated view of Component distribution across key institutes (2021-2023)
      </Typography>

      <Box ref={chartRef} sx={{ mb: 1, position: 'relative' }}>
        <Paper elevation={0} sx={{ 
          p: { xs: 2, md: 4 }, 
          borderRadius: 5, 
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          overflow: 'hidden',
          '& .MuiChartsAxis-tickLabel': {
            cursor: 'pointer',
            userSelect: 'none',
          },
        }}>
          <BarChart
            dataset={dataset}
            series={seriesConfig}
            xAxis={[{ 
              dataKey: 'label', 
              scaleType: 'band',
              // Two label rows: year group on top and IIT name below each bar
              groups: [
                { getValue: (label: string) => label.split(' ')[0] },
                { getValue: (label: string) => formatIitLabel(label.split(' ')[1]) },
              ],
              tickPlacement: 'middle',
              tickLabelPlacement: 'middle',
              tickLabelInterval: () => true,
              tickLabelStyle: { fontSize: 11, fontWeight: 500, textAnchor: 'middle' },
            }]}
            slotProps={{
              bar: { onClick: handleBarClick },
            }}
            height={520}
            margin={{ top: 50, bottom: 110, left: 60, right: 20 }}
            grid={{ horizontal: true }}
            sx={{
              '& .MuiChartsAxis-bottom .MuiChartsAxis-label': {
                transform: 'translateY(10px)',
              },
              '& .MuiChartsAxis-bottom .MuiChartsAxis-line, & .MuiChartsAxis-left .MuiChartsAxis-line': {
                stroke: 'transparent',
              },
              '& .MuiChartsAxis-bottom .MuiChartsAxis-tick, & .MuiChartsAxis-left .MuiChartsAxis-tick': {
                stroke: 'transparent',
              },
              '& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel, & .MuiChartsAxis-left .MuiChartsAxis-tickLabel': {
                fill: theme.palette.text.secondary,
              },
            }}
          />
        </Paper>

        
      </Box>
      
      <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main', animation: 'pulse 2s infinite' }} />
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
          Interactive Dashboard: Click any bar segment for granular details
        </Typography>
      </Box>
    </Box>
  )
}