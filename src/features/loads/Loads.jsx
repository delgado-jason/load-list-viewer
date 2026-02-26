import { useState } from "react";

export const loadData = [
  {
    freight_bill: 4574251,
    trip: {
      pickup: "Haleyville, AL",
      delivery: "Sayre, PA",
    },
    truck: 580991,
    pu_date: new Date("2026-01-30"),
    del_date: new Date("2026-02-02"),
    miles: 970,
    revenue: 2800.0,
    agency_code: "NAT",
  },
  {
    freight_bill: 5138745,
    trip: {
      pickup: "Abbeville, SC",
      delivery: "Mannasas, VA",
    },
    truck: 580991,
    pu_date: new Date("2026-01-09"),
    del_date: new Date("2026-01-13"),
    miles: 477,
    revenue: 7006.0,
    agency_code: "SUU",
  },
  {
    freight_bill: 4739395,
    trip: {
      pickup: "Abbeville, SC",
      delivery: "Ashburn, VA",
    },
    truck: 580991,
    pu_date: new Date("2026-01-06"),
    del_date: new Date("2026-01-08"),
    miles: 504,
    revenue: 7250.0,
    agency_code: "SUU",
  },
  {
    freight_bill: 5052674,
    trip: {
      pickup: "Oklahoma City, OK",
      delivery: "Chocowinity, NC",
    },
    truck: 580991,
    pu_date: new Date("2025-12-29"),
    del_date: new Date("2026-01-04"),
    miles: 329,
    revenue: 1930.0,
    agency_code: "DLJ",
  },
];

export function Loads() {
  // Load states
  const [booked, setBooked] = useState(null);
  const [active, setActive] = useState(null);
  const [delivered, setDelivered] = useState(null);
  const [paid, setPaid] = useState(false);
}
