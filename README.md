# Bias TypeScript SDK

The official TypeScript/JavaScript server SDK for the [Bias API](https://biaspay.com/docs/api-reference).

## Installation

```sh
npm install @biaspay/server
```

## Usage

```ts
import { Bias } from "@biaspay/server";

const bias = new Bias({ apiKey: process.env.BIAS_API_KEY! });

const customer = await bias.customers.create({
    name: "Acme, Inc.",
    email: "billing@acme.example",
});

if (customer.object !== "error") {
    console.log(customer.id, customer.email);
}
```

Methods resolve to a union of the result and a typed error — narrow on
`object === "error"` rather than catching exceptions.

## Documentation

Full reference at [biaspay.com/docs/sdks/typescript](https://biaspay.com/docs/sdks/typescript).
