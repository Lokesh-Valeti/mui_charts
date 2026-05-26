export interface BarData {
  label: string
  year: string
  iit: string
  c1: number
  c2: number
  c3: number
}

export const seriesConfig = [
  { dataKey: 'c1', label: 'Component 1', stack: 'total', color: '#475569' },
  { dataKey: 'c2', label: 'Component 2', stack: 'total', color: '#0d9488' },
  { dataKey: 'c3', label: 'Component 3', stack: 'total', color: '#d97706' },
]

export const combinedData: BarData[] = [
  // 2021
  { label: '2021 IIB', year: '2021', iit: 'IIB', c1: 100, c2: 150, c3: 50 },
  { label: '2021 IITM', year: '2021', iit: 'IITM', c1: 120, c2: 130, c3: 60 },
  { label: '2021 IITD', year: '2021', iit: 'IITD', c1: 90, c2: 170, c3: 40 },
  { label: '2021 IITK', year: '2021', iit: 'IITK', c1: 110, c2: 140, c3: 70 },
  // 2022
  { label: '2022 IIB', year: '2022', iit: 'IIB', c1: 110, c2: 160, c3: 55 },
  { label: '2022 IITM', year: '2022', iit: 'IITM', c1: 130, c2: 140, c3: 65 },
  { label: '2022 IITD', year: '2022', iit: 'IITD', c1: 95, c2: 180, c3: 45 },
  { label: '2022 IITK', year: '2022', iit: 'IITK', c1: 115, c2: 150, c3: 75 },
  // 2023
  { label: '2023 IIB', year: '2023', iit: 'IIB', c1: 120, c2: 170, c3: 60 },
  { label: '2023 IITM', year: '2023', iit: 'IITM', c1: 140, c2: 150, c3: 70 },
  { label: '2023 IITD', year: '2023', iit: 'IITD', c1: 100, c2: 190, c3: 50 },
  { label: '2023 IITK', year: '2023', iit: 'IITK', c1: 125, c2: 160, c3: 80 },
]