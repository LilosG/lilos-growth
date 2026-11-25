---
title: "Electrician's EV Charger Permit Checklist"
description: "What cities ask for in a residential Level 2 EV charger permit: application, site plan, one-line diagram, load calculation and spec sheets, item by item."
slug: ev-charger-permit-checklist-electricians
category: "Automations"
author: "Lilos Growth"
tags: ["electricians", "ev-charger", "electrical-permits", "automation"]
date: "2026-11-11"
datePublished: "2026-11-11"
draft: false
image: "/images/blog/ev-charger-permit-checklist-electricians/hero.svg"
imageAlt: "EV charger permit checklist for electricians installing residential Level 2 chargers"
faqs:
  - question: "What documents do you need for a residential EV charger permit?"
    answer: "Most cities ask for a permit application, a site plan showing the panel and charger locations, a single-line diagram, an electrical load calculation that includes the charger, and the manufacturer's spec sheet or installation instructions. The exact list and forms come from your city's own EV charger checklist."
  - question: "Does a Level 1 EV charger need a permit?"
    answer: "Often it does if you're adding a new circuit or receptacle, but many cities require far less paperwork for Level 1 than for Level 2. Some, like Sacramento's checklist, say no electrical plans are required for a Level 1 charger on a dedicated 20 amp circuit. Check your city's checklist."
  - question: "How is an EV charger sized in the load calculation?"
    answer: "An EV charger is a continuous load. Under NEC 625.41, the overcurrent protection for its circuit must be at least 125% of the charger's maximum load, and city worksheets typically include the charger at 100% of its rating in the dwelling load calculation. Follow the method and form your city specifies."
  - question: "Can the permit packet for an EV charger be automated?"
    answer: "Most of the paperwork can be drafted automatically from walkthrough notes: the application fields, the site plan, the one-line diagram and the load calculation. A licensed electrician still reviews every packet, and permit approval is up to the city."
---

> **TL;DR:** A residential Level 2 EV charger permit usually needs five things: the permit application, a site plan, a single-line diagram, a load calculation that includes the charger, and the charger's spec sheet. Every city words its checklist a little differently, so build each packet against that city's own list. The paperwork is repetitive enough that most of it can be drafted automatically and then reviewed by the electrician.

EV charger installs are steady, profitable work for residential electricians. The permit is the part that drags. The install takes a few hours, but assembling the submittal can eat an evening: pulling the address, sketching the lot, running the load calc and matching everything to the city's checklist.

This guide covers what cities actually ask for, using published checklists from California jurisdictions as examples, and where the work can be taken off your plate.

## The five documents almost every city asks for

Published EV charger checklists vary in format, but they converge on the same core packet. The City of Brea's residential checklist, for example, lists the checklist itself, a load calculation worksheet and single-line diagram (for Level 2), the permit application, a site plan and manufacturer specifications. Sacramento, Sacramento County, San Marcos and Meridian, Idaho ask for essentially the same set.

### 1. Permit application

The city's application form, with the scope of work, job address, parcel number, contractor license and equipment details. Brea's checklist explicitly asks whether the scope of work on the plans matches the description on the application. Mismatches between the application and the drawings are an easy way to earn a correction notice.

### 2. Site plan

A drawing of the property showing the house on the lot, the location of the main panel and the location of the charger. Requirements to look for on your city's list:

- Street name and location
- Property lines and lot dimensions (some cities ask for a fully dimensioned, scaled plan)
- Main panel, meter and charger locations
- The wire or conduit route between them
- North arrow and scale

A to-scale plan drawn on an aerial photo of the actual lot is the fastest way to meet the dimension requirements without a site measure.

### 3. Single-line (one-line) diagram

The electrical path from the service to the charger. Sacramento's checklist spells out what reviewers want on it: service size, EV breaker size, conductor size and number of conductors, and the EVSE. Sacramento County also asks for conduit fill. El Cajon requires the single-line diagram when the Level 2 station's circuit is rated 50 amps or more.

### 4. Load calculation

Proof the existing service can carry the new load. Many California cities supply their own worksheet. Sacramento's is based on the dwelling load calculation method in CEC 220.82 and notes a 100 amp minimum service. El Cajon's worksheet states that the EV load is calculated at 100%, and that the existing service must be equal to or larger than the minimum calculated. If the numbers don't work, the job becomes a panel or service upgrade, which is its own permit and packet.

### 5. Manufacturer specifications

The charger's cut sheet or installation instructions, with the listing information visible. Some checklists flag mounting details and, for indoor installs, whether the charger requires ventilation.

## The code points reviewers check most

A packet that's complete but wrong still comes back. These are the checks that matter on almost every Level 2 job:

- **Individual branch circuit.** NEC 625.40 requires EV supply equipment above 16 A or 120 V to be on its own individual branch circuit, unless the loads are managed by an energy management system as the code allows.
- **125% overcurrent protection.** EV charging is treated as a continuous load because charging can run three hours or more. NEC 625.41 requires the overcurrent protection for feeders and branch circuits supplying EVSE to be at least 125% of the equipment's maximum load. A 40 amp charger means a 50 amp breaker and conductors to match.
- **Conductors and voltage drop.** Conductor ampacity at the terminal temperature rating, and voltage drop over the actual run length, especially on long runs to detached garages.
- **Service capacity.** The load calculation, done on the method and worksheet your city specifies, with the charger included.

California jurisdictions apply the California Electrical Code (CEC), which is based on the NEC, so section numbers line up in most cases. Always build to the code edition your city has adopted.

## Where EV charger permits go sideways

- **Using a generic checklist.** El Cajon, Sacramento and Brea all publish their own lists, and they don't match word for word. A packet built against the wrong list misses items.
- **Site plans without dimensions.** "Garage, left side" isn't a site plan. Reviewers want locations relative to the lot.
- **Load calculations that leave out the charger,** or that don't use the city's worksheet when one is required.
- **Application and drawings that disagree** on charger amperage, location or scope.
- **Missing spec sheets,** or cut sheets that don't show the listing.

## How to take the paperwork off your plate

Every one of these documents is built from the same handful of facts: the address, the panel, the charger, the circuit and the wire run. That makes EV charger permits one of the best candidates for automation in an electrical shop.

With our [electrical permit packet automation](/automations/electrical-permit-packets), the tech fills in a short form on site, and the system:

1. Looks up the property and draws a to-scale site plan on the aerial photo, with lot lines, the panel, the charger and the wire route
2. Builds the one-line diagram and conductor and conduit schedule
3. Runs the load calculation and the code checks (circuit, conductors, voltage drop, service capacity)
4. Matches every item to your city's checklist and flags anything missing for review

You review it, fix what's flagged, approve it and submit it. Packets are drafts for a licensed electrician's review, and permit approval is up to your city.

You can [see a sample EV charger permit packet](/automations/electrical-permit-packets?type=ev-charger), page by page, before you talk to anyone. If you also do panel upgrades, subpanels or 240 V circuits, read [how to automate electrical permit paperwork](/blog/how-to-automate-electrical-permit-paperwork) for the other job types. Prefer a self-serve option? See what a [generated permit packet](/blog/electrical-permit-packet-generator) contains and how it compares with [drawing the plans by hand](/blog/hand-drawn-permit-plans-vs-packet-generator).

## Quick checklist before you submit

- [ ] Application scope matches the drawings
- [ ] Site plan: street, lot lines, dimensions, panel, charger, route
- [ ] Single-line diagram: service size, breaker, conductors, conduit, EVSE
- [ ] Load calculation on the city's worksheet, charger included
- [ ] Breaker at 125% of the charger's maximum load
- [ ] Charger spec sheet with listing, and ventilation noted if required
- [ ] Packet ordered to match the city's checklist

If permits are the bottleneck that keeps you from quoting more EV work, they're also costing you something even when you don't notice it. Run your own numbers in the [permit cost calculator](/automations/electrical-permit-packets#permit-savings), or compare your options in [permit expediter vs. permit automation](/blog/permit-expediter-vs-permit-automation-electricians).

---

**Sources:** [City of Brea — EV Charger Checklist, Residential](https://www.cityofbrea.gov/1782/EV-Charger-Checklist---Residential) · [City of Sacramento — EVSE Installations Submission Checklist](https://cityofsacramento.gov/content/dam/portal/cdd/Building/Forms/CDD-0154_EVSE-Installations-Submission-Checklist.pdf) · [City of El Cajon — Residential EV Charging Station Checklist](https://elcajon.gov/home/showpublisheddocument/26307/637914284204530000) · [City of San Marcos — EV Chargers](https://www.sanmarcosca.gov/Business-Services/Building-Division/EV-Chargers) · [Sacramento County — EC-07 Electric Vehicle Charging Station](https://building.saccounty.gov/Public%20Documents/EC-07%20Electric%20Vehicle%20Charging%20Station.pdf) · [EC&M — EV Charging Systems](https://www.ecmweb.com/code-basics/ev-charging-systems) · [Mike Holt — Understanding NEC Article 625](https://mikeholt.com/files/PDF/23_SOLAR_Article_625.pdf)
