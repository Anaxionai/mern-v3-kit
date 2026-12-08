# RailSeat data model

<!-- TODO(task 8): fill every section below from the kit's data/railseat CSV files. Delete these comments when you have. -->

## Queries

<!-- What RailSeat runs: search trains by stations and date, show a journey's seats, book a seat, read and cancel a booking by PNR. Every choice below names one of these. -->

## Collections

<!-- One line per collection: what one document means, such as "journeys: one train running on one date". Use four: stations, trains (stops and coaches embedded), journeys and bookings (passenger embedded). Users come in P5. -->

## Example documents

<!-- One JSON document per collection, made from real CSV rows. Each seat is { _id, number } inside its coach; a journey keeps bookedSeats. A booking has a pnr, a status and copies of the train number, name, date, coach and seat number. -->

## Diagram

<!-- A Mermaid classDiagram with the four collections and the embedded Stop, Coach, Seat and Passenger. Use *-- for embedded and --> for a reference, each with a label. It must render on GitHub. -->

```mermaid
classDiagram
  class Train
```

## Embed or reference

<!-- One reason for each choice, naming the query behind it: stops, coaches, seats, passenger, the journey's train and the booking's journey. -->

## Keys and indexes

<!-- The unique keys (station code, train number, a journey's train and date, PNR) and the index search needs on the stops' station codes. -->

## Rules

<!-- "A seat has at most one confirmed booking per journey". Task 12 enforces it. -->

## Decisions

<!-- Two choices you made, each with its reason. -->
