export type Property = {
  id: string
  name: string
  location: string
  size: string
  occupancy: string
  yield: string
  value: string
  acquired: string
}

export type Fund = {
  id: string
  name: string
  type: "Retail" | "Residential" | "Commercial"
  description: string
  totalAUM: string
  fractionPrice: string
  yield: string
  change: string
  volume: string
  properties: Property[]
}

export const funds: Fund[] = [
  {
    id: "retail-nl",
    name: "Kontor Retail NL",
    type: "Retail",
    description: "Premium winkelcentra in de Randstad",
    totalAUM: "€124.5M",
    fractionPrice: "€502.50",
    yield: "6.2%",
    change: "+1.2%",
    volume: "1,240",
    properties: [
      {
        id: "p1",
        name: "Winkelcentrum Almere",
        location: "Almere, Flevoland",
        size: "42.000 m²",
        occupancy: "96%",
        yield: "6.8%",
        value: "€38.2M",
        acquired: "Mrt 2024",
      },
      {
        id: "p2",
        name: "Hoog Catharijne Retail Plaza",
        location: "Utrecht, Utrecht",
        size: "28.500 m²",
        occupancy: "100%",
        yield: "5.9%",
        value: "€45.0M",
        acquired: "Jan 2024",
      },
      {
        id: "p3",
        name: "Alexandrium Shopping Center",
        location: "Rotterdam, Zuid-Holland",
        size: "85.000 m²",
        occupancy: "94%",
        yield: "6.2%",
        value: "€41.3M",
        acquired: "Nov 2023",
      },
    ],
  },
  {
    id: "residential-nl",
    name: "Kontor Residential NL",
    type: "Residential",
    description: "Woningportefeuilles in grote steden",
    totalAUM: "€89.2M",
    fractionPrice: "€1,245.00",
    yield: "4.8%",
    change: "+0.6%",
    volume: "856",
    properties: [
      {
        id: "p4",
        name: "Vrolikstraat Portfolio",
        location: "Amsterdam, Noord-Holland",
        size: "36 units",
        occupancy: "97%",
        yield: "4.9%",
        value: "€32.1M",
        acquired: "Feb 2024",
      },
      {
        id: "p5",
        name: "Kralingen Appartementen",
        location: "Rotterdam, Zuid-Holland",
        size: "52 units",
        occupancy: "100%",
        yield: "4.7%",
        value: "€28.4M",
        acquired: "Dec 2023",
      },
      {
        id: "p6",
        name: "Lombok Woningen",
        location: "Utrecht, Utrecht",
        size: "28 units",
        occupancy: "96%",
        yield: "4.8%",
        value: "€28.7M",
        acquired: "Okt 2023",
      },
    ],
  },
  {
    id: "commercial-nl",
    name: "Kontor Commercial NL",
    type: "Commercial",
    description: "Kantoor- en bedrijfsruimten",
    totalAUM: "€156.8M",
    fractionPrice: "€2,180.00",
    yield: "5.4%",
    change: "-0.3%",
    volume: "432",
    properties: [
      {
        id: "p7",
        name: "Imagewharf Amsterdam",
        location: "Amsterdam, Noord-Holland",
        size: "18.500 m²",
        occupancy: "100%",
        yield: "5.2%",
        value: "€62.5M",
        acquired: "Jan 2024",
      },
      {
        id: "p8",
        name: "The Edge Zuidas",
        location: "Amsterdam, Noord-Holland",
        size: "40.000 m²",
        occupancy: "98%",
        yield: "5.6%",
        value: "€94.3M",
        acquired: "Sep 2023",
      },
    ],
  },
]

export type UserHolding = {
  fundId: string
  fractions: number
  avgPurchasePrice: string
}

export const userHoldings: UserHolding[] = [
  { fundId: "retail-nl", fractions: 450, avgPurchasePrice: "€498.00" },
  { fundId: "residential-nl", fractions: 180, avgPurchasePrice: "€1,220.00" },
  { fundId: "commercial-nl", fractions: 120, avgPurchasePrice: "€2,150.00" },
]
