import * as Bias from "..";

const sdk = new Bias.Bias({
    apiKey: "sk_test_123",
});

const customers = await sdk.customers.list();
if (customers.object === "error") {
    throw new Error("Error fetching customers");
}

customers satisfies Bias.List<Bias.Customer>;
console.log(customers);
