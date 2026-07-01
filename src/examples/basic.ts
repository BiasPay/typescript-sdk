import { Bias, type List, type Customer } from "..";

const sdk = new Bias({
    apiKey: "sk_test_123",
});

const customers = await sdk.customers.list();
if (customers.object === "error") {
    throw new Error("Error fetching customers");
}

customers satisfies List<Customer>;
console.log(customers);
