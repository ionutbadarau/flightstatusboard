# Airport Flight Status Board

## Written by hand vs. AI-generated

**AI-generated:**

- initial vite setup (and unit tests setup)
- some css - initial layout skeleton, some class naming and some coloring for various banner states
- `mapRecordToFlight` - the deterministic aproach to generating gate, status and departureTime
- the `generic key parameter combined with an indexed access type` for the `onFilterChange` inside the `Toolbar` component
- some code for formating dates

**Written by hand:**

- everything else

## What I had to correct in the AI output:

- some html layout changes after initial skeleton was generated in the toolbar component

## One thing I'd do differently with more time

- a lot of code ended up in the parent `FlightBoard` component. Adding more filter dimensions would increase the components size even more. Would probably move some logic in the child components (in the `Toolbar`).
