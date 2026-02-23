# Cinema Ticket Service

A Node.js solution for the cinema tickets coding exercise. The service validates ticket purchase requests, calculates totals, and triggers payment and seat reservation calls.

## Project Structure

- `src/pairtest/CinemaTicketService.js`  
  Implements the `TicketService` interface and enforces all business rules.

- `test/pairtest/CinemaTicketService.test.js`  
  Unit tests for `CinemaTicketService` using **Mocha** and **Chai**.

- `src/main.js`  
  Example entry point to run the service and see sample output.

## Installation

```bash
npm install
```

## Run the sample

```bash
npm start
```

## Run tests

```bash
npm test
```
![Test evidence](./testevidence.png)

## Notes

- Uses `mocha` as the test runner and `chai` for assertions.
- All third‑party services remain unmodified per the exercise constraints.