export type Error =
    | ServerError
    | PaymentError
    | InvalidRequestError
    | IdempotencyError
    | RateLimitError;
export type List = {
    /**
     * The object's type.
     */
    object: "list";
    /**
     * Whether there are more objects beyond this page.
     */
    has_more: boolean;
    /**
     * The objects on this page.
     */
    items: Record<string, unknown>[];
};
export type CheckoutSessionExpand = {
    payments?: (boolean | PaymentExpand) | null;
    customer?: (boolean | CustomerExpand) | null;
    invoice?: (boolean | InvoiceExpand) | null;
    line_items?: (boolean | LineItemExpand) | null;
    discounts?: (boolean | AppliedDiscountExpand) | null;
    shipping_cost?: {
        shipping_rate?: boolean | null;
    } | null;
    shipping_options?: {
        shipping_rate?: boolean | null;
    } | null;
};
export type PaymentExpand = {
    customer?: (boolean | CustomerExpand) | null;
    dispute?: (boolean | DisputeExpand) | null;
    invoice?: (boolean | InvoiceExpand) | null;
    payment_method?:
        | (
              | boolean
              | {
                    customer?: (boolean | CustomerExpand) | null;
                }
          )
        | null;
    session?: (boolean | CheckoutSessionExpand) | null;
};
export type CustomerExpand = Record<PropertyKey, never>;
export type DisputeExpand = {
    /**
     * Expands all evidence fields.
     */
    evidence?: boolean | null;
    payment?: (boolean | PaymentExpand) | null;
};
export type InvoiceExpand = {
    customer?: (boolean | CustomerExpand) | null;
    payments?: (boolean | PaymentExpand) | null;
    line_items?: (boolean | LineItemExpand) | null;
    discounts?: (boolean | AppliedDiscountExpand) | null;
    attachments?: (boolean | FileExpand) | null;
    credit_notes?: (boolean | CreditNoteExpand) | null;
};
export type LineItemExpand = {
    product?: (boolean | ProductExpand) | null;
    price?: (boolean | PriceExpand) | null;
    discounts?: (boolean | AppliedDiscountExpand) | null;
};
export type ProductExpand = {
    images?: (boolean | FileExpand) | null;
    default_price?: (boolean | PriceExpand) | null;
    prices?: (boolean | PriceExpand) | null;
};
export type FileExpand = Record<PropertyKey, never>;
export type PriceExpand = {
    product?: (boolean | ProductExpand) | null;
};
export type AppliedDiscountExpand = {
    discount?: (boolean | DiscountExpand) | null;
    customer?: (boolean | CustomerExpand) | null;
};
export type DiscountExpand = {
    applies_to?: (boolean | ProductExpand) | null;
};
export type CreditNoteExpand = {
    invoice?: (boolean | InvoiceExpand) | null;
    customer?: (boolean | CustomerExpand) | null;
    line_items?: boolean | null;
};
export type CheckoutSession = {
    /**
     * The object's type.
     */
    object: "checkout_session";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * The total in cents, including shipping and tax. For an invoice's session, it's what the invoice has left to pay.
     * @min 0
     */
    total: number;
    /**
     * The line items' amount after discounts, before shipping and tax, in cents.
     * @min 0
     */
    subtotal: number;
    /**
     * The amount the session's successful payments collected, in cents.
     */
    amount_collected: number;
    /**
     * The amount left to pay in cents, after payments that succeeded or are processing. `0` once the session isn't `open`. With dual pricing, card payments charge `dual_pricing.amount_remaining` instead.
     * @min 0
     */
    amount_remaining: number;
    /**
     * The tax in `total`, in cents.
     * @min 0
     */
    tax_total: number;
    /**
     * Whether the customer can enter discount codes.
     */
    allow_discount_codes: boolean;
    /**
     * Dual pricing on a one-off invoice's session that accepts bank payments. Card payments pay `total` plus `rate`, and bank payments pay `total`.
     */
    dual_pricing: {
        /**
         * The percentage card payments add, such as `3` for 3%.
         */
        rate: number;
        /**
         * The amount left to pay at the card price, in cents.
         * @min 0
         */
        amount_remaining: number;
    } | null;
    /**
     * The customer's browser, recorded when they open the session.
     */
    client_details: {
        /**
         * A fingerprint of the customer's browser.
         */
        fingerprint: string | null;
        /**
         * The customer's IP address.
         */
        ip_address: string | null;
        /**
         * The customer's device type.
         */
        device_type: SessionDeviceType | null;
    } | null;
    /**
     * The secret that loads the session in Checkout elements.
     */
    client_secret: string;
    /**
     * Expandable. The session's customer. Without one, Bias creates a customer from `customer_details` when the session completes.
     */
    customer: (string | Customer) | null;
    /**
     * The customer's contact details.
     */
    customer_details: {
        /**
         * The customer's email address.
         */
        email: string | null;
        /**
         * The customer's full name or business name.
         */
        name: string | null;
        /**
         * The customer's phone number.
         */
        phone: string | null;
    };
    /**
     * The selected shipping option.
     */
    shipping_cost: {
        /**
         * Expandable. The selected shipping rate.
         */
        shipping_rate: string | ShippingRate;
        /**
         * The shipping cost, in cents.
         * @min 0
         */
        amount: number;
    } | null;
    /**
     * The name, phone and address the order ships to.
     */
    shipping_details: ShippingDetails | null;
    /**
     * Where checkout collects a shipping address, or `null` when it doesn't collect one.
     */
    shipping_address_collection: ShippingAddressCollection | null;
    /**
     * Which billing details checkout collects, or `null` when it doesn't collect any.
     */
    billing_details_collection: BillingDetailsCollection | null;
    /**
     * Whether checkout collects the customer's phone number. Sessions that collect a shipping address ask for it there and save it as the shipping phone too.
     */
    phone_number_collection: boolean;
    /**
     * The billing name and address.
     */
    billing_details: {
        /**
         * The billing name.
         */
        name: string | null;
        /**
         * The billing address.
         */
        address: Address;
    } | null;
    /**
     * The shipping options the customer can choose from.
     */
    shipping_options: {
        /**
         * The option's shipping cost, in cents.
         * @min 0
         */
        shipping_amount: number;
        /**
         * The shipping rate.
         */
        shipping_rate: string | ShippingRate;
    }[];
    /**
     * Expandable. The session's payments.
     */
    payments: (Payment[] | null) | null;
    /**
     * Expandable. The invoice the session pays.
     */
    invoice: (string | Invoice) | null;
    /**
     * In `subscription` mode, the subscription the session created. In `setup` mode, the subscription whose payment method it replaces.
     */
    subscription: string | null;
    /**
     * The renewal terms the customer agrees to by paying, shown under the payment button.
     */
    subscription_terms: string | null;
    /**
     * Settings for the subscription a `subscription` mode session creates.
     */
    subscription_data: {
        /**
         * The days of free trial the subscription starts with, from when the session completes.
         */
        trial_period_days: number | null;
        /**
         * Metadata for the subscription the session creates.
         */
        metadata: Metadata;
    } | null;
    /**
     * The ACH debit authorization the customer accepts when the session saves a personal bank account for later payments, recorded on the account's [mandate](/api/mandates). `null` when the session doesn't save bank accounts.
     */
    mandate_text: string | null;
    /**
     * The `mandate_text` for a company bank account (`account_holder_type: company`).
     */
    company_mandate_text: string | null;
    /**
     * Expandable. What the customer is buying.
     */
    line_items: LineItem[] | null;
    /**
     * Expandable. Discounts on the whole session.
     */
    discounts: AppliedDiscount[] | null;
    metadata: Metadata;
    mode: SessionMode;
    /**
     * The payment method types the customer can pay with.
     */
    payment_method_types: ("card" | "us_bank_account" | "apple_pay")[];
    status: SessionStatus;
    submit_label: SessionSubmitLabel;
    /**
     * Where Bias Checkout sends the customer after the session completes.
     */
    success_url: string | null;
    /**
     * The session's Bias Checkout page.
     */
    url: string;
};
export type SessionDeviceType = "mobile" | "desktop";
export type Customer = {
    /**
     * The object's type.
     */
    object: "customer";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the customer has been deleted.
     */
    deleted: boolean;
    /**
     * The customer's full name or business name.
     */
    name: string | null;
    /**
     * The customer's email address.
     */
    email: string | null;
    /**
     * The customer's phone number.
     */
    phone: string | null;
    /**
     * The customer's saved shipping recipient and address.
     */
    shipping_details: ShippingDetails | null;
    /**
     * The payment method charged for the customer's invoices and subscriptions that don't set their own `default_payment_method`.
     */
    default_payment_method: string | null;
    /**
     * The customer's balance in cents: credit when positive, owed when negative. It's applied to the customer's invoices when they're finalized.
     */
    balance: number;
    /**
     * The customer's record in a connected accounting system.
     */
    external_sync: ExternalSync | null;
    metadata: Metadata;
};
export type ShippingDetails = {
    /**
     * The recipient's name.
     */
    name: string | null;
    /**
     * The recipient's phone number.
     */
    phone: string | null;
    /**
     * The shipping address.
     */
    address: Address;
};
export type CountryCode =
    | "AC"
    | "AD"
    | "AE"
    | "AF"
    | "AG"
    | "AI"
    | "AL"
    | "AM"
    | "AO"
    | "AQ"
    | "AR"
    | "AS"
    | "AT"
    | "AU"
    | "AW"
    | "AX"
    | "AZ"
    | "BA"
    | "BB"
    | "BD"
    | "BE"
    | "BF"
    | "BG"
    | "BH"
    | "BI"
    | "BJ"
    | "BL"
    | "BM"
    | "BN"
    | "BO"
    | "BQ"
    | "BR"
    | "BS"
    | "BT"
    | "BV"
    | "BW"
    | "BY"
    | "BZ"
    | "CA"
    | "CC"
    | "CD"
    | "CF"
    | "CG"
    | "CH"
    | "CI"
    | "CK"
    | "CL"
    | "CM"
    | "CN"
    | "CO"
    | "CR"
    | "CU"
    | "CV"
    | "CW"
    | "CX"
    | "CY"
    | "CZ"
    | "DE"
    | "DJ"
    | "DK"
    | "DM"
    | "DO"
    | "DZ"
    | "EC"
    | "EE"
    | "EG"
    | "EH"
    | "ER"
    | "ES"
    | "ET"
    | "FI"
    | "FJ"
    | "FK"
    | "FM"
    | "FO"
    | "FR"
    | "GA"
    | "GB"
    | "GD"
    | "GE"
    | "GF"
    | "GG"
    | "GH"
    | "GI"
    | "GL"
    | "GM"
    | "GN"
    | "GP"
    | "GQ"
    | "GR"
    | "GS"
    | "GT"
    | "GU"
    | "GW"
    | "GY"
    | "HK"
    | "HM"
    | "HN"
    | "HR"
    | "HT"
    | "HU"
    | "ID"
    | "IE"
    | "IL"
    | "IM"
    | "IN"
    | "IO"
    | "IQ"
    | "IR"
    | "IS"
    | "IT"
    | "JE"
    | "JM"
    | "JO"
    | "JP"
    | "KE"
    | "KG"
    | "KH"
    | "KI"
    | "KM"
    | "KN"
    | "KP"
    | "KR"
    | "KW"
    | "KY"
    | "KZ"
    | "LA"
    | "LB"
    | "LC"
    | "LI"
    | "LK"
    | "LR"
    | "LS"
    | "LT"
    | "LU"
    | "LV"
    | "LY"
    | "MA"
    | "MC"
    | "MD"
    | "ME"
    | "MF"
    | "MG"
    | "MH"
    | "MK"
    | "ML"
    | "MM"
    | "MN"
    | "MO"
    | "MP"
    | "MQ"
    | "MR"
    | "MS"
    | "MT"
    | "MU"
    | "MV"
    | "MW"
    | "MX"
    | "MY"
    | "MZ"
    | "NA"
    | "NC"
    | "NE"
    | "NF"
    | "NG"
    | "NI"
    | "NL"
    | "NO"
    | "NP"
    | "NR"
    | "NU"
    | "NZ"
    | "OM"
    | "PA"
    | "PE"
    | "PF"
    | "PG"
    | "PH"
    | "PK"
    | "PL"
    | "PM"
    | "PN"
    | "PR"
    | "PS"
    | "PT"
    | "PW"
    | "PY"
    | "QA"
    | "RE"
    | "RO"
    | "RS"
    | "RU"
    | "RW"
    | "SA"
    | "SB"
    | "SC"
    | "SD"
    | "SE"
    | "SG"
    | "SH"
    | "SI"
    | "SJ"
    | "SK"
    | "SL"
    | "SM"
    | "SN"
    | "SO"
    | "SR"
    | "SS"
    | "ST"
    | "SV"
    | "SX"
    | "SY"
    | "SZ"
    | "TA"
    | "TC"
    | "TD"
    | "TF"
    | "TG"
    | "TH"
    | "TJ"
    | "TK"
    | "TL"
    | "TM"
    | "TN"
    | "TO"
    | "TR"
    | "TT"
    | "TV"
    | "TW"
    | "TZ"
    | "UA"
    | "UG"
    | "UM"
    | "US"
    | "UY"
    | "UZ"
    | "VA"
    | "VC"
    | "VE"
    | "VG"
    | "VI"
    | "VN"
    | "VU"
    | "WF"
    | "WS"
    | "XK"
    | "YE"
    | "YT"
    | "ZA"
    | "ZM"
    | "ZW";
export type Address = {
    /**
     * The first line of the address.
     */
    line1: string | null;
    /**
     * The second line of the address, such as a unit or floor.
     */
    line2: string | null;
    /**
     * The city.
     */
    city: string | null;
    /**
     * The state or province.
     */
    state: string | null;
    /**
     * The postal or ZIP code.
     */
    postal_code: string | null;
    /**
     * The country.
     */
    country: CountryCode | null;
};
export type ExternalSync = {
    /**
     * The connected accounting system.
     */
    provider: "quickbooks";
    /**
     * The record's ID in that system.
     */
    external_id: string;
};
export type Metadata = {
    [key: string]: any;
};
export type ShippingRate = {
    /**
     * The object's type.
     */
    object: "shipping_rate";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the shipping rate has been deleted.
     */
    deleted: boolean;
    /**
     * Whether the shipping rate can be set on a subscription.
     */
    active: boolean;
    /**
     * The shipping rate's name, shown to customers.
     */
    display_name: string;
    /**
     * The shipping cost, in cents.
     * @min 0
     */
    amount: number;
    /**
     * How long delivery is estimated to take.
     */
    delivery_estimate: {
        /**
         * The upper bound of the estimated range, inclusive.
         */
        maximum: {
            /**
             * The unit of `value`.
             */
            unit: DeliveryEstimateUnit;
            /**
             * The number of `unit`s.
             */
            value: number;
        } | null;
        /**
         * The lower bound of the estimated range, inclusive.
         */
        minimum: {
            /**
             * The unit of `value`.
             */
            unit: DeliveryEstimateUnit;
            /**
             * The number of `unit`s.
             */
            value: number;
        } | null;
    } | null;
    metadata: Metadata;
};
export type DeliveryEstimateUnit = "business_day" | "day" | "month" | "week";
export type ShippingAddressCollection = {
    /**
     * The countries a shipping address can be in.
     */
    allowed_countries: CountryCode[];
};
export type BillingDetailsCollection = {
    /**
     * Whether checkout collects the billing name.
     */
    name: boolean;
    /**
     * Whether checkout collects the full billing address. Card payments collect the billing country and postal code either way.
     */
    address: boolean;
};
export type Payment = {
    /**
     * The object's type.
     */
    object: "payment";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The amount of the payment, in cents.
     */
    amount: number;
    /**
     * The amount that can still be captured.
     */
    amount_capturable: number;
    /**
     * The amount collected.
     */
    amount_received: number;
    /**
     * The amount refunded.
     */
    amount_refunded: number;
    /**
     * The fees on the payment, in cents. Each is `null` until it's known.
     */
    fees: {
        /**
         * The interchange fee set by the card network.
         */
        interchange: number | null;
        /**
         * The fee for a chargeback on the payment.
         */
        chargeback: number | null;
        /**
         * The platform fee.
         */
        platform: number | null;
        /**
         * The total of the payment's fees.
         */
        total: number | null;
    };
    /**
     * When to capture the payment.
     */
    capture_method: "automatic" | "manual";
    /**
     * Expandable. The payment's customer.
     */
    customer: (string | Customer) | null;
    /**
     * What the payment is for.
     */
    description: string | null;
    metadata: Metadata;
    /**
     * Why a `failed` payment failed.
     */
    payment_error: {
        /**
         * A message about the failure that's safe to show the customer.
         */
        message: string | null;
        /**
         * The parameter that caused the error.
         */
        param: string | null;
        /**
         * Why the payment was declined, as a [decline code](/api/decline-codes).
         */
        code: PaymentDeclineCode | null;
        /**
         * The decline code from the card network.
         */
        network_decline_code: string | null;
    } | null;
    /**
     * Expandable. The payment method used for the payment.
     */
    payment_method: string | PaymentMethod;
    /**
     * The statement descriptor for the payment.
     */
    statement_descriptor: string | null;
    status: PaymentStatus;
    /**
     * Expandable. The latest dispute received for this payment.
     */
    dispute: (string | Dispute) | null;
    /**
     * Expandable. The checkout session this payment was created from.
     */
    session: (string | CheckoutSession) | null;
    /**
     * Expandable. The invoice this payment was created from.
     */
    invoice: (string | Invoice) | null;
    /**
     * The [mandate](/api/mandates) a bank account debit was made under.
     */
    mandate: string | null;
    /**
     * Whether the payment was merchant-initiated, without the customer present.
     */
    off_session: boolean | null;
    /**
     * Whether the merchant-initiated payment is one in a series charged on a fixed schedule, such as a subscription renewal.
     */
    recurring: boolean | null;
    /**
     * Present when the customer's bank returned the debit. A debit returned after it succeeded keeps its status and gets a `lost` [dispute](/api/disputes).
     */
    ach_return: {
        /**
         * The Nacha return code, such as `R01`.
         */
        return_code: string | null;
        /**
         * When the debit was returned.
         */
        returned_at: number;
    } | null;
};
export type PaymentDeclineCode =
    | "authentication_required"
    | "debit_not_authorized"
    | "call_issuer"
    | "card_not_supported"
    | "card_velocity_exceeded"
    | "account_closed"
    | "currency_not_supported"
    | "do_not_honor"
    | "duplicate_transaction"
    | "expired_card"
    | "fraudulent"
    | "generic_decline"
    | "incorrect_cvc"
    | "incorrect_number"
    | "incorrect_postal_code"
    | "incorrect_address"
    | "insufficient_funds"
    | "invalid_account"
    | "issuer_not_available"
    | "lost_card"
    | "new_account_information_available"
    | "no_action_taken"
    | "no_account"
    | "not_permitted"
    | "offline_pin_required"
    | "online_or_offline_pin_required"
    | "pickup_card"
    | "pin_try_exceeded"
    | "processing_error"
    | "reenter_transaction"
    | "restricted_card"
    | "security_violation"
    | "service_not_allowed"
    | "stolen_card"
    | "stop_payment_order"
    | "transaction_not_allowed"
    | "try_again_later"
    | "withdrawal_count_limit_exceeded";
export type PaymentMethod = {
    /**
     * The object's type.
     */
    object: "payment_method";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Whether the payment method is saved for future payments.
     */
    active: boolean;
    allow_redisplay: PaymentMethodAllowRedisplay;
    /**
     * Billing details for the payment method.
     */
    billing_details: {
        /**
         * The billing address.
         */
        address: {
            /**
             * The city.
             */
            city: string | null;
            /**
             * The country.
             */
            country: CountryCode | null;
            /**
             * The first line of the address.
             */
            line1: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code: string | null;
            /**
             * The state or province.
             */
            state: string | null;
        };
        /**
         * The billing name.
         */
        name: string | null;
        /**
         * The billing email address.
         */
        email: string | null;
    };
    /**
     * Present when `type` is `apple_pay`.
     */
    apple_pay: Record<PropertyKey, never> | null;
    /**
     * The card, when `type` is `card`.
     */
    card: Card | null;
    /**
     * The bank account, when `type` is `us_bank_account`.
     */
    us_bank_account: UsBankAccount | null;
    /**
     * The type of payment method.
     */
    type: "card" | "us_bank_account" | "apple_pay";
    /**
     * Expandable. The customer the payment method belongs to.
     */
    customer: (string | Customer) | null;
};
export type PaymentMethodAllowRedisplay = "always" | "limited";
export type Card = {
    /**
     * The object's type.
     */
    object: "card";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The first 6 to 8 digits of the card number.
     */
    bin: string;
    /**
     * The card brand, such as Visa or Mastercard.
     */
    brand: string;
    /**
     * Results of the address and CVC checks.
     */
    checks: {
        /**
         * The street address check.
         */
        address_line_1: ("pass" | "fail" | "unavailable" | "unchecked") | null;
        /**
         * The postal code check.
         */
        address_postal_code: ("pass" | "fail" | "unavailable" | "unchecked") | null;
        /**
         * The CVC check.
         */
        cvc: (("pass" | "fail" | "unavailable" | "unchecked") | null) | null;
    };
    /**
     * The country that issued the card.
     */
    country: string | null;
    /**
     * The expiration month.
     */
    exp_month: number;
    /**
     * The expiration year.
     */
    exp_year: number;
    /**
     * Identifies the card number. The same card has the same fingerprint.
     */
    fingerprint: string | null;
    /**
     * The card's funding type.
     */
    funding: "credit" | "debit" | "prepaid" | "unknown";
    /**
     * The bank that issued the card.
     */
    issuer: string | null;
    /**
     * The last 4 digits of the card number.
     */
    last4: string;
};
export type UsBankAccount = {
    /**
     * The object's type.
     */
    object: "us_bank_account";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The type of bank account.
     */
    account_type: "checking" | "savings";
    /**
     * Whether the account belongs to a person or a business.
     */
    account_holder_type: "individual" | "company";
    /**
     * The name of the bank.
     */
    bank_name: string | null;
    /**
     * Identifies the routing and account number. The same bank account has the same fingerprint.
     */
    fingerprint: string | null;
    /**
     * The last 4 digits of the account number.
     */
    last4: string;
    /**
     * The 9-digit routing number.
     */
    routing_number: string;
};
export type PaymentStatus = "requires_capture" | "processing" | "canceled" | "succeeded" | "failed";
export type Dispute = {
    /**
     * The object's type.
     */
    object: "dispute";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    status: DisputeStatus;
    /**
     * Whether you accepted the loss. An accepted dispute takes no evidence, and accepting doesn't change `status`.
     */
    loss_accepted: boolean;
    /**
     * The disputed amount, in cents.
     */
    amount: number;
    reason: DisputeReason;
    /**
     * Expandable. The disputed payment.
     */
    payment: (string | Payment) | null;
    /**
     * Evidence you submit to contest the dispute.
     */
    evidence: {
        /**
         * Activity logs showing the customer accessed or downloaded the digital product or service.
         */
        access_activity_log: string | null;
        /**
         * The customer's billing address.
         */
        billing_address: string | null;
        /**
         * Expandable. Your cancellation policy, as shown to the customer.
         */
        cancellation_policy: (string | File) | null;
        /**
         * How and when the customer was shown your cancellation policy.
         */
        cancellation_policy_disclosure: string | null;
        /**
         * Why the customer's subscription wasn't canceled.
         */
        cancellation_rebuttal: string | null;
        /**
         * Expandable. Communication with the customer, such as emails showing they received or used the product.
         */
        customer_communication: (string | File) | null;
        /**
         * The customer's email.
         */
        customer_email: string | null;
        /**
         * The customer's name.
         */
        customer_name: string | null;
        /**
         * The customer's IP address at purchase.
         */
        customer_purchase_ip: string | null;
        /**
         * Expandable. A document or contract the customer signed.
         */
        customer_signature: (string | File) | null;
        /**
         * Expandable. A document identifying the earlier charge, such as a receipt or shipping label.
         */
        duplicate_charge_documentation: (string | File) | null;
        /**
         * How the disputed charge differs from the earlier one.
         */
        duplicate_charge_explanation: string | null;
        /**
         * Expandable. The earlier payment the disputed charge appears to duplicate.
         */
        duplicate_payment: (string | Payment) | null;
        /**
         * The kind of product or service sold.
         */
        product_category:
            | (("physical" | "digital" | "offline_service" | "event" | "booking") | string)
            | null;
        /**
         * The product or service sold.
         */
        product_description: string | null;
        /**
         * Expandable. The receipt sent to the customer.
         */
        receipt: (string | File) | null;
        /**
         * Expandable. Your refund policy, as shown to the customer.
         */
        refund_policy: (string | File) | null;
        /**
         * How and when the customer was shown your refund policy.
         */
        refund_policy_disclosure: string | null;
        /**
         * Why the customer isn't owed a refund.
         */
        refund_refusal_explanation: string | null;
        /**
         * When the customer received or started receiving the service.
         */
        service_date: string | null;
        /**
         * Expandable. Proof the service was provided, such as a signed contract or work order.
         */
        service_documentation: (string | File) | null;
        /**
         * The address the product was shipped to.
         */
        shipping_address: string | null;
        /**
         * The carriers that shipped the product, separated by commas.
         */
        shipping_carrier: string | null;
        /**
         * When the product shipped.
         */
        shipping_date: string | null;
        /**
         * Expandable. Proof the product shipped to the customer's address, such as a shipping label.
         */
        shipping_documentation: (string | File) | null;
        /**
         * The shipment's tracking numbers, separated by commas.
         */
        shipping_tracking_number: string | null;
        /**
         * Expandable. Your terms and conditions, as shown to the customer.
         */
        terms_and_conditions: (string | File) | null;
        /**
         * Expandable. Any other evidence.
         */
        uncategorized_file: (string | File) | null;
        /**
         * Any other evidence, as text.
         */
        uncategorized_text: string | null;
        /**
         * Why you should win the dispute.
         */
        win_reason: (("withdrawn" | "refunded" | "not_fraudulent") | string) | null;
    };
    /**
     * When evidence is due and when it was submitted.
     */
    evidence_details: {
        /**
         * When your response is due.
         */
        due_by: number;
        /**
         * When the evidence was submitted.
         */
        submitted_at: number | null;
    };
    /**
     * Details for a card dispute or a returned bank debit.
     */
    payment_method_details: {
        /**
         * `us_bank_account` for a bank debit returned after it succeeded. These disputes are created `lost` and take no evidence.
         */
        type: "card" | "us_bank_account";
        /**
         * The card dispute, when `type` is `card`.
         */
        card: {
            /**
             * Whether the dispute is an inquiry or a chargeback.
             */
            case_type: "chargeback" | "inquiry";
            /**
             * The reason code from the card network.
             */
            network_reason_code: string | null;
        } | null;
        /**
         * The returned debit, when `type` is `us_bank_account`.
         */
        us_bank_account: {
            /**
             * The Nacha return code, such as `R10`.
             */
            return_code: string | null;
        } | null;
    };
    metadata: Metadata;
};
export type DisputeStatus = "needs_response" | "under_review" | "won" | "lost";
export type DisputeReason =
    | "credit_not_processed"
    | "duplicate"
    | "fraudulent"
    | "product_not_received"
    | "product_unacceptable"
    | "subscription_canceled"
    | "unrecognized"
    | "authorization_error"
    | "incorrect_amount"
    | "late_presentment"
    | "paid_by_other_means"
    | "general"
    | "insufficient_funds";
export type File = {
    /**
     * The object's type.
     */
    object: "file";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean | null;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The name of the file.
     */
    name: string;
    /**
     * The file's intended use.
     */
    purpose: FilePurpose;
    /**
     * The size of the file in bytes.
     */
    size: number;
};
export type FilePurpose = "dispute_evidence" | "invoice_attachment" | "product_image";
export type Invoice = {
    /**
     * The object's type.
     */
    object: "invoice";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * The billing address for the invoice.
     */
    billing_address: Address;
    /**
     * Expandable. The customer associated with the invoice.
     */
    customer: string | Customer;
    metadata: Metadata;
    /**
     * Expandable. The payments associated with the invoice.
     */
    payments: (Payment[] | null) | null;
    /**
     * Expandable. The line items included in this invoice.
     */
    line_items: LineItem[] | null;
    /**
     * Expandable. Discounts applied to the invoice as a whole.
     */
    discounts: AppliedDiscount[] | null;
    /**
     * The invoice number.
     */
    number: string;
    /**
     * Where the invoice's order ships.
     */
    shipping_details: ShippingDetails;
    status: InvoiceStatus;
    collection_method: InvoiceCollectionMethod;
    /**
     * The subscription this invoice bills, if any.
     */
    subscription: string | null;
    billing_reason: InvoiceBillingReason;
    /**
     * The saved payment method charged when the invoice is collected automatically. When null, the customer's `default_payment_method` is charged.
     */
    default_payment_method: string | null;
    /**
     * The number of automatic payment attempts made on the invoice.
     */
    attempt_count: number;
    /**
     * When the next automatic payment attempt will run, as a Unix timestamp in milliseconds. Null when none is scheduled.
     */
    next_attempt_at: number | null;
    /**
     * The due date for the invoice as a Unix timestamp in milliseconds.
     */
    due_at: number | null;
    /**
     * The number of days after finalization that the invoice is due.
     */
    days_until_due: number | null;
    /**
     * The default taxes used for line items without their own taxes.
     */
    default_taxes:
        | {
              /**
               * The tax rate as a percentage.
               * @min 0
               * @max 100
               */
              percentage: number;
              /**
               * The tax's name, such as "CA Sales Tax".
               */
              display_name: string;
          }[]
        | null;
    /**
     * The amount of the invoice after discounts and before taxes.
     */
    subtotal: number;
    /**
     * The total amount of all taxes on the invoice.
     */
    tax_total: number;
    /**
     * The total amount of the invoice after discounts and taxes.
     */
    total: number;
    /**
     * What the invoice bills: `total` less `balance_applied` and credit notes' `pre_payment_amount`.
     */
    amount_billed: number;
    /**
     * How much of the customer's balance the invoice applied when it was finalized. Negative when it collects what the customer owed.
     */
    balance_applied: number;
    /**
     * The amount succeeded payments received. A bank debit counts once it settles.
     */
    amount_paid: number;
    /**
     * What's left to pay: `amount_billed` less succeeded and processing payments. `0` unless the invoice is `draft` or `open`.
     * @min 0
     */
    amount_remaining: number;
    /**
     * The external system record linked to this invoice, if any.
     */
    external_sync: ExternalSync | null;
    /**
     * Expandable. Files related to the invoice that are shown to the customer.
     */
    attachments: (File[] | null) | null;
    /**
     * Expandable. The credit notes issued against this invoice.
     */
    credit_notes: (CreditNote[] | null) | null;
    /**
     * A memo displayed on the invoice.
     */
    memo: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer: string | null;
    /**
     * Label-value pairs displayed on the invoice.
     */
    custom_fields: {
        [key: string]: any;
    } | null;
    /**
     * The URL of the hosted payment page for this invoice.
     */
    payment_url: string | null;
};
export type LineItem = {
    /**
     * The object's type.
     */
    object: "line_item";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    type: LineItemType;
    /**
     * The quantity of the line item.
     */
    quantity: number;
    /**
     * The name of a line item without a product.
     */
    name: string | null;
    /**
     * The line item's description.
     */
    description: string | null;
    /**
     * The unit amount in cents when the line item was created.
     */
    unit_amount: number | null;
    /**
     * Expandable. The price of a `catalog` line item.
     */
    price: (string | Price) | null;
    /**
     * Expandable. The product this line item bills, if any.
     */
    product: (string | Product) | null;
    /**
     * Expandable. Discounts on this line item only.
     */
    discounts: AppliedDiscount[] | null;
    /**
     * The taxes applied to this line item.
     */
    taxes: {
        /**
         * The tax rate as a percentage.
         * @min 0
         * @max 100
         */
        percentage: number;
        /**
         * The tax's name, such as "CA Sales Tax".
         */
        display_name: string;
    }[];
    /**
     * The tax charged on this line item, per tax, including the invoice's default taxes.
     */
    tax_amounts: TaxAmount[];
    /**
     * The amount after discounts, before tax, in cents.
     */
    subtotal: number;
    /**
     * The amount after discounts and tax, in cents.
     */
    total: number;
    /**
     * The period a subscription line item bills for.
     */
    period: {
        /**
         * Start of the billed period, as a Unix timestamp in milliseconds.
         */
        start: number;
        /**
         * End of the billed period, as a Unix timestamp in milliseconds.
         */
        end: number;
    } | null;
    /**
     * The subscription item this line item bills, if any.
     */
    subscription_item: string | null;
};
export type LineItemType = "custom" | "catalog";
export type Price = {
    /**
     * The object's type.
     */
    object: "price";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the price has been deleted.
     */
    deleted: boolean;
    /**
     * Expandable. The product this price is for.
     */
    product: string | Product;
    /**
     * Whether the price can be used for new purchases.
     */
    active: boolean;
    /**
     * An internal name for the price.
     */
    name: string | null;
    /**
     * The amount in cents.
     * @min 0
     */
    amount: number;
    /**
     * `one_time` for a single purchase, or `recurring` for a subscription.
     */
    type: "one_time" | "recurring";
    /**
     * The billing period of a `recurring` price.
     */
    recurring: PriceRecurring | null;
    metadata: Metadata;
};
export type Product = {
    /**
     * The object's type.
     */
    object: "product";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the product has been deleted.
     */
    deleted: boolean;
    /**
     * The product's name.
     */
    name: string;
    /**
     * The product's description.
     */
    description: string | null;
    /**
     * The product's stock keeping unit (SKU).
     */
    sku: string | null;
    attributes: ProductAttributes;
    /**
     * Whether the product can be used for new purchases.
     */
    active: boolean;
    /**
     * The Shopify product variant this product syncs from. While the store is connected, only the product's `metadata` can be updated.
     */
    source: {
        type: "shopify";
        /**
         * The Shopify product variant ID.
         */
        external_id: string;
        /**
         * The Shopify product ID.
         */
        parent_external_id: string;
        /**
         * The Shopify store's domain.
         */
        store_domain: string;
        /**
         * Whether the store is connected to Bias.
         */
        connected: boolean;
    } | null;
    /**
     * Expandable. The price the dashboard shows for this product. The first active price added becomes the default.
     */
    default_price: (string | Price) | null;
    /**
     * Expandable. The prices available for this product.
     */
    prices: (Price[] | null) | null;
    /**
     * Images of this product.
     */
    images: File[] | null;
    metadata: Metadata;
};
export type ProductAttributes = {
    [key: string]: any;
};
export type PriceRecurring = {
    interval: RecurringInterval;
    /**
     * The number of intervals in each billing period. For example, `interval: month` with `interval_count: 3` bills every three months.
     * @min 1
     */
    interval_count: number;
};
export type RecurringInterval = "day" | "week" | "month" | "year";
export type AppliedDiscount = {
    /**
     * The object's type.
     */
    object: "applied_discount";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Expandable. The discount this was applied from.
     */
    discount: (string | Discount) | null;
    /**
     * The code the customer entered, or `null` when it was applied without one.
     */
    code: string | null;
    /**
     * What the discount applies to. Only discounts from a connected Shopify store apply to `shipping`.
     */
    target: "line_items" | "shipping";
    /**
     * Expandable. The customer the discount was applied for.
     */
    customer: (string | Customer) | null;
    /**
     * The discount's name when it was applied.
     */
    name: string;
    /**
     * The amount off in cents when the discount was applied.
     */
    amount_off: number | null;
    /**
     * The percentage off when the discount was applied.
     */
    percent_off: number | null;
};
export type Discount = {
    /**
     * The object's type.
     */
    object: "discount";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the discount has been deleted.
     */
    deleted: boolean;
    /**
     * The discount's name as shown to customers.
     */
    name: string;
    /**
     * The code customers enter to redeem the discount. Case insensitive.
     */
    code: string | null;
    /**
     * Whether customers can redeem the code.
     */
    active: boolean;
    /**
     * The amount off, in cents.
     */
    amount_off: number | null;
    /**
     * The percentage off, such as `15` for 15%.
     */
    percent_off: number | null;
    /**
     * When the code expires, in milliseconds since the Unix epoch.
     */
    expires_at: number | null;
    /**
     * How many times the code can be redeemed.
     */
    max_redemptions: number | null;
    /**
     * How many times the code has been redeemed.
     * @min 0
     */
    times_redeemed: number;
    /**
     * The smallest order, before discounts, the code applies to, in cents.
     */
    minimum_amount: number | null;
    /**
     * Whether the code works only on a customer's first purchase.
     */
    first_purchase_only: boolean;
    /**
     * Whether each customer can redeem the code only once.
     */
    once_per_customer: boolean;
    /**
     * Expandable. The products the discount applies to, or an empty list for all products.
     */
    applies_to: (Product[] | null) | null;
    metadata: Metadata;
};
export type TaxAmount = {
    /**
     * The tax charged, in cents.
     */
    amount: number;
    /**
     * The amount taxed, in cents.
     */
    taxable_amount: number;
    /**
     * The tax's name.
     */
    display_name: string;
    /**
     * The tax rate as a percentage, or `null` for a tax without a rate.
     */
    percentage: number | null;
};
export type InvoiceStatus = "draft" | "open" | "paid" | "uncollectible" | "void";
export type InvoiceCollectionMethod = "charge_automatically" | "send_invoice";
export type InvoiceBillingReason =
    | "manual"
    | "subscription_create"
    | "subscription_cycle"
    | "subscription_update";
export type CreditNote = {
    /**
     * The object's type.
     */
    object: "credit_note";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Expandable. The invoice this credit note credits.
     */
    invoice: string | Invoice;
    /**
     * Expandable. The customer of the credited invoice.
     */
    customer: string | Customer;
    status: CreditNoteStatus;
    reason: CreditNoteReason;
    /**
     * Expandable. The line items included in this credit note.
     */
    line_items: CreditNoteLineItem[] | null;
    /**
     * The sum of the line items' subtotals, before tax.
     */
    subtotal: number;
    /**
     * The tax credited.
     */
    tax_total: number;
    /**
     * The total credited, including taxes. Sum of `pre_payment_amount`, `refund_amount`, `credit_amount` and `out_of_band_amount`.
     */
    total: number;
    /**
     * The part that lowers what's owed on the invoice.
     */
    pre_payment_amount: number;
    /**
     * The part refunded to the invoice's payments.
     */
    refund_amount: number;
    /**
     * The part added to the customer's balance.
     */
    credit_amount: number;
    /**
     * The part settled outside Bias.
     */
    out_of_band_amount: number;
    /**
     * The refunds that settle `refund_amount`.
     */
    refunds: CreditNoteRefund[];
    /**
     * A memo shown in the credit note email.
     */
    memo: string | null;
    metadata: Metadata;
};
export type CreditNoteStatus = "issued" | "void";
export type CreditNoteReason =
    | "proration"
    | "duplicate"
    | "order_change"
    | "product_unsatisfactory"
    | "other";
export type CreditNoteLineItem = {
    /**
     * The object's type.
     */
    object: "credit_note_line_item";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * The line's display name.
     */
    name: string;
    /**
     * The line's description.
     */
    description: string | null;
    /**
     * The unit amount credited in cents, before tax.
     */
    unit_amount: number;
    /**
     * The quantity credited.
     */
    quantity: number;
    /**
     * The tax rates applied to the line.
     */
    taxes: {
        /**
         * The tax rate as a percentage.
         * @min 0
         * @max 100
         */
        percentage: number;
        /**
         * The tax's name, such as "CA Sales Tax".
         */
        display_name: string;
    }[];
    /**
     * The tax credited on the line.
     */
    tax_amounts: TaxAmount[];
    /**
     * The invoice line item this line credits, if any.
     */
    line_item: string | null;
    /**
     * The period of service the line credits, if any.
     */
    period: {
        /**
         * Start of the credited period, as a Unix timestamp in milliseconds.
         */
        start: number;
        /**
         * End of the credited period, as a Unix timestamp in milliseconds.
         */
        end: number;
    } | null;
    /**
     * `unit_amount` × `quantity`, before tax.
     */
    subtotal: number;
    /**
     * The line's total in cents, with tax.
     */
    total: number;
};
export type CreditNoteRefund = {
    /**
     * The refund the credit was paid out with.
     */
    refund: string;
    /**
     * The amount refunded, in cents.
     */
    amount: number;
};
export type SessionMode = "payment" | "setup" | "subscription";
export type SessionStatus = "open" | "expired" | "complete";
export type SessionSubmitLabel = "auto" | "book" | "donate" | "pay" | "subscribe";
export type InvalidRequestError = {
    /**
     * The object's type.
     */
    object: "error";
    /**
     * Details about the error.
     */
    error: {
        type: "invalid_request_error";
        /**
         * `true` for a live request, `false` for a sandbox request, or `null` if the request wasn't authenticated as a merchant.
         */
        live: boolean | null;
        /**
         * A code for errors an integration can handle.
         */
        code:
            | (
                  | "already_expired"
                  | "decryption_failed"
                  | "amount_exceeds_available"
                  | "amount_mismatch"
                  | "customer_mismatch"
                  | "checkout_totals_changed"
                  | "unsupported_currency"
                  | "invoice_mismatch"
                  | "invalid_code"
                  | "expired"
                  | "exhausted"
                  | "feature_unavailable"
                  | "minimum_not_met"
                  | "already_used"
                  | "incorrect_http_method"
                  | "invalid_api_key"
                  | "invalid_authorization_scheme"
                  | "invalid_parameters"
                  | "invoice_not_sendable"
                  | "invoice_not_payable"
                  | "malformed_request"
                  | "resource_deactivated"
                  | "resource_immutable"
                  | "resource_in_use"
                  | "resource_missing"
                  | "resource_unassignable"
                  | "session_closed"
                  | "suspicious_request"
                  | "uncancelable_payment"
                  | "uncapturable_payment"
                  | "unrefundable_payment"
                  | "payment_method_unavailable"
                  | "mandate_required"
                  | "off_session_unavailable"
                  | "no_upcoming_invoice"
                  | "url_invalid"
                  | "wrong_file_purpose"
              )
            | null;
        /**
         * A message about the error, written for developers.
         */
        message: string;
        /**
         * A message about the error that's safe to show to the customer.
         */
        customer_message: string | null;
        /**
         * The request parameter the error relates to.
         */
        param: string | null;
    };
};
export type RateLimitError = {
    /**
     * The object's type.
     */
    object: "error";
    /**
     * Details about the error.
     */
    error: {
        type: "rate_limit_error";
        /**
         * `true` for a live request, `false` for a sandbox request, or `null` if the request wasn't authenticated as a merchant.
         */
        live: boolean | null;
        code: null;
        /**
         * A message about the error, written for developers.
         */
        message: string;
        /**
         * A message about the error that's safe to show to the customer.
         */
        customer_message: string | null;
        param: null;
    };
};
export type ServerError = {
    /**
     * The object's type.
     */
    object: "error";
    /**
     * Details about the error.
     */
    error: {
        type: "server_error";
        /**
         * `true` for a live request, `false` for a sandbox request, or `null` if the request wasn't authenticated as a merchant.
         */
        live: boolean | null;
        code: null;
        /**
         * A message about the error, written for developers.
         */
        message: string;
        /**
         * A message about the error that's safe to show to the customer.
         */
        customer_message: string | null;
        param: null;
    };
};
export type CheckoutSessionFilters = {
    /**
     * Filter by the checkout session's subtotal.
     */
    subtotal?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the checkout session's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the customer's ID.
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the checkout session's status.
     */
    status?:
        | SessionStatus
        | {
              eq?: SessionStatus;
              not_eq?: SessionStatus;
              in?: SessionStatus[];
              not_in?: SessionStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: SessionStatus;
                  not_eq?: SessionStatus;
                  in?: SessionStatus[];
                  not_in?: SessionStatus[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the checkout session's mode.
     */
    mode?:
        | SessionMode
        | {
              eq?: SessionMode;
              not_eq?: SessionMode;
              in?: SessionMode[];
              not_in?: SessionMode[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: SessionMode;
                  not_eq?: SessionMode;
                  in?: SessionMode[];
                  not_in?: SessionMode[];
                  exists?: boolean;
              }[];
          };
};
export type NumberFilter = {
    eq?: number;
    gt?: number;
    gte?: number;
    lt?: number;
    lte?: number;
    exists?: boolean;
};
export type TimestampFilter = {
    /**
     * @min -8640000000000000
     * @max 8640000000000000
     */
    eq?: number;
    /**
     * @min -8640000000000000
     * @max 8640000000000000
     */
    gt?: number;
    /**
     * @min -8640000000000000
     * @max 8640000000000000
     */
    gte?: number;
    /**
     * @min -8640000000000000
     * @max 8640000000000000
     */
    lt?: number;
    /**
     * @min -8640000000000000
     * @max 8640000000000000
     */
    lte?: number;
    exists?: boolean;
};
export type LineItemPriceData = {
    /**
     * The ID of the [product](/api/products) to bill at `unit_amount`. Exactly one of `product` or `name` is required.
     */
    product?: string | null;
    /**
     * The name of a line item without a product.
     */
    name?: string | null;
    /**
     * The line item's description.
     */
    description?: string | null;
    /**
     * The unit amount in cents.
     * @min 0
     * @max 2147483647
     */
    unit_amount: number;
};
export type DiscountInput = {
    /**
     * The ID of the discount to apply.
     */
    discount?: string;
    /**
     * A discount code to redeem. Case insensitive.
     */
    code?: string;
};
export type ShippingAddressCollectionInput =
    | boolean
    | {
          allowed_countries?: CountryCode[];
      };
export type BillingDetailsCollectionInput =
    | boolean
    | {
          /**
           * Whether checkout collects the billing name.
           */
          name?: boolean;
          /**
           * Whether checkout collects the full billing address. Card payments collect the billing country and postal code either way.
           */
          address?: boolean;
      };
export type MetadataInput = {
    [key: string]: any;
};
export type IdempotencyError = {
    /**
     * The object's type.
     */
    object: "error";
    /**
     * Details about the error.
     */
    error: {
        type: "idempotency_error";
        /**
         * `true` for a live request, `false` for a sandbox request, or `null` if the request wasn't authenticated as a merchant.
         */
        live: boolean | null;
        code: IdempotencyErrorCode | null;
        /**
         * A message about the error, written for developers.
         */
        message: string;
        /**
         * A message about the error that's safe to show to the customer.
         */
        customer_message: string | null;
        param: null;
    };
};
export type IdempotencyErrorCode =
    | "idempotency_key_in_use"
    | "idempotency_params_mismatch"
    | "idempotency_outcome_unknown";
export type CreditNoteLineItemCreate =
    | {
          /**
           * The line's display name.
           */
          name: string;
          /**
           * The line's description.
           */
          description?: string | null;
          /**
           * The unit amount to credit in cents, before tax.
           * @min 0
           */
          unit_amount: number;
          /**
           * The quantity to credit.
           */
          quantity: number;
          /**
           * The line's taxes. Defaults to the credit note's `default_taxes`.
           */
          taxes?: {
              /**
               * @min 0
               * @max 100
               */
              percentage: number;
              display_name: string;
          }[];
      }
    | {
          /**
           * The invoice line item to credit. Its tax is credited in proportion.
           */
          line_item: string;
          /**
           * The amount to credit in cents, before tax. Defaults to what's left to credit on the line.
           */
          amount?: number;
          /**
           * The line's description. Defaults to the invoice line's description.
           */
          description?: string | null;
      };
export type CreditNoteFilters = {
    /**
     * Filter by the credit note's creation date
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the credit note's last update date
     */
    updated_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the customer of the credited invoice
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the invoice the credit note credits
     */
    invoice?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by credit note status
     */
    status?:
        | CreditNoteStatus
        | {
              eq?: CreditNoteStatus;
              not_eq?: CreditNoteStatus;
              in?: CreditNoteStatus[];
              not_in?: CreditNoteStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: CreditNoteStatus;
                  not_eq?: CreditNoteStatus;
                  in?: CreditNoteStatus[];
                  not_in?: CreditNoteStatus[];
                  exists?: boolean;
              }[];
          };
};
export type CustomerBalanceTransactionExpand = {
    customer?: (boolean | CustomerExpand) | null;
    invoice?: (boolean | InvoiceExpand) | null;
    credit_note?: (boolean | CreditNoteExpand) | null;
    refund?: (boolean | RefundExpand) | null;
};
export type RefundExpand = {
    payment?: (boolean | PaymentExpand) | null;
};
export type CustomerBalanceTransaction = {
    /**
     * The object's type.
     */
    object: "customer_balance_transaction";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Expandable. The customer whose balance changed.
     */
    customer: string | Customer;
    type: CustomerBalanceTransactionType;
    /**
     * The change in cents: positive adds credit, negative adds an amount owed.
     */
    amount: number;
    /**
     * The customer's balance in cents after this transaction.
     */
    ending_balance: number;
    /**
     * Expandable. The invoice that applied or gave back the balance, for `invoice_applied` and `invoice_reversed`.
     */
    invoice: (string | Invoice) | null;
    /**
     * Expandable. The credit note the transaction came from, if any.
     */
    credit_note: (string | CreditNote) | null;
    /**
     * Expandable. The refund that failed, for `refund_failed`, or paid out the credit, for `credit_refunded`.
     */
    refund: (string | Refund) | null;
    /**
     * An internal note.
     */
    description: string | null;
    metadata: Metadata;
};
export type CustomerBalanceTransactionType =
    | "adjustment"
    | "credit_note"
    | "credit_note_void"
    | "invoice_applied"
    | "invoice_reversed"
    | "refund_failed"
    | "credit_refunded";
export type Refund = {
    /**
     * The object's type.
     */
    object: "refund";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The amount refunded, in cents.
     */
    amount: number;
    /**
     * The fees on the refund, in cents. Each is `null` until it's known.
     */
    fees: {
        /**
         * The interchange credited back for the refund.
         */
        interchange: number | null;
        /**
         * The platform fee.
         */
        platform: number | null;
        /**
         * The total of the refund's fees.
         */
        total: number | null;
    };
    /**
     * Why a `failed` refund failed.
     */
    failed_reason: string | null;
    /**
     * Expandable. The refunded payment.
     */
    payment: string | Payment;
    status: RefundStatus;
};
export type RefundStatus = "failed" | "pending" | "succeeded";
export type CustomerBalanceTransactionFilters = {
    /**
     * Filter by when the transaction was created
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the customer whose balance changed
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by transaction type
     */
    type?:
        | CustomerBalanceTransactionType
        | {
              eq?: CustomerBalanceTransactionType;
              not_eq?: CustomerBalanceTransactionType;
              in?: CustomerBalanceTransactionType[];
              not_in?: CustomerBalanceTransactionType[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: CustomerBalanceTransactionType;
                  not_eq?: CustomerBalanceTransactionType;
                  in?: CustomerBalanceTransactionType[];
                  not_in?: CustomerBalanceTransactionType[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the invoice that applied or gave back the balance
     */
    invoice?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the credit note the transaction came from
     */
    credit_note?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
};
export type ShippingDetailsInput = {
    /**
     * The recipient's name.
     */
    name?: string | null;
    /**
     * The recipient's phone number.
     */
    phone?: string | null;
    /**
     * The shipping address.
     */
    address?: {
        /**
         * The first line of the address.
         */
        line1?: string | null;
        /**
         * The second line of the address, such as a unit or floor.
         */
        line2?: string | null;
        /**
         * The city.
         */
        city?: string | null;
        /**
         * The state or province.
         */
        state?: string | null;
        /**
         * The postal or ZIP code.
         */
        postal_code?: string | null;
        /**
         * The country.
         */
        country?: CountryCode | null;
    } | null;
};
export type CustomerFilters = {
    /**
     * Filter by the customer's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the customer's email.
     */
    email?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the customer's name.
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the customer's phone number.
     */
    phone?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the customer's balance in cents.
     */
    balance?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
};
export type StringFilter = {
    eq?: string;
    contains?: string;
    starts_with?: string;
    ends_with?: string;
    case_sensitive?: boolean;
    exists?: boolean;
};
export type AppliedDiscountFilters = {
    /**
     * Filter by the discount's creation date
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the discount's name
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    discount?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    code?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
};
export type DiscountFilters = {
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    code?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    active?: BooleanFilter;
    applies_to?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
};
export type BooleanFilter =
    | boolean
    | {
          eq?: boolean;
      };
export type DisputeFilters = {
    /**
     * Filter by the dispute's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the disputed amount.
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the disputed payment.
     */
    payment?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the dispute's status.
     */
    status?:
        | DisputeStatus
        | {
              eq?: DisputeStatus;
              not_eq?: DisputeStatus;
              in?: DisputeStatus[];
              not_in?: DisputeStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: DisputeStatus;
                  not_eq?: DisputeStatus;
                  in?: DisputeStatus[];
                  not_in?: DisputeStatus[];
                  exists?: boolean;
              }[];
          };
};
export type EventExpand = {
    request?: (boolean | RequestExpand) | null;
};
export type RequestExpand = {
    api_key?: (boolean | ApiKeyExpand) | null;
    dashboard_user?: boolean | null;
};
export type ApiKeyExpand = Record<PropertyKey, never>;
export type Event = {
    /**
     * The object's type.
     */
    object: "event";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The object before the event, for events that change an existing object.
     */
    previous_state:
        | (
              | CheckoutSession
              | CreditNote
              | Customer
              | CustomerBalanceTransaction
              | Discount
              | AppliedDiscount
              | Dispute
              | File
              | Invoice
              | Payment
              | PaymentMethod
              | Price
              | Product
              | Refund
              | ShippingRate
              | Subscription
              | Mandate
          )
        | null;
    /**
     * The object after the event.
     */
    state:
        | (
              | CheckoutSession
              | CreditNote
              | Customer
              | CustomerBalanceTransaction
              | Discount
              | AppliedDiscount
              | Dispute
              | File
              | Invoice
              | Payment
              | PaymentMethod
              | Price
              | Product
              | Refund
              | ShippingRate
              | Subscription
              | Mandate
          )
        | null;
    /**
     * Expandable. The request that caused the event.
     */
    request: (string | Request) | null;
    type: EventType;
    /**
     * Details about the event, such as the email address an invoice was sent to.
     */
    context: EventContext | null;
};
export type Subscription = {
    /**
     * The object's type.
     */
    object: "subscription";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * When the object was last updated, in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Expandable. The customer who is subscribed.
     */
    customer: string | Customer;
    status: SubscriptionStatus;
    /**
     * The prices the subscription bills each period.
     */
    items: SubscriptionItem[];
    /**
     * The saved payment method charged for renewals. When null, the customer's `default_payment_method` is charged.
     */
    default_payment_method: string | null;
    collection_method: InvoiceCollectionMethod;
    /**
     * For `send_invoice` subscriptions, the number of days the customer has to pay each invoice.
     */
    days_until_due: number | null;
    /**
     * The taxes applied to each invoice.
     */
    default_taxes: {
        /**
         * The tax rate as a percentage.
         * @min 0
         * @max 100
         */
        percentage: number;
        /**
         * The tax's name, such as "CA Sales Tax".
         */
        display_name: string;
    }[];
    /**
     * When billing periods are counted from, as a Unix timestamp in milliseconds. Renewals fall on the anchor's day and time in UTC.
     */
    billing_cycle_anchor_at: number;
    /**
     * When the subscription next renews, as a Unix timestamp in milliseconds. Null when it won't renew.
     */
    next_renewal_at: number | null;
    /**
     * When the trial started, as a Unix timestamp in milliseconds.
     */
    trial_start_at: number | null;
    /**
     * When the trial ends and the first paid period starts, as a Unix timestamp in milliseconds.
     */
    trial_end_at: number | null;
    /**
     * When the subscription is scheduled to be canceled, as a Unix timestamp in milliseconds. Null once it's canceled.
     */
    cancel_at: number | null;
    /**
     * Whether the subscription cancels at the end of its current period.
     */
    cancel_at_period_end: boolean;
    /**
     * When the subscription was canceled or scheduled to be canceled, as a Unix timestamp in milliseconds.
     */
    canceled_at: number | null;
    /**
     * When a canceled subscription ended, as a Unix timestamp in milliseconds.
     */
    ended_at: number | null;
    cancellation_details: SubscriptionCancellationDetails;
    /**
     * For an `incomplete` subscription, when it's canceled if its first invoice still isn't paid, as a Unix timestamp in milliseconds.
     */
    incomplete_expires_at: number | null;
    /**
     * For a `past_due` subscription, when payment retries stop, as a Unix timestamp in milliseconds.
     */
    payment_retries_end_at: number | null;
    /**
     * When a paused subscription resumes on its own, as a Unix timestamp in milliseconds. Null for a pause with no end.
     */
    resumes_at: number | null;
    /**
     * Expandable. The most recent invoice for this subscription.
     */
    latest_invoice: (string | Invoice) | null;
    /**
     * Where each period's order is shipped.
     */
    shipping_details: ShippingDetails | null;
    /**
     * The shipping charged each period.
     */
    shipping_cost: SubscriptionShippingCost | null;
    pending_change: SubscriptionPendingChange | null;
    metadata: Metadata;
};
export type SubscriptionStatus =
    | "incomplete"
    | "trialing"
    | "active"
    | "past_due"
    | "paused"
    | "unpaid"
    | "canceled";
export type SubscriptionItem = {
    /**
     * The object's type.
     */
    object: "subscription_item";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The subscription this item belongs to.
     */
    subscription: string;
    price: Price;
    /**
     * The quantity billed.
     * @min 1
     */
    quantity: number;
    /**
     * The item's current billing period.
     */
    current_period: {
        /**
         * Start of the current billing period, as a Unix timestamp in milliseconds.
         */
        start: number;
        /**
         * End of the current billing period, as a Unix timestamp in milliseconds.
         */
        end: number;
    };
    metadata: Metadata;
};
export type SubscriptionCancellationDetails = {
    reason: SubscriptionCancellationReason | null;
    feedback: SubscriptionCancellationFeedback | null;
    /**
     * The customer's comment on why they're canceling.
     */
    comment: string | null;
};
export type SubscriptionCancellationReason =
    | "cancellation_requested"
    | "payment_failed"
    | "incomplete_expired";
export type SubscriptionCancellationFeedback =
    | "too_expensive"
    | "unused"
    | "switched_service"
    | "missing_features"
    | "low_quality"
    | "customer_service"
    | "too_complex"
    | "other";
export type SubscriptionShippingCost = {
    /**
     * The shipping rate the amount was quoted from, if any.
     */
    shipping_rate: string | null;
    /**
     * The shipping option's name, as the customer sees it.
     */
    display_name: string | null;
    /**
     * The shipping charged each period, in cents.
     */
    amount: number;
};
export type SubscriptionPendingChange = {
    /**
     * The items the subscription renews with.
     */
    items: {
        /**
         * The price the item renews at.
         */
        price: string;
        /**
         * The quantity the item renews at.
         */
        quantity: number;
    }[];
    /**
     * When the change takes effect, as a Unix timestamp in milliseconds. Null while the subscription isn't renewing.
     */
    effective_at: number | null;
};
export type Mandate = {
    /**
     * The object's type.
     */
    object: "mandate";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The bank account the customer authorized debits from.
     */
    payment_method: string;
    /**
     * The customer the bank account belongs to.
     */
    customer: string | null;
    status: MandateStatus;
    /**
     * Always `multi_use`: the mandate covers later debits, such as subscription renewals.
     */
    type: "multi_use" | "single_use";
    /**
     * Proof that the customer authorized the debits.
     */
    customer_acceptance: {
        /**
         * `online` if the customer accepted on a website or app, or `offline` if you collected the authorization another way, such as in writing.
         */
        type: "online" | "offline";
        /**
         * When the customer authorized the debits.
         */
        accepted_at: number;
        /**
         * The customer's IP address, for `online` acceptance.
         */
        ip_address: string | null;
        /**
         * The customer's browser user agent, for `online` acceptance.
         */
        user_agent: string | null;
    };
    /**
     * The authorization the customer agreed to.
     */
    authorization_text: string;
    /**
     * For a `replaced` mandate, the mandate that replaced it.
     */
    replaced_by: string | null;
};
export type MandateStatus = "active" | "revoked" | "replaced";
export type Request = {
    /**
     * The object's type.
     */
    object: "request";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean | null;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    url: string;
    /**
     * The API operation, such as `["customers", "create"]`.
     */
    resource_path: string[] | null;
    request: {
        body: {
            [key: string]: any;
        } | null;
        /**
         * The request headers, without `Authorization` or `Cookie`.
         */
        headers: {
            [key: string]: any;
        };
        /**
         * The IP address the request came from.
         */
        ip: string;
    };
    response: {
        body: {
            [key: string]: any;
        } | null;
        headers: {
            [key: string]: any;
        } | null;
        /**
         * The HTTP status code.
         */
        status: number | null;
    };
    /**
     * Expandable. The API key that made the request.
     */
    api_key: (string | ApiKey) | null;
    /**
     * Expandable. The dashboard user who made the request.
     */
    dashboard_user: string | null;
};
export type ApiKey = {
    /**
     * The object's type.
     */
    object: "api_key";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Whether the key can authenticate requests.
     */
    active: boolean;
    /**
     * The key's description.
     */
    description: string;
};
export type EventType =
    | "customer.created"
    | "customer.updated"
    | "customer.deleted"
    | "payment.created"
    | "payment.updated"
    | "payment.amount_capturable_updated"
    | "payment.succeeded"
    | "payment.canceled"
    | "payment.failed"
    | "payment_method.created"
    | "payment_method.updated"
    | "payment_method.deactivated"
    | "refund.created"
    | "refund.updated"
    | "refund.succeeded"
    | "refund.failed"
    | "file.created"
    | "file.updated"
    | "dispute.created"
    | "dispute.updated"
    | "checkout_session.created"
    | "checkout_session.updated"
    | "checkout_session.completed"
    | "checkout_session.expired"
    | "product.created"
    | "product.updated"
    | "product.deleted"
    | "price.created"
    | "price.updated"
    | "discount.created"
    | "discount.updated"
    | "discount.deleted"
    | "applied_discount.created"
    | "applied_discount.deleted"
    | "invoice.created"
    | "invoice.updated"
    | "invoice.deleted"
    | "invoice.finalized"
    | "invoice.sent"
    | "invoice.reminder_sent"
    | "invoice.voided"
    | "invoice.paid"
    | "invoice.payment_failed"
    | "invoice.marked_uncollectible"
    | "credit_note.created"
    | "credit_note.updated"
    | "credit_note.voided"
    | "customer_balance_transaction.created"
    | "customer_balance_transaction.updated"
    | "shipping_rate.created"
    | "shipping_rate.updated"
    | "subscription.created"
    | "subscription.updated"
    | "subscription.trial_will_end"
    | "subscription.will_renew"
    | "subscription.past_due"
    | "subscription.paused"
    | "subscription.resumed"
    | "subscription.canceled"
    | "mandate.created"
    | "mandate.updated"
    | "mandate.revoked";
export type EventContext = {
    /**
     * The email address the invoice was sent to.
     */
    recipient_email: string;
};
export type EventFilters = {
    /**
     * Filter by the event's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the ID of the object the event is about.
     */
    for?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the type of object the event is about, such as `customer`.
     */
    object?:
        | EventObjectType
        | {
              eq?: EventObjectType;
              not_eq?: EventObjectType;
              in?: EventObjectType[];
              not_in?: EventObjectType[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: EventObjectType;
                  not_eq?: EventObjectType;
                  in?: EventObjectType[];
                  not_in?: EventObjectType[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the event's type.
     */
    type?:
        | EventType
        | {
              eq?: EventType;
              not_eq?: EventType;
              in?: EventType[];
              not_in?: EventType[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: EventType;
                  not_eq?: EventType;
                  in?: EventType[];
                  not_in?: EventType[];
                  exists?: boolean;
              }[];
          };
};
export type EventObjectType =
    | "customer"
    | "payment"
    | "payment_method"
    | "refund"
    | "file"
    | "dispute"
    | "checkout_session"
    | "product"
    | "price"
    | "discount"
    | "applied_discount"
    | "invoice"
    | "credit_note"
    | "customer_balance_transaction"
    | "shipping_rate"
    | "subscription"
    | "mandate";
export type FileFilters = {
    /**
     * Filter by the file's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the file's size.
     */
    size?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the file's purpose.
     */
    purpose?:
        | FilePurpose
        | {
              eq?: FilePurpose;
              not_eq?: FilePurpose;
              in?: FilePurpose[];
              not_in?: FilePurpose[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: FilePurpose;
                  not_eq?: FilePurpose;
                  in?: FilePurpose[];
                  not_in?: FilePurpose[];
                  exists?: boolean;
              }[];
          };
};
export type InvoiceFilters = {
    /**
     * Filter by the invoice's creation date
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the invoice's last update date
     */
    updated_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the invoice's due date
     */
    due_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the invoice's number
     */
    number?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by customer ID
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by invoice status
     */
    status?:
        | InvoiceStatus
        | {
              eq?: InvoiceStatus;
              not_eq?: InvoiceStatus;
              in?: InvoiceStatus[];
              not_in?: InvoiceStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: InvoiceStatus;
                  not_eq?: InvoiceStatus;
                  in?: InvoiceStatus[];
                  not_in?: InvoiceStatus[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the ID of the subscription that billed the invoice
     */
    subscription?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by why the invoice was created
     */
    billing_reason?:
        | InvoiceBillingReason
        | {
              eq?: InvoiceBillingReason;
              not_eq?: InvoiceBillingReason;
              in?: InvoiceBillingReason[];
              not_in?: InvoiceBillingReason[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: InvoiceBillingReason;
                  not_eq?: InvoiceBillingReason;
                  in?: InvoiceBillingReason[];
                  not_in?: InvoiceBillingReason[];
                  exists?: boolean;
              }[];
          };
};
export type PaymentMethodFilters = {
    /**
     * Filter by the payment method's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the payment method's customer.
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by whether the payment method is active.
     */
    active?: BooleanFilter;
};
export type PaymentMethodCreate =
    | PaymentMethodCardCreate
    | PaymentMethodUsBankAccountCreate
    | PaymentMethodApplePayCreate;
export type PaymentMethodCardCreate = {
    billing_details?: PaymentMethodCreateBillingDetails;
    card: CardDetails;
    /**
     * Saves the payment method for future payments.
     */
    setup_future_usage?: SetupFutureUsage | null;
    /**
     * Whether the payment method is offered to the customer at checkout and on invoice payment pages. Defaults to `limited`.
     */
    allow_redisplay?: PaymentMethodAllowRedisplay;
};
export type PaymentMethodCreateBillingDetails = {
    /**
     * The billing name.
     */
    name?: string | null;
    /**
     * The billing email address.
     */
    email?: string | null;
    address?: PaymentMethodCreateBillingAddress;
};
export type PaymentMethodCreateBillingAddress = {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    state?: string | null;
    postal_code?: string | null;
    /**
     * The country.
     */
    country?: CountryCode | null;
};
export type CardDetails = {
    number: string;
    /**
     * @min 1
     * @max 12
     */
    exp_month: number;
    /**
     * @min 2000
     */
    exp_year: number;
    cvc: string;
};
export type SetupFutureUsage = "off_session" | "on_session";
export type PaymentMethodUsBankAccountCreate = {
    billing_details?: PaymentMethodCreateBillingDetails;
    us_bank_account: UsBankAccountDetails;
    /**
     * Saves the payment method for future payments.
     */
    setup_future_usage?: SetupFutureUsage | null;
    /**
     * Whether the payment method is offered to the customer at checkout and on invoice payment pages. Defaults to `limited`.
     */
    allow_redisplay?: PaymentMethodAllowRedisplay;
};
export type UsBankAccountDetails = {
    account_number: string;
    routing_number: string;
    account_type: "checking" | "savings";
    /**
     * Whether the account belongs to a person or a business. Defaults to `individual`.
     */
    account_holder_type?: "individual" | "company";
};
export type PaymentMethodApplePayCreate = {
    billing_details?: PaymentMethodCreateBillingDetails;
    apple_pay: ApplePayDetails;
};
export type ApplePayDetails = {
    payment_data: ApplePayPaymentData;
};
export type ApplePayPaymentData = {
    version: "EC_v1";
    data: string;
    signature: string;
    header: {
        ephemeralPublicKey: string;
        publicKeyHash: string;
        transactionId: string;
        applicationData?: string;
    };
};
export type PaymentError = {
    /**
     * The object's type.
     */
    object: "error";
    /**
     * Details about the error.
     */
    error: {
        type: "payment_error";
        /**
         * `true` for a live request, `false` for a sandbox request, or `null` if the request wasn't authenticated as a merchant.
         */
        live: boolean | null;
        code: null;
        /**
         * Why the payment was declined, as a [decline code](/api/decline-codes).
         */
        decline_code: PaymentDeclineCode | null;
        /**
         * The decline code from the payment network.
         */
        network_decline_code: string | null;
        /**
         * A message about the error, written for developers.
         */
        message: string;
        /**
         * A message about the error that's safe to show to the customer.
         */
        customer_message: string | null;
        /**
         * The request parameter the error relates to.
         */
        param: string | null;
        /**
         * The declined payment.
         */
        payment: Payment | null;
    };
};
export type PaymentFilters = {
    /**
     * Filter by the payment's amount.
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the amount received.
     */
    amount_received?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the amount refunded.
     */
    amount_refunded?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the payment's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the payment's customer.
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by whether the payment is disputed.
     */
    disputed?:
        | boolean
        | {
              eq?: boolean;
              not_eq?: boolean;
              in?: boolean[];
              not_in?: boolean[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: boolean;
                  not_eq?: boolean;
                  in?: boolean[];
                  not_in?: boolean[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the payment's invoice.
     */
    invoice?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the payment's checkout session.
     */
    session?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the payment's status.
     */
    status?:
        | PaymentStatus
        | {
              eq?: PaymentStatus;
              not_eq?: PaymentStatus;
              in?: PaymentStatus[];
              not_in?: PaymentStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: PaymentStatus;
                  not_eq?: PaymentStatus;
                  in?: PaymentStatus[];
                  not_in?: PaymentStatus[];
                  exists?: boolean;
              }[];
          };
};
export type PriceRecurringInput = {
    interval: RecurringInterval;
    /**
     * The number of intervals in each billing period. For example, `interval: month` with `interval_count: 3` bills every three months. Defaults to 1. A billing period can be at most three years.
     * @min 1
     * @default 1
     */
    interval_count?: number;
};
export type PriceFilters = {
    /**
     * Filter by the price's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the price's product ID.
     */
    product?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the price's active status.
     */
    active?: BooleanFilter;
    /**
     * Filter by the price's amount.
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the price's name.
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
};
export type ProductFilters = {
    /**
     * Filter by the product's ID.
     */
    id?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the product's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the product's name.
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the product's SKU.
     */
    sku?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the product's description.
     */
    description?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the product's active status.
     */
    active?: BooleanFilter;
};
export type RefundFilters = {
    /**
     * Filter by the refund's creation date.
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the refund's amount.
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the payment being refunded.
     */
    payment?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the payment method used to make the payment.
     */
    payment_method?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the refund's status.
     */
    status?:
        | RefundStatus
        | {
              eq?: RefundStatus;
              not_eq?: RefundStatus;
              in?: RefundStatus[];
              not_in?: RefundStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: RefundStatus;
                  not_eq?: RefundStatus;
                  in?: RefundStatus[];
                  not_in?: RefundStatus[];
                  exists?: boolean;
              }[];
          };
};
export type MandateCustomerAcceptanceInput =
    | {
          /**
           * The customer accepted on your website or app.
           */
          type: "online";
          /**
           * When the customer authorized the debits. Defaults to now.
           * @min -8640000000000000
           * @max 8640000000000000
           */
          accepted_at?: number;
          /**
           * The customer's IP address when they authorized the debits.
           */
          ip_address: string;
          /**
           * The customer's browser user agent when they authorized the debits.
           */
          user_agent: string;
      }
    | {
          /**
           * You collected the authorization another way, such as in writing.
           */
          type: "offline";
          /**
           * When the customer authorized the debits. Defaults to now.
           * @min -8640000000000000
           * @max 8640000000000000
           */
          accepted_at?: number;
      };
export type MandateFilters = {
    /**
     * Filter by the bank account the mandate authorizes debits from.
     */
    payment_method?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the customer the bank account belongs to.
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the mandate's status.
     */
    status?:
        | MandateStatus
        | {
              eq?: MandateStatus;
              not_eq?: MandateStatus;
              in?: MandateStatus[];
              not_in?: MandateStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: MandateStatus;
                  not_eq?: MandateStatus;
                  in?: MandateStatus[];
                  not_in?: MandateStatus[];
                  exists?: boolean;
              }[];
          };
};
export type ShippingRateExpand = Record<PropertyKey, never>;
export type ShippingRateFilters = {
    /**
     * Filter by the shipping rate's creation date
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the shipping rate's active status
     */
    active?: BooleanFilter;
    /**
     * Filter by the shipping rate's display name
     */
    display_name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the shipping rate's amount
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
};
export type SubscriptionExpand = {
    customer?: (boolean | CustomerExpand) | null;
    /**
     * Items are always included; expand their prices' products.
     */
    items?: {
        price?: (boolean | PriceExpand) | null;
    } | null;
    latest_invoice?: (boolean | InvoiceExpand) | null;
};
export type SubscriptionItemCreate = {
    /**
     * The recurring price to bill.
     */
    price: string;
    /**
     * The quantity to bill. Defaults to 1.
     * @min 1
     * @max 9999
     * @default 1
     */
    quantity?: number;
    metadata?: MetadataInput | null;
};
export type SubscriptionPaymentBehavior = "allow_incomplete" | "error_if_incomplete";
export type SubscriptionItemUpdate = {
    /**
     * The item to change. Omitted, a new item is added.
     */
    id?: string;
    /**
     * The recurring price to bill. Required for new items. Moving every item to another interval starts a new billing period at `proration_at`.
     */
    price?: string;
    /**
     * The quantity to bill.
     * @min 1
     * @max 9999
     */
    quantity?: number;
    /**
     * `true` removes the item.
     */
    deleted?: boolean;
    metadata?: MetadataInput | null;
};
export type SubscriptionChangeApplyAt = "now" | "period_end";
export type SubscriptionProrationBehavior = "always_invoice" | "none";
export type UpcomingInvoice = {
    /**
     * The object's type.
     */
    object: "upcoming_invoice";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * The customer who will be billed.
     */
    customer: string;
    /**
     * The subscription renewing.
     */
    subscription: string;
    billing_reason: InvoiceBillingReason;
    collection_method: InvoiceCollectionMethod;
    /**
     * The subscription's payment method. When null, the customer's `default_payment_method` is charged.
     */
    default_payment_method: string | null;
    /**
     * For invoices collected with `send_invoice`, the number of days the customer will have to pay.
     */
    days_until_due: number | null;
    period: UpcomingInvoicePeriod;
    /**
     * When the invoice is expected to be charged, as a Unix timestamp in milliseconds. Null for `send_invoice` invoices.
     */
    next_attempt_at: number | null;
    /**
     * Where the period's order ships.
     */
    shipping_details: ShippingDetails | null;
    /**
     * The taxes applied to each line.
     */
    default_taxes: {
        /**
         * The tax rate as a percentage.
         * @min 0
         * @max 100
         */
        percentage: number;
        /**
         * The tax's name, such as "CA Sales Tax".
         */
        display_name: string;
    }[];
    /**
     * The lines the renewal will bill.
     */
    line_items: UpcomingInvoiceLineItem[];
    /**
     * The amount before taxes.
     */
    subtotal: number;
    /**
     * The estimated total of all taxes.
     */
    tax_total: number;
    /**
     * The estimated total of the renewal invoice.
     */
    total: number;
    /**
     * How much of the customer's balance, after any `proration` credit, the renewal would apply. Negative when the customer owes.
     */
    balance_applied: number;
    /**
     * What the renewal would bill: `total` less `balance_applied`.
     */
    amount_billed: number;
    /**
     * What switching to `items` would credit and charge immediately. Null without `items`, or when the change waits for the renewal. The other fields preview the renewal after the change.
     */
    proration: UpcomingInvoiceProration | null;
};
export type UpcomingInvoicePeriod = {
    /**
     * Start of the billed period, as a Unix timestamp in milliseconds.
     */
    start: number;
    /**
     * End of the billed period, as a Unix timestamp in milliseconds.
     */
    end: number;
};
export type UpcomingInvoiceLineItem = {
    type: LineItemType;
    /**
     * The quantity billed.
     */
    quantity: number;
    /**
     * The name of a line without a product.
     */
    name: string | null;
    /**
     * The line's description.
     */
    description: string | null;
    /**
     * The unit amount in cents.
     */
    unit_amount: number;
    /**
     * The catalog price the line bills, if any.
     */
    price: string | null;
    /**
     * The product the line bills, if any.
     */
    product: string | null;
    /**
     * The taxes the line will be charged.
     */
    taxes: {
        /**
         * The tax rate as a percentage.
         * @min 0
         * @max 100
         */
        percentage: number;
        /**
         * The tax's name, such as "CA Sales Tax".
         */
        display_name: string;
    }[];
    /**
     * The amount of each of the line's `taxes`.
     */
    tax_amounts: TaxAmount[];
    /**
     * The line amount in cents before taxes.
     */
    subtotal: number;
    /**
     * The line amount in cents with taxes.
     */
    total: number;
    period: UpcomingInvoicePeriod;
    /**
     * The subscription item the line bills, if any.
     */
    subscription_item: string | null;
};
export type UpcomingInvoiceProration = {
    /**
     * When the change is prorated from, as a Unix timestamp in milliseconds. Updating with this `proration_at` charges what the preview shows.
     */
    proration_at: number;
    /**
     * The unused time a credit note would credit, per invoice line.
     */
    credit_lines: {
        /**
         * The invoice credited.
         */
        invoice: string;
        /**
         * The line credited.
         */
        line_item: string;
        /**
         * What the credit is for.
         */
        description: string;
        period: UpcomingInvoicePeriod;
        /**
         * The amount before tax, in cents.
         */
        subtotal: number;
        /**
         * The tax, in cents.
         */
        tax_total: number;
        /**
         * The amount with tax, in cents.
         */
        total: number;
    }[];
    /**
     * What the plan-change invoice would charge.
     */
    charge_lines: {
        /**
         * The price charged.
         */
        price: string | null;
        /**
         * The quantity charged.
         */
        quantity: number;
        /**
         * What's charged.
         */
        description: string | null;
        period: UpcomingInvoicePeriod;
        /**
         * The amount before tax, in cents.
         */
        subtotal: number;
        /**
         * The tax, in cents.
         */
        tax_total: number;
        /**
         * The amount with tax, in cents.
         */
        total: number;
    }[];
    /**
     * The total credited, with tax.
     */
    credit_total: number;
    /**
     * The total charged, with tax.
     */
    charge_total: number;
    /**
     * How much of the customer's balance, including this change's credit, the plan-change invoice would apply. Negative when the customer owes.
     */
    balance_applied: number;
    /**
     * What the plan-change invoice would bill now: `charge_total` less `balance_applied`.
     */
    amount_billed: number;
};
export type SubscriptionFilters = {
    /**
     * Filter by the subscription's creation date
     */
    created_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by the subscribed customer's ID
     */
    customer?:
        | string
        | {
              eq?: string;
              not_eq?: string;
              in?: string[];
              not_in?: string[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: string;
                  not_eq?: string;
                  in?: string[];
                  not_in?: string[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the subscription's status
     */
    status?:
        | SubscriptionStatus
        | {
              eq?: SubscriptionStatus;
              not_eq?: SubscriptionStatus;
              in?: SubscriptionStatus[];
              not_in?: SubscriptionStatus[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: SubscriptionStatus;
                  not_eq?: SubscriptionStatus;
                  in?: SubscriptionStatus[];
                  not_in?: SubscriptionStatus[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by when the subscription next renews
     */
    next_renewal_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by when the subscription's trial ends
     */
    trial_end_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by when the subscription was canceled
     */
    canceled_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by when the canceled subscription ended
     */
    ended_at?:
        | number
        | TimestampFilter
        | {
              or: TimestampFilter[];
          };
    /**
     * Filter by why the subscription was canceled
     */
    cancellation_reason?:
        | SubscriptionCancellationReason
        | {
              eq?: SubscriptionCancellationReason;
              not_eq?: SubscriptionCancellationReason;
              in?: SubscriptionCancellationReason[];
              not_in?: SubscriptionCancellationReason[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: SubscriptionCancellationReason;
                  not_eq?: SubscriptionCancellationReason;
                  in?: SubscriptionCancellationReason[];
                  not_in?: SubscriptionCancellationReason[];
                  exists?: boolean;
              }[];
          };
    /**
     * Filter by the customer's reason for canceling
     */
    cancellation_feedback?:
        | SubscriptionCancellationFeedback
        | {
              eq?: SubscriptionCancellationFeedback;
              not_eq?: SubscriptionCancellationFeedback;
              in?: SubscriptionCancellationFeedback[];
              not_in?: SubscriptionCancellationFeedback[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: SubscriptionCancellationFeedback;
                  not_eq?: SubscriptionCancellationFeedback;
                  in?: SubscriptionCancellationFeedback[];
                  not_in?: SubscriptionCancellationFeedback[];
                  exists?: boolean;
              }[];
          };
};
export type SubscriptionCancellationDetailsInput = {
    feedback?: SubscriptionCancellationFeedback | null;
    /**
     * The customer's comment on why they're canceling.
     */
    comment?: string | null;
};
export type BillingPortalSessionFlowInput = {
    /**
     * `change_plan` opens the portal to confirm a plan change.
     */
    type: "change_plan";
    /**
     * The customer's subscription to change.
     */
    subscription: string;
    /**
     * The recurring price to switch to, which can be any of your recurring prices. Defaults to the current one.
     */
    price?: string;
    /**
     * The quantity to switch to. Defaults to the current one.
     * @min 1
     * @max 100000
     */
    quantity?: number;
    /**
     * How a change that takes effect now is billed. Defaults to `always_invoice`, or `none` for a downgrade when your billing portal applies downgrades without credit.
     */
    proration_behavior?: SubscriptionProrationBehavior;
    /**
     * When the change takes effect. Defaults to `now` for an upgrade and to your billing portal setting for a downgrade. A trialing subscription always changes now.
     */
    apply_at?: SubscriptionChangeApplyAt;
};
export type BillingPortalSession = {
    /**
     * The object's type.
     */
    object: "billing_portal_session";
    /**
     * `true` if the object is live, or `false` if it's in a sandbox.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * When the object was created, in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The customer the session signs in.
     */
    customer: string;
    /**
     * The subscription the portal opens to.
     */
    subscription: string | null;
    /**
     * The page the portal links back to.
     */
    return_url: string | null;
    /**
     * The change the portal opens to, if any.
     */
    flow: BillingPortalSessionFlow | null;
    /**
     * The link that signs the customer in to the portal. It works once, until `expires_at`.
     */
    url: string;
    /**
     * When `url` expires if unused, as a Unix timestamp in milliseconds.
     */
    expires_at: number;
};
export type BillingPortalSessionFlow = {
    /**
     * `change_plan` opens the portal to confirm a plan change.
     */
    type: "change_plan";
    /**
     * The subscription to change.
     */
    subscription: string;
    /**
     * The price to switch to, or `null` to keep the current one.
     */
    price: string | null;
    /**
     * The quantity to switch to, or `null` to keep the current one.
     */
    quantity: number | null;
    /**
     * How a change that takes effect now is billed, or `null` for the default.
     */
    proration_behavior: SubscriptionProrationBehavior | null;
    /**
     * When the change takes effect, or `null` for the default.
     */
    apply_at: SubscriptionChangeApplyAt | null;
};

export type CheckoutSessionDiscountCodeApplyParams = {
    expand?: CheckoutSessionExpand;
} & {
    /**
     * The discount code to apply.
     */
    code: string;
};
export type CheckoutSessionDiscountCodeRemoveParams = {
    expand?: CheckoutSessionExpand;
};
export type CheckoutSessionGetParams = {
    expand?: CheckoutSessionExpand;
};
export type CheckoutSessionUpdateParams = {
    expand?: CheckoutSessionExpand;
} & {
    /**
     * Whether the customer can enter discount codes.
     */
    allow_discount_codes?: boolean;
    /**
     * What the customer is buying, replacing the current line items. Include an existing line item's `id` to keep or change it.
     */
    line_items?: {
        /**
         * The ID of an existing line item to keep or change. Omit it to add a line item.
         */
        id?: string;
        /**
         * The ID of the [price](/api/prices) to use for this line item. Exactly one of `price` or `price_data` is required.
         */
        price?: string | null;
        price_data?: LineItemPriceData | null;
        /**
         * The quantity of the line item. Required for a new line item.
         */
        quantity?: number | null;
        /**
         * Discounts or discount codes for this line item only.
         */
        discounts?: DiscountInput[] | null;
    }[];
    /**
     * Discounts or discount codes for the whole session, replacing the current ones.
     */
    discounts?: (
        | {
              /**
               * The ID of the discount to apply.
               */
              discount: string;
          }
        | {
              /**
               * A discount code to apply. Case insensitive.
               */
              code: string;
          }
    )[];
    /**
     * The session's customer.
     */
    customer?: string;
    /**
     * The customer's contact details.
     */
    customer_details?: {
        /**
         * The customer's email address.
         */
        email?: string | null;
        /**
         * The customer's full name or business name.
         */
        name?: string | null;
        /**
         * The customer's phone number.
         */
        phone?: string | null;
    };
    /**
     * The name, phone and address the order ships to.
     */
    shipping_details?: {
        name?: string | null;
        phone?: string | null;
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        };
    } | null;
    shipping_address_collection?: ShippingAddressCollectionInput | null;
    billing_details_collection?: BillingDetailsCollectionInput | null;
    /**
     * Whether checkout collects the customer's phone number. Sessions that collect a shipping address ask for it there and save it as the shipping phone too.
     */
    phone_number_collection?: boolean;
    /**
     * The billing name and address.
     */
    billing_details?: {
        name?: string | null;
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        };
    } | null;
    /**
     * The shipping options the customer can choose from, replacing the current ones. The first one is selected.
     */
    shipping_options?:
        | (
              | string
              | {
                    /**
                     * The shipping rate's name, shown to customers.
                     */
                    display_name: string;
                    /**
                     * The shipping cost, in cents.
                     * @min 0
                     * @max 2147483647
                     */
                    amount: number;
                    /**
                     * How long delivery is estimated to take.
                     */
                    delivery_estimate?: {
                        maximum?: {
                            unit: DeliveryEstimateUnit;
                            value: number;
                        } | null;
                        minimum?: {
                            unit: DeliveryEstimateUnit;
                            value: number;
                        } | null;
                    } | null;
                    metadata?: MetadataInput | null;
                }
          )[]
        | null;
    /**
     * The shipping rate of the option the customer chose, or `null` to clear the choice.
     */
    shipping_rate?: string | null;
    /**
     * Dual pricing on a one-off invoice's session that accepts bank payments. Card payments pay `total` plus `rate`, and bank payments pay `total`.
     */
    dual_pricing?: {
        /**
         * The percentage card payments add, such as `3` for 3%.
         */
        rate: number;
    } | null;
    /**
     * Your own [key-value data](/api/metadata) on the object.
     */
    metadata?: MetadataInput | null;
};
export type CheckoutSessionListParams = {
    expand?: CheckoutSessionExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | CheckoutSessionFilters
        | {
              or: CheckoutSessionFilters[];
          }
        | {
              and: (
                  | CheckoutSessionFilters
                  | {
                        or: CheckoutSessionFilters[];
                    }
              )[];
          };
};
export type CheckoutSessionCreateParams = {
    expand?: CheckoutSessionExpand;
} & {
    /**
     * Whether the customer can enter discount codes. Not allowed with `invoice`.
     * @default false
     */
    allow_discount_codes?: boolean;
    /**
     * What the customer is buying.
     */
    line_items?:
        | {
              /**
               * The ID of the [price](/api/prices) to use for this line item. Exactly one of `price` or `price_data` is required.
               */
              price?: string | null;
              price_data?: LineItemPriceData | null;
              /**
               * The quantity of the line item.
               * @max 9999.9999
               */
              quantity: number;
              /**
               * Discounts or discount codes for this line item only.
               */
              discounts?: DiscountInput[] | null;
          }[]
        | null;
    /**
     * Discounts or discount codes for the whole session. Not allowed with `invoice`.
     */
    discounts?: DiscountInput[];
    /**
     * The session's customer. Without one, Bias creates a customer from `customer_details` when the session completes.
     */
    customer?: string;
    /**
     * The customer's contact details.
     */
    customer_details?: {
        email?: string | null;
        name?: string | null;
        phone?: string | null;
    };
    /**
     * The name, phone and address the order ships to.
     */
    shipping_details?: {
        name?: string | null;
        phone?: string | null;
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        };
    } | null;
    shipping_address_collection?: ShippingAddressCollectionInput | null;
    billing_details_collection?: BillingDetailsCollectionInput | null;
    /**
     * Whether checkout collects the customer's phone number. Sessions that collect a shipping address ask for it there and save it as the shipping phone too.
     */
    phone_number_collection?: boolean;
    /**
     * The shipping options the customer can choose from, as [shipping rate](/api/shipping-rates) IDs or new shipping rates. The first one is selected.
     */
    shipping_options?:
        | (
              | string
              | {
                    /**
                     * The shipping rate's name, shown to customers.
                     */
                    display_name: string;
                    /**
                     * The shipping cost, in cents.
                     * @min 0
                     * @max 2147483647
                     */
                    amount: number;
                    /**
                     * How long delivery is estimated to take.
                     */
                    delivery_estimate?: {
                        maximum?: {
                            unit: DeliveryEstimateUnit;
                            value: number;
                        } | null;
                        minimum?: {
                            unit: DeliveryEstimateUnit;
                            value: number;
                        } | null;
                    } | null;
                    metadata?: MetadataInput | null;
                }
          )[]
        | null;
    /**
     * The invoice the session pays.
     */
    invoice?: string;
    /**
     * Dual pricing on a one-off invoice's session that accepts bank payments. Card payments pay `total` plus `rate`, and bank payments pay `total`. Defaults to the rate in your invoice settings, and `null` turns it off.
     */
    dual_pricing?: {
        /**
         * The percentage card payments add, such as `3` for 3%.
         */
        rate: number;
    } | null;
    metadata?: MetadataInput | null;
    /**
     * @default payment
     */
    mode?: SessionMode;
    /**
     * The payment method types the customer can pay with. Defaults to the ones enabled in your settings.
     */
    payment_method_types?: ("card" | "us_bank_account" | "apple_pay")[];
    /**
     * @default auto
     */
    submit_label?: SessionSubmitLabel;
    /**
     * Where Bias Checkout sends the customer after the session completes.
     */
    success_url?: string | null;
    /**
     * Settings for the subscription a `subscription` mode session creates.
     */
    subscription_data?: {
        /**
         * Metadata for the subscription the session creates.
         */
        metadata?: MetadataInput | null;
        /**
         * The days of free trial the subscription starts with, from when the session completes. One-time prices are still charged at checkout.
         * @min 1
         * @max 730
         */
        trial_period_days?: number;
    };
    /**
     * In `setup` mode, a subscription whose payment method the saved one replaces. The session's customer defaults to the subscription's, and an unpaid invoice is charged to the new payment method.
     */
    subscription?: string;
};
export type CheckoutSessionExpireParams = Record<PropertyKey, never>;
export type CreditNoteCreateParams = {
    expand?: CreditNoteExpand;
} & {
    /**
     * The invoice this credit note credits.
     */
    invoice: string;
    /**
     * The line items for this credit note.
     */
    line_items: CreditNoteLineItemCreate[];
    /**
     * Why the credit note is issued. Defaults to `other`.
     */
    reason?: CreditNoteReason;
    /**
     * The part to refund to the invoice's payments, newest first. Any part that can't be refunded becomes credit.
     * @min 0
     */
    refund_amount?: number;
    /**
     * The part to add to the customer's balance.
     * @min 0
     */
    credit_amount?: number;
    /**
     * The part settled outside Bias.
     * @min 0
     */
    out_of_band_amount?: number;
    /**
     * The taxes applied to line items without their own.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * A memo shown in the credit note email.
     */
    memo?: string | null;
    metadata?: MetadataInput | null;
};
export type CreditNoteListParams = {
    expand?: CreditNoteExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | CreditNoteFilters
        | {
              or: CreditNoteFilters[];
          }
        | {
              and: (
                  | CreditNoteFilters
                  | {
                        or: CreditNoteFilters[];
                    }
              )[];
          };
};
export type CreditNoteGetParams = {
    expand?: CreditNoteExpand;
};
export type CreditNoteUpdateParams = {
    expand?: CreditNoteExpand;
} & {
    /**
     * The line items for this credit note. Replaces all existing line items.
     */
    line_items?: CreditNoteLineItemCreate[];
    /**
     * The taxes applied to line items without their own.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * A memo shown in the credit note email.
     */
    memo?: string | null;
    metadata?: MetadataInput | null;
};
export type CreditNoteVoidParams = Record<PropertyKey, never>;
export type CustomerBalanceTransactionCreateParams = {
    expand?: CustomerBalanceTransactionExpand;
} & {
    /**
     * The customer whose balance to change.
     */
    customer: string;
    /**
     * The change in cents: positive adds credit, negative adds an amount the customer owes.
     */
    amount: number;
    /**
     * An internal note.
     */
    description?: string | null;
    metadata?: MetadataInput | null;
};
export type CustomerBalanceTransactionListParams = {
    expand?: CustomerBalanceTransactionExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | CustomerBalanceTransactionFilters
        | {
              or: CustomerBalanceTransactionFilters[];
          }
        | {
              and: (
                  | CustomerBalanceTransactionFilters
                  | {
                        or: CustomerBalanceTransactionFilters[];
                    }
              )[];
          };
};
export type CustomerBalanceTransactionGetParams = {
    expand?: CustomerBalanceTransactionExpand;
};
export type CustomerBalanceTransactionUpdateParams = {
    expand?: CustomerBalanceTransactionExpand;
} & {
    /**
     * An internal note.
     */
    description?: string | null;
    metadata?: MetadataInput | null;
};
export type CustomerCreateParams = {
    /**
     * The customer's full name or business name.
     */
    name?: string | null;
    /**
     * The customer's email address.
     */
    email?: string | null;
    /**
     * The customer's phone number.
     */
    phone?: string | null;
    /**
     * The customer's saved shipping recipient and address.
     */
    shipping_details?: ShippingDetailsInput | null;
    /**
     * The payment method charged for the customer's invoices and subscriptions that don't set their own `default_payment_method`. An unattached payment method is attached to the customer.
     */
    default_payment_method?: string | null;
    metadata?: MetadataInput | null;
};
export type CustomerListParams = {
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | CustomerFilters
        | {
              or: CustomerFilters[];
          }
        | {
              and: (
                  | CustomerFilters
                  | {
                        or: CustomerFilters[];
                    }
              )[];
          };
};
export type CustomerDeleteParams = Record<PropertyKey, never>;
export type CustomerGetParams = Record<PropertyKey, never>;
export type CustomerUpdateParams = {
    /**
     * The customer's full name or business name.
     */
    name?: string | null;
    /**
     * The customer's email address.
     */
    email?: string | null;
    /**
     * The customer's phone number.
     */
    phone?: string | null;
    /**
     * The customer's saved shipping recipient and address.
     */
    shipping_details?: ShippingDetailsInput | null;
    /**
     * The payment method charged for the customer's invoices and subscriptions that don't set their own `default_payment_method`. An unattached payment method is attached to the customer.
     */
    default_payment_method?: string | null;
    metadata?: MetadataInput | null;
};
export type AppliedDiscountGetParams = {
    expand?: AppliedDiscountExpand;
};
export type AppliedDiscountListParams = {
    expand?: AppliedDiscountExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | AppliedDiscountFilters
        | {
              or: AppliedDiscountFilters[];
          }
        | {
              and: (
                  | AppliedDiscountFilters
                  | {
                        or: AppliedDiscountFilters[];
                    }
              )[];
          };
};
export type DiscountCreateParams = {
    expand?: DiscountExpand;
} & {
    /**
     * The discount's name as shown to customers.
     */
    name: string;
    /**
     * The code customers enter to redeem the discount. Case insensitive.
     */
    code?: string | null;
    /**
     * Whether customers can redeem the code.
     * @default true
     */
    active?: boolean;
    /**
     * The amount off, in cents.
     */
    amount_off?: number | null;
    /**
     * The percentage off, such as `15` for 15%.
     */
    percent_off?: number | null;
    /**
     * When the code expires, in milliseconds since the Unix epoch.
     */
    expires_at?: number | null;
    /**
     * How many times the code can be redeemed.
     */
    max_redemptions?: number | null;
    /**
     * The smallest order, before discounts, the code applies to, in cents.
     */
    minimum_amount?: number | null;
    /**
     * Whether the code works only on a customer's first purchase.
     * @default false
     */
    first_purchase_only?: boolean;
    /**
     * Whether each customer can redeem the code only once.
     * @default false
     */
    once_per_customer?: boolean;
    /**
     * The IDs of the products the discount applies to. Without them, it applies to all products.
     */
    applies_to?: string[] | null;
    metadata?: MetadataInput | null;
};
export type DiscountListParams = {
    expand?: DiscountExpand;
    ending_before?: string;
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    filters?:
        | DiscountFilters
        | {
              or: DiscountFilters[];
          }
        | {
              and: (
                  | DiscountFilters
                  | {
                        or: DiscountFilters[];
                    }
              )[];
          };
};
export type DiscountDeleteParams = Record<PropertyKey, never>;
export type DiscountGetParams = {
    expand?: DiscountExpand;
};
export type DiscountUpdateParams = {
    expand?: DiscountExpand;
} & {
    /**
     * The discount's name as shown to customers.
     */
    name?: string;
    /**
     * Whether customers can redeem the code.
     */
    active?: boolean;
    metadata?: MetadataInput | null;
};
export type DisputeGetParams = {
    expand?: DisputeExpand;
};
export type DisputeUpdateParams = {
    expand?: DisputeExpand;
} & {
    /**
     * @example [object Object]
     */
    evidence?: {
        /**
         * Activity logs showing the customer accessed or downloaded the digital product or service.
         */
        access_activity_log?: string | null;
        /**
         * The customer's billing address.
         */
        billing_address?: string | null;
        /**
         * Your cancellation policy, as shown to the customer.
         */
        cancellation_policy?: string | null;
        /**
         * How and when the customer was shown your cancellation policy.
         */
        cancellation_policy_disclosure?: string | null;
        /**
         * Why the customer's subscription wasn't canceled.
         */
        cancellation_rebuttal?: string | null;
        /**
         * Communication with the customer, such as emails showing they received or used the product.
         */
        customer_communication?: string | null;
        /**
         * The customer's email.
         */
        customer_email?: string | null;
        /**
         * The customer's name.
         */
        customer_name?: string | null;
        /**
         * The customer's IP address at purchase.
         */
        customer_purchase_ip?: string | null;
        /**
         * A document or contract the customer signed.
         */
        customer_signature?: string | null;
        /**
         * A document identifying the earlier charge, such as a receipt or shipping label.
         */
        duplicate_charge_documentation?: string | null;
        /**
         * How the disputed charge differs from the earlier one.
         */
        duplicate_charge_explanation?: string | null;
        /**
         * The earlier payment the disputed charge appears to duplicate.
         */
        duplicate_payment?: string | null;
        /**
         * The kind of product or service sold.
         */
        product_category?:
            | (("physical" | "digital" | "offline_service" | "event" | "booking") | string)
            | null;
        /**
         * The product or service sold.
         */
        product_description?: string | null;
        /**
         * The receipt sent to the customer.
         */
        receipt?: string | null;
        /**
         * Your refund policy, as shown to the customer.
         */
        refund_policy?: string | null;
        /**
         * How and when the customer was shown your refund policy.
         */
        refund_policy_disclosure?: string | null;
        /**
         * Why the customer isn't owed a refund.
         */
        refund_refusal_explanation?: string | null;
        /**
         * Your terms and conditions, as shown to the customer.
         */
        terms_and_conditions?: string | null;
        /**
         * When the customer received or started receiving the service.
         */
        service_date?: string | null;
        /**
         * Proof the service was provided, such as a signed contract or work order.
         */
        service_documentation?: string | null;
        /**
         * The address the product was shipped to.
         */
        shipping_address?: string | null;
        /**
         * The carriers that shipped the product, separated by commas.
         */
        shipping_carrier?: string | null;
        /**
         * When the product shipped.
         */
        shipping_date?: string | null;
        /**
         * Proof the product shipped to the customer's address, such as a shipping label.
         */
        shipping_documentation?: string | null;
        /**
         * The shipment's tracking numbers, separated by commas.
         */
        shipping_tracking_number?: string | null;
        /**
         * Any other evidence.
         */
        uncategorized_file?: string | null;
        /**
         * Any other evidence, as text.
         */
        uncategorized_text?: string | null;
        /**
         * Why you should win the dispute.
         */
        win_reason?: (("withdrawn" | "refunded" | "not_fraudulent") | string) | null;
    };
    metadata?: MetadataInput | null;
    /**
     * Whether to submit the evidence to the cardholder's bank. Submitted evidence can't be changed.
     * @default false
     */
    submit?: boolean;
    /**
     * Whether to accept the loss instead of contesting the dispute. It can be changed while the dispute is `needs_response` or `under_review`.
     */
    loss_accepted?: boolean;
};
export type DisputeListParams = {
    expand?: DisputeExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | DisputeFilters
        | {
              or: DisputeFilters[];
          }
        | {
              and: (
                  | DisputeFilters
                  | {
                        or: DisputeFilters[];
                    }
              )[];
          };
};
export type EventGetParams = {
    expand?: EventExpand;
};
export type EventListParams = {
    expand?: EventExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Streams matching events as they're created, as newline-separated event objects.
     */
    stream?: boolean;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | EventFilters
        | {
              or: EventFilters[];
          }
        | {
              and: (
                  | EventFilters
                  | {
                        or: EventFilters[];
                    }
              )[];
          };
};
export type FileGetParams = {
    expand?: FileExpand;
};
export type FileUpdateParams = {
    /**
     * The name of the file.
     */
    name?: string;
};
export type FileListParams = {
    expand?: FileExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | FileFilters
        | {
              or: FileFilters[];
          }
        | {
              and: (
                  | FileFilters
                  | {
                        or: FileFilters[];
                    }
              )[];
          };
};
export type FileCreateParams = {
    /**
     * The file to upload, as binary data.
     */
    file: (typeof window.File)["prototype"];
    /**
     * The file's intended use.
     */
    purpose: FilePurpose;
};
export type FileViewParams = Record<PropertyKey, never>;
export type InvoiceCreateParams = {
    expand?: InvoiceExpand;
} & {
    /**
     * The customer to bill.
     */
    customer: string;
    /**
     * The billing address for this invoice.
     */
    billing_address?: {
        /**
         * The first line of the address.
         */
        line1?: string | null;
        /**
         * The second line of the address, such as a unit or floor.
         */
        line2?: string | null;
        /**
         * The city.
         */
        city?: string | null;
        /**
         * The state or province.
         */
        state?: string | null;
        /**
         * The postal or ZIP code.
         */
        postal_code?: string | null;
        /**
         * The country.
         */
        country?: CountryCode | null;
    } | null;
    /**
     * Shipping details for this invoice.
     */
    shipping_details?: {
        /**
         * Recipient's name for shipping.
         */
        name?: string | null;
        /**
         * Recipient's phone number for shipping.
         */
        phone?: string | null;
        /**
         * The shipping address for this invoice.
         */
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        } | null;
    } | null;
    /**
     * The line items for this invoice.
     */
    line_items: {
        /**
         * The ID of the [price](/api/prices) to use for this line item. Exactly one of `price` or `price_data` is required.
         */
        price?: string | null;
        price_data?: LineItemPriceData | null;
        /**
         * The quantity of the line item.
         * @max 9999.9999
         */
        quantity: number;
        /**
         * The line's description.
         */
        description?: string | null;
        /**
         * The discounts or discount codes to apply to the line.
         */
        discounts?: DiscountInput[] | null;
        /**
         * The line's taxes. Defaults to the invoice's `default_taxes`.
         */
        taxes?: {
            /**
             * @min 0
             * @max 100
             */
            percentage: number;
            display_name: string;
        }[];
    }[];
    /**
     * The discounts or discount codes to apply to this invoice.
     */
    discounts?: DiscountInput[];
    /**
     * The due date for this invoice as a Unix timestamp in milliseconds.
     */
    due_at?: number | null;
    /**
     * The number of days after finalization that the invoice is due.
     */
    days_until_due?: number | null;
    /**
     * How the invoice is paid. Defaults to `send_invoice`.
     */
    collection_method?: InvoiceCollectionMethod;
    /**
     * The saved payment method charged when the invoice is collected automatically. When null, the customer's `default_payment_method` is charged.
     */
    default_payment_method?: string | null;
    metadata?: MetadataInput | null;
    /**
     * The IDs of files to attach to this invoice.
     */
    attachments?: string[] | null;
    /**
     * A memo displayed on the invoice.
     */
    memo?: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer?: string | null;
    /**
     * Label-value pairs displayed on the invoice.
     */
    custom_fields?: {
        [key: string]: any;
    } | null;
    /**
     * The taxes applied to line items without their own.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
};
export type InvoiceListParams = {
    expand?: InvoiceExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | InvoiceFilters
        | {
              or: InvoiceFilters[];
          }
        | {
              and: (
                  | InvoiceFilters
                  | {
                        or: InvoiceFilters[];
                    }
              )[];
          };
};
export type InvoiceDeleteParams = Record<PropertyKey, never>;
export type InvoiceGetParams = {
    expand?: InvoiceExpand;
};
export type InvoiceUpdateParams = {
    expand?: InvoiceExpand;
} & {
    /**
     * The ID of the customer for this invoice.
     */
    customer?: string;
    /**
     * The billing address for this invoice.
     */
    billing_address?: {
        /**
         * The first line of the address.
         */
        line1?: string | null;
        /**
         * The second line of the address, such as a unit or floor.
         */
        line2?: string | null;
        /**
         * The city.
         */
        city?: string | null;
        /**
         * The state or province.
         */
        state?: string | null;
        /**
         * The postal or ZIP code.
         */
        postal_code?: string | null;
        /**
         * The country.
         */
        country?: CountryCode | null;
    } | null;
    /**
     * Shipping details for this invoice.
     */
    shipping_details?: {
        /**
         * Recipient's name for shipping.
         */
        name?: string | null;
        /**
         * Recipient's phone number for shipping.
         */
        phone?: string | null;
        /**
         * The shipping address for this invoice.
         */
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        } | null;
    } | null;
    /**
     * The line items for this invoice. Replaces all existing line items.
     */
    line_items?: {
        /**
         * The ID of the [price](/api/prices) to use for this line item. Exactly one of `price` or `price_data` is required.
         */
        price?: string | null;
        price_data?: LineItemPriceData | null;
        /**
         * The quantity of the line item.
         * @max 9999.9999
         */
        quantity: number;
        /**
         * The line's description.
         */
        description?: string | null;
        /**
         * The discounts or discount codes to apply to the line.
         */
        discounts?: DiscountInput[] | null;
        /**
         * The line's taxes. Defaults to the invoice's `default_taxes`.
         */
        taxes?: {
            /**
             * @min 0
             * @max 100
             */
            percentage: number;
            display_name: string;
        }[];
        /**
         * The existing line item this one replaces.
         */
        id?: string;
    }[];
    /**
     * The discounts or discount codes to apply to this invoice. Replaces the existing discounts.
     */
    discounts?: DiscountInput[];
    /**
     * The due date for this invoice as a Unix timestamp in milliseconds.
     */
    due_at?: number | null;
    /**
     * The number of days after finalization that the invoice is due.
     */
    days_until_due?: number | null;
    collection_method?: InvoiceCollectionMethod;
    /**
     * The saved payment method charged when the invoice is collected automatically. When null, the customer's `default_payment_method` is charged. Setting it on an open `charge_automatically` invoice charges it immediately.
     */
    default_payment_method?: string | null;
    metadata?: MetadataInput | null;
    /**
     * The IDs of files to attach to this invoice. Replaces all existing attachments.
     */
    attachments?: string[] | null;
    /**
     * A memo displayed on the invoice.
     */
    memo?: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer?: string | null;
    /**
     * Label-value pairs displayed on the invoice.
     */
    custom_fields?: {
        [key: string]: any;
    } | null;
    /**
     * The taxes applied to line items without their own.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
};
export type InvoiceFinalizeParams = Record<PropertyKey, never>;
export type InvoiceMarkPaidParams = Record<PropertyKey, never>;
export type InvoiceMarkUncollectibleParams = Record<PropertyKey, never>;
export type InvoicePdfParams = Record<PropertyKey, never>;
export type InvoiceReceiptParams = Record<PropertyKey, never>;
export type InvoiceSendParams = {
    /**
     * The email address to send the invoice to. Defaults to the customer's email.
     */
    email?: string | null;
};
export type InvoiceVoidParams = Record<PropertyKey, never>;
export type PaymentMethodGetParams = {
    /**
     * Related objects to [expand](/api/expansion) in the response.
     */
    expand?: {
        customer?: (boolean | CustomerExpand) | null;
    };
};
export type PaymentMethodUpdateParams = {
    /**
     * Related objects to [expand](/api/expansion) in the response.
     */
    expand?: {
        customer?: (boolean | CustomerExpand) | null;
    };
} & {
    /**
     * Billing details for the payment method.
     */
    billing_details?: {
        /**
         * The billing address.
         */
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address, such as a unit or floor.
             */
            line2?: string | null;
            /**
             * The city.
             */
            city?: string | null;
            /**
             * The state or province.
             */
            state?: string | null;
            /**
             * The postal or ZIP code.
             */
            postal_code?: string | null;
            /**
             * The country.
             */
            country?: CountryCode | null;
        };
        /**
         * The billing name.
         */
        name?: string | null;
        /**
         * The billing email address.
         */
        email?: string | null;
    };
    /**
     * The customer the payment method belongs to.
     */
    customer?: string | null;
    allow_redisplay?: PaymentMethodAllowRedisplay;
};
export type PaymentMethodListParams = {
    /**
     * Related objects to [expand](/api/expansion) in the response.
     */
    expand?: {
        customer?: (boolean | CustomerExpand) | null;
    };
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | PaymentMethodFilters
        | {
              or: PaymentMethodFilters[];
          }
        | {
              and: (
                  | PaymentMethodFilters
                  | {
                        or: PaymentMethodFilters[];
                    }
              )[];
          };
};
export type PaymentMethodDeactivateParams = Record<PropertyKey, never>;
export type PaymentCreateParams = {
    expand?: PaymentExpand;
} & {
    /**
     * The amount to charge, in cents. With `invoice`, it's the invoice's remaining balance and can be omitted.
     * @min 0
     */
    amount?: number;
    /**
     * When to capture the payment.
     * @default automatic
     */
    capture_method?: "automatic" | "manual";
    /**
     * The payment's customer.
     */
    customer?: string | null;
    /**
     * What the payment is for.
     */
    description?: string | null;
    /**
     * The invoice the payment pays.
     */
    invoice?: string | null;
    /**
     * Your own [key-value data](/api/metadata) on the object.
     */
    metadata?: MetadataInput | null;
    /**
     * The customer's authorization for future debits, recorded as a [mandate](/api/mandates). Required when saving a bank account with `setup_future_usage`, and accepted only then.
     */
    mandate_data?: {
        /**
         * Proof that the customer authorized the debits.
         */
        customer_acceptance:
            | {
                  /**
                   * The customer accepted on a website or app.
                   */
                  type: "online";
                  /**
                   * When the customer authorized the debits. Defaults to now.
                   * @min -8640000000000000
                   * @max 8640000000000000
                   */
                  accepted_at?: number;
                  /**
                   * The customer's IP address when they authorized the debits. Required.
                   */
                  ip_address?: string;
                  /**
                   * The customer's browser user agent when they authorized the debits. Required.
                   */
                  user_agent?: string;
              }
            | {
                  /**
                   * You collected the authorization another way, such as in writing.
                   */
                  type: "offline";
                  /**
                   * When the customer authorized the debits. Defaults to now.
                   * @min -8640000000000000
                   * @max 8640000000000000
                   */
                  accepted_at?: number;
              };
        /**
         * The authorization the customer agreed to. Defaults to Bias's standard ACH authorization.
         */
        authorization_text?: string;
    };
    /**
     * Whether the customer is absent, such as for a renewal or a delayed charge. Requires a saved payment method, and `true` requires one saved with `setup_future_usage: off_session`. Defaults to `true` for a saved payment method, unless it was saved with `on_session`.
     */
    off_session?: boolean;
    /**
     * Whether the payment is one in a series charged on a fixed schedule, such as your own subscription renewals. Charges made as needed aren't recurring. Requires `off_session: true`.
     * @default false
     */
    recurring?: boolean;
    /**
     * The payment method to charge: a saved payment method's ID, or new payment method details.
     */
    payment_method: string | PaymentMethodCreate;
    /**
     * Overrides your default statement descriptor. It should start with your business name or domain, in printable ASCII without `<`, `>`, `\`, `'`, `"` or `*`.
     */
    statement_descriptor?: string | null;
};
export type PaymentListParams = {
    expand?: PaymentExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | PaymentFilters
        | {
              or: PaymentFilters[];
          }
        | {
              and: (
                  | PaymentFilters
                  | {
                        or: PaymentFilters[];
                    }
              )[];
          };
};
export type PaymentGetParams = {
    expand?: PaymentExpand;
};
export type PaymentUpdateParams = {
    expand?: PaymentExpand;
} & {
    metadata?: MetadataInput | null;
};
export type PaymentCaptureParams = Record<PropertyKey, never>;
export type PaymentCancelParams = Record<PropertyKey, never>;
export type PriceCreateParams = {
    expand?: PriceExpand;
} & {
    /**
     * The ID of the product the price is for.
     */
    product: string;
    /**
     * Whether the price can be used for new purchases.
     */
    active?: boolean | null;
    /**
     * An internal name for the price.
     */
    name?: string | null;
    /**
     * The amount in cents.
     * @min 0
     * @max 2147483647
     */
    amount: number;
    /**
     * `one_time` for a single purchase, or `recurring` for a subscription. Defaults to `recurring` when `recurring` is set, and `one_time` otherwise.
     */
    type?: "one_time" | "recurring";
    /**
     * The billing period. Required for `recurring` prices.
     */
    recurring?: PriceRecurringInput | null;
    metadata?: MetadataInput | null;
};
export type PriceListParams = {
    expand?: PriceExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | PriceFilters
        | {
              or: PriceFilters[];
          }
        | {
              and: (
                  | PriceFilters
                  | {
                        or: PriceFilters[];
                    }
              )[];
          };
};
export type PriceGetParams = {
    expand?: PriceExpand;
};
export type PriceUpdateParams = {
    expand?: PriceExpand;
} & {
    /**
     * Whether the price can be used for new purchases.
     */
    active?: boolean;
    /**
     * An internal name for the price.
     */
    name?: string | null;
    metadata?: MetadataInput | null;
};
export type ProductCreateParams = {
    expand?: ProductExpand;
} & {
    /**
     * The product's name.
     */
    name: string;
    /**
     * The product's description.
     */
    description?: string | null;
    /**
     * The product's stock keeping unit (SKU).
     */
    sku?: string | null;
    attributes?: ProductAttributes;
    /**
     * Whether the product can be used for new purchases.
     */
    active?: boolean | null;
    /**
     * The IDs of `product_image` files to show for the product.
     */
    images?: string[] | null;
    metadata?: MetadataInput | null;
};
export type ProductListParams = {
    expand?: ProductExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | ProductFilters
        | {
              or: ProductFilters[];
          }
        | {
              and: (
                  | ProductFilters
                  | {
                        or: ProductFilters[];
                    }
              )[];
          };
};
export type ProductDeleteParams = Record<PropertyKey, never>;
export type ProductGetParams = {
    expand?: ProductExpand;
};
export type ProductUpdateParams = {
    expand?: ProductExpand;
} & {
    /**
     * The product's name.
     */
    name?: string;
    /**
     * The product's description.
     */
    description?: string | null;
    /**
     * The product's stock keeping unit (SKU).
     */
    sku?: string | null;
    /**
     * The product's attributes, replacing the existing ones.
     */
    attributes?: ProductAttributes;
    /**
     * Whether the product can be used for new purchases.
     */
    active?: boolean;
    /**
     * The ID of one of the product's active prices to make its `default_price`.
     */
    default_price?: string | null;
    /**
     * The IDs of `product_image` files to show for the product.
     */
    images?: string[] | null;
    metadata?: MetadataInput | null;
};
export type RefundGetParams = {
    expand?: RefundExpand;
};
export type RefundListParams = {
    expand?: RefundExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | RefundFilters
        | {
              or: RefundFilters[];
          }
        | {
              and: (
                  | RefundFilters
                  | {
                        or: RefundFilters[];
                    }
              )[];
          };
};
export type RefundCreateParams = {
    expand?: RefundExpand;
} & {
    /**
     * The `succeeded` payment to refund.
     */
    payment: string;
    /**
     * The amount to refund, in cents, up to what's left to refund. Defaults to all of it.
     */
    amount?: number;
};
export type RequestGetParams = {
    expand?: RequestExpand;
};
export type MandateCreateParams = {
    /**
     * The saved bank account the customer authorized debits from.
     */
    payment_method: string;
    customer_acceptance: MandateCustomerAcceptanceInput;
    /**
     * The authorization the customer agreed to, exactly as they saw it. It should state that debits can recur, how amounts and dates are set, and how to revoke it.
     */
    authorization_text: string;
};
export type MandateListParams = {
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | MandateFilters
        | {
              or: MandateFilters[];
          }
        | {
              and: (
                  | MandateFilters
                  | {
                        or: MandateFilters[];
                    }
              )[];
          };
};
export type MandateGetParams = Record<PropertyKey, never>;
export type MandateRevokeParams = Record<PropertyKey, never>;
export type ShippingRateCreateParams = {
    expand?: ShippingRateExpand;
} & {
    /**
     * The shipping rate's name, shown to customers.
     */
    display_name: string;
    /**
     * The shipping cost, in cents.
     * @min 0
     * @max 2147483647
     */
    amount: number;
    /**
     * How long delivery is estimated to take.
     */
    delivery_estimate?: {
        maximum?: {
            unit: DeliveryEstimateUnit;
            value: number;
        } | null;
        minimum?: {
            unit: DeliveryEstimateUnit;
            value: number;
        } | null;
    } | null;
    metadata?: MetadataInput | null;
};
export type ShippingRateListParams = {
    expand?: ShippingRateExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | ShippingRateFilters
        | {
              or: ShippingRateFilters[];
          }
        | {
              and: (
                  | ShippingRateFilters
                  | {
                        or: ShippingRateFilters[];
                    }
              )[];
          };
};
export type ShippingRateGetParams = {
    expand?: ShippingRateExpand;
};
export type ShippingRateUpdateParams = {
    expand?: ShippingRateExpand;
} & {
    /**
     * Whether the shipping rate can be set on a subscription.
     */
    active?: boolean;
    /**
     * The shipping rate's name, shown to customers.
     */
    display_name?: string;
    /**
     * How long delivery is estimated to take.
     */
    delivery_estimate?: {
        maximum?: {
            unit: DeliveryEstimateUnit;
            value: number;
        } | null;
        minimum?: {
            unit: DeliveryEstimateUnit;
            value: number;
        } | null;
    } | null;
    metadata?: MetadataInput | null;
};
export type SubscriptionCreateParams = {
    expand?: SubscriptionExpand;
} & {
    /**
     * The customer to subscribe.
     */
    customer: string;
    /**
     * The prices to bill each period, all on the same interval.
     */
    items: SubscriptionItemCreate[];
    /**
     * The saved payment method charged for renewals. When null, the customer's `default_payment_method` is charged. An unattached payment method is attached to the customer.
     */
    default_payment_method?: string | null;
    /**
     * How each invoice is paid. Defaults to `charge_automatically`.
     * @default charge_automatically
     */
    collection_method?: InvoiceCollectionMethod;
    /**
     * Whether the customer is absent for the first charge. Defaults to `false`, which starts the recurring agreement renewals refer to. With `true`, the first invoice is charged like a renewal, which requires the customer's earlier agreement to be charged with this payment method.
     */
    off_session?: boolean;
    /**
     * What happens if the first invoice's charge is declined.
     */
    payment_behavior?: SubscriptionPaymentBehavior;
    /**
     * For `send_invoice` subscriptions, the number of days the customer has to pay each invoice. Defaults to 30.
     */
    days_until_due?: number | null;
    /**
     * The taxes applied to each invoice.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * Starts the subscription with a free trial of this many days.
     * @min 1
     * @max 730
     */
    trial_period_days?: number;
    /**
     * Starts the subscription with a free trial that ends at this Unix timestamp in milliseconds. Billing periods are counted from the trial end.
     * @min -8640000000000000
     * @max 8639904182400000
     */
    trial_end_at?: number;
    /**
     * Cancels the subscription at this Unix timestamp in milliseconds, or with `period_end`, at the end of the first period. Unused time isn't credited.
     */
    cancel_at?: ("period_end" | number) | null;
    /**
     * Where each period's order is shipped.
     */
    shipping_details?: ShippingDetailsInput | null;
    /**
     * The shipping rate to charge each period, at its amount when the subscription is created.
     */
    shipping_rate?: string | null;
    metadata?: MetadataInput | null;
};
export type SubscriptionListParams = {
    expand?: SubscriptionExpand;
    /**
     * The ID of the object to list before, for [pagination](/api/pagination).
     */
    ending_before?: string;
    /**
     * The ID of the object to list after, for [pagination](/api/pagination).
     */
    starting_after?: string;
    /**
     * The maximum number of objects to return, from 1 to 1000. Defaults to 50.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * [Filters](/api/filtering) for the list, combined with `and` and `or`.
     */
    filters?:
        | SubscriptionFilters
        | {
              or: SubscriptionFilters[];
          }
        | {
              and: (
                  | SubscriptionFilters
                  | {
                        or: SubscriptionFilters[];
                    }
              )[];
          };
};
export type SubscriptionUpcomingInvoiceParams = {
    /**
     * Item changes to preview, in the same shape as an update.
     */
    items?: SubscriptionItemUpdate[];
    /**
     * When a change to `items` takes effect. Defaults to `now`.
     */
    apply_at?: SubscriptionChangeApplyAt;
    /**
     * How changing `items` mid-period is billed. Defaults to `always_invoice`.
     */
    proration_behavior?: SubscriptionProrationBehavior;
    /**
     * When the change is prorated from, as a Unix timestamp in milliseconds. Defaults to now.
     * @min -8640000000000000
     * @max 8640000000000000
     */
    proration_at?: number;
};
export type SubscriptionGetParams = {
    expand?: SubscriptionExpand;
};
export type SubscriptionUpdateParams = {
    expand?: SubscriptionExpand;
} & {
    /**
     * Items to add, change or remove.
     */
    items?: SubscriptionItemUpdate[];
    apply_at?: SubscriptionChangeApplyAt;
    proration_behavior?: SubscriptionProrationBehavior;
    /**
     * When the change is prorated from, as a Unix timestamp in milliseconds. Defaults to now. The `proration_at` from an upcoming invoice preview made in the last 30 minutes charges what the preview showed.
     * @min -8640000000000000
     * @max 8640000000000000
     */
    proration_at?: number;
    /**
     * What happens if the charge for a change to `items` is declined.
     */
    payment_behavior?: SubscriptionPaymentBehavior;
    /**
     * `null` cancels the scheduled change. Changing `items` also cancels or replaces it.
     */
    pending_change?: null;
    /**
     * The saved payment method charged for renewals. When null, the customer's `default_payment_method` is charged.
     */
    default_payment_method?: string | null;
    /**
     * How future invoices are paid.
     */
    collection_method?: InvoiceCollectionMethod;
    /**
     * For `send_invoice` subscriptions, the number of days the customer has to pay each invoice.
     */
    days_until_due?: number | null;
    /**
     * The taxes applied to each invoice.
     */
    default_taxes?: {
        /**
         * @min 0
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * For a trialing subscription, when the trial ends, as a Unix timestamp in milliseconds. `now` ends the trial and starts the first paid period immediately.
     */
    trial_end_at?: "now" | number;
    /**
     * Cancels the subscription at this Unix timestamp in milliseconds, or with `period_end`, at the end of the current period. Unused time isn't credited. `null` removes a scheduled cancellation.
     */
    cancel_at?: ("period_end" | number) | null;
    /**
     * The customer's reason for canceling.
     */
    cancellation_details?: SubscriptionCancellationDetailsInput;
    /**
     * Where each period's order is shipped.
     */
    shipping_details?: ShippingDetailsInput | null;
    /**
     * The shipping rate to charge from the next renewal, at its current amount. `null` stops charging shipping.
     */
    shipping_rate?: string | null;
    metadata?: MetadataInput | null;
};
export type SubscriptionCancelParams = {
    expand?: SubscriptionExpand;
} & {
    /**
     * Credits the unused time on the current period with a credit note. Defaults to `false`.
     */
    prorate?: boolean;
    /**
     * What happens to the credit `prorate` issues for the unused time. `keep` (the default) adds it to the customer's balance, and `refund` refunds what's left of it to the period's payments.
     */
    unused_credit?: "keep" | "refund";
    /**
     * Why the customer canceled.
     */
    cancellation_details?: SubscriptionCancellationDetailsInput;
};
export type SubscriptionPauseParams = {
    expand?: SubscriptionExpand;
} & {
    /**
     * When the subscription resumes on its own, as a Unix timestamp in milliseconds. Without it, the subscription stays paused until it's resumed.
     */
    resumes_at?: number | null;
};
export type SubscriptionResumeParams = {
    expand?: SubscriptionExpand;
};
export type BillingPortalSessionCreateParams = {
    /**
     * The customer to sign in.
     */
    customer: string;
    /**
     * The subscription the portal opens to. Defaults to `flow.subscription`.
     */
    subscription?: string;
    /**
     * The page the portal links back to.
     */
    return_url?: string | null;
    flow?: BillingPortalSessionFlowInput;
};
import { resource } from "./resource";
import type { InstanceConfig, RequestConfig, Exact } from "./types";
import type { Expanded } from "./expands";
export const resources = (config: InstanceConfig) => ({
    checkoutSessions: {
        discountCode: {
            apply: (
                id: string,
                params: CheckoutSessionDiscountCodeApplyParams,
                requestConfig?: RequestConfig,
            ): Promise<
                | CheckoutSession
                | InvalidRequestError
                | InvalidRequestError
                | InvalidRequestError
                | RateLimitError
                | ServerError
            > =>
                resource({
                    path: "/v1/checkout_sessions/{id}/discount_code",
                    method: "POST",
                    contentType: "application/json",
                    params: {
                        path: ["id"],
                        query: ["expand"],
                        body: ["code"],
                    },
                    config,
                })(
                    {
                        id,
                    },
                    params,
                    requestConfig,
                ),
            remove: (
                id: string,
                discount: string,
                params?: CheckoutSessionDiscountCodeRemoveParams,
                requestConfig?: RequestConfig,
            ): Promise<
                | CheckoutSession
                | InvalidRequestError
                | InvalidRequestError
                | InvalidRequestError
                | RateLimitError
                | ServerError
            > =>
                resource({
                    path: "/v1/checkout_sessions/{id}/discount_code/{discount}",
                    method: "DELETE",
                    params: {
                        path: ["id", "discount"],
                        query: ["expand"],
                        body: [],
                    },
                    config,
                })(
                    {
                        id,
                        discount,
                    },
                    params,
                    requestConfig,
                ),
        },
        get: <P extends CheckoutSessionGetParams>(
            id: string,
            params?: Exact<P, CheckoutSessionGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | CheckoutSession
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<CheckoutSession, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: CheckoutSessionUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CheckoutSession
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [
                        "allow_discount_codes",
                        "line_items",
                        "discounts",
                        "customer",
                        "customer_details",
                        "shipping_details",
                        "shipping_address_collection",
                        "billing_details_collection",
                        "phone_number_collection",
                        "billing_details",
                        "shipping_options",
                        "shipping_rate",
                        "dual_pricing",
                        "metadata",
                    ],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends CheckoutSessionListParams>(
            params?: Exact<P, CheckoutSessionListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: CheckoutSession[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<CheckoutSession, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        create: (
            params?: CheckoutSessionCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CheckoutSession
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "allow_discount_codes",
                        "line_items",
                        "discounts",
                        "customer",
                        "customer_details",
                        "shipping_details",
                        "shipping_address_collection",
                        "billing_details_collection",
                        "phone_number_collection",
                        "shipping_options",
                        "invoice",
                        "dual_pricing",
                        "metadata",
                        "mode",
                        "payment_method_types",
                        "submit_label",
                        "success_url",
                        "subscription_data",
                        "subscription",
                    ],
                },
                config,
            })({}, params, requestConfig),
        expire: (
            id: string,
            params?: CheckoutSessionExpireParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CheckoutSession
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions/{id}/expire",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    creditNotes: {
        create: (
            params: CreditNoteCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CreditNote
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/credit_notes",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "invoice",
                        "line_items",
                        "reason",
                        "refund_amount",
                        "credit_amount",
                        "out_of_band_amount",
                        "default_taxes",
                        "memo",
                        "metadata",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends CreditNoteListParams>(
            params?: Exact<P, CreditNoteListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: CreditNote[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<CreditNote, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/credit_notes",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: <P extends CreditNoteGetParams>(
            id: string,
            params?: Exact<P, CreditNoteGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | CreditNote
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<CreditNote, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/credit_notes/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: CreditNoteUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CreditNote
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/credit_notes/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["line_items", "default_taxes", "memo", "metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        void: (
            id: string,
            params?: CreditNoteVoidParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CreditNote
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/credit_notes/{id}/void",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    customerBalanceTransactions: {
        create: (
            params: CustomerBalanceTransactionCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CustomerBalanceTransaction
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customer_balance_transactions",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: ["customer", "amount", "description", "metadata"],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends CustomerBalanceTransactionListParams>(
            params?: Exact<P, CustomerBalanceTransactionListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: CustomerBalanceTransaction[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<CustomerBalanceTransaction, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/customer_balance_transactions",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: <P extends CustomerBalanceTransactionGetParams>(
            id: string,
            params?: Exact<P, CustomerBalanceTransactionGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | CustomerBalanceTransaction
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<CustomerBalanceTransaction, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/customer_balance_transactions/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: CustomerBalanceTransactionUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | CustomerBalanceTransaction
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customer_balance_transactions/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["description", "metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    customers: {
        create: (
            params?: CustomerCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Customer
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customers",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: [],
                    body: [
                        "name",
                        "email",
                        "phone",
                        "shipping_details",
                        "default_payment_method",
                        "metadata",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: (
            params?: CustomerListParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  /**
                   * The object's type.
                   */
                  object: "list";
                  /**
                   * Whether there are more objects beyond this page.
                   */
                  has_more: boolean;
                  /**
                   * The objects on this page.
                   */
                  items: Customer[];
              }
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customers",
                method: "GET",
                params: {
                    path: [],
                    query: ["ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        delete: (
            id: string,
            params?: CustomerDeleteParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  object: "customer";
                  id: string;
                  /**
                   * @default true
                   */
                  deleted: true;
              }
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customers/{id}",
                method: "DELETE",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        get: (
            id: string,
            params?: CustomerGetParams,
            requestConfig?: RequestConfig,
        ): Promise<
            Customer | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
        > =>
            resource({
                path: "/v1/customers/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: CustomerUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Customer
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/customers/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: [],
                    body: [
                        "name",
                        "email",
                        "phone",
                        "shipping_details",
                        "default_payment_method",
                        "metadata",
                    ],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    appliedDiscounts: {
        get: <P extends AppliedDiscountGetParams>(
            id: string,
            params?: Exact<P, AppliedDiscountGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | AppliedDiscount
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<AppliedDiscount, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/applied_discounts/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends AppliedDiscountListParams>(
            params?: Exact<P, AppliedDiscountListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: AppliedDiscount[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<AppliedDiscount, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/applied_discounts",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
    },
    discounts: {
        create: (
            params: DiscountCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Discount
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/discounts",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "name",
                        "code",
                        "active",
                        "amount_off",
                        "percent_off",
                        "expires_at",
                        "max_redemptions",
                        "minimum_amount",
                        "first_purchase_only",
                        "once_per_customer",
                        "applies_to",
                        "metadata",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends DiscountListParams>(
            params?: Exact<P, DiscountListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Discount[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Discount, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/discounts",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        delete: (
            id: string,
            params?: DiscountDeleteParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  object: "discount";
                  id: string;
                  /**
                   * @default true
                   */
                  deleted: true;
              }
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/discounts/{id}",
                method: "DELETE",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        get: <P extends DiscountGetParams>(
            id: string,
            params?: Exact<P, DiscountGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | Discount
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<Discount, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/discounts/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: DiscountUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Discount
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/discounts/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["name", "active", "metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    disputes: {
        get: <P extends DisputeGetParams>(
            id: string,
            params?: Exact<P, DisputeGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | Dispute
                      | InvalidRequestError
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<Dispute, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/disputes/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: DisputeUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Dispute
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/disputes/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["evidence", "metadata", "submit", "loss_accepted"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends DisputeListParams>(
            params?: Exact<P, DisputeListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Dispute[];
                        }
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Dispute, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/disputes",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
    },
    events: {
        get: <P extends EventGetParams>(
            id: string,
            params?: Exact<P, EventGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Event | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Event, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/events/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends EventListParams>(
            params?: Exact<P, EventListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            P extends {
                stream: true;
            }
                ?
                      | AsyncGenerator<Expanded<Event, P["expand"]>>
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Event, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/events",
                method: "GET",
                params: {
                    path: [],
                    query: [
                        "expand",
                        "ending_before",
                        "starting_after",
                        "limit",
                        "stream",
                        "filters",
                    ],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
    },
    files: {
        get: <P extends FileGetParams>(
            id: string,
            params?: Exact<P, FileGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? File | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<File, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/files/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: FileUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | File
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/files/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: [],
                    body: ["name"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends FileListParams>(
            params?: Exact<P, FileListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: File[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<File, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/files",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        create: (
            params: FileCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | File
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/files",
                method: "POST",
                contentType: "multipart/form-data",
                params: {
                    path: [],
                    query: [],
                    body: ["file", "purpose"],
                },
                config,
            })({}, params, requestConfig),
        view: (
            id: string,
            params?: FileViewParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | (typeof window.File)["prototype"]
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/files/{id}/view",
                method: "GET",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    invoices: {
        create: (
            params: InvoiceCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "customer",
                        "billing_address",
                        "shipping_details",
                        "line_items",
                        "discounts",
                        "due_at",
                        "days_until_due",
                        "collection_method",
                        "default_payment_method",
                        "metadata",
                        "attachments",
                        "memo",
                        "footer",
                        "custom_fields",
                        "default_taxes",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends InvoiceListParams>(
            params?: Exact<P, InvoiceListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Invoice[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Invoice, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/invoices",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        delete: (
            id: string,
            params?: InvoiceDeleteParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  object: "invoice";
                  id: string;
                  /**
                   * @default true
                   */
                  deleted: true;
              }
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}",
                method: "DELETE",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        get: <P extends InvoiceGetParams>(
            id: string,
            params?: Exact<P, InvoiceGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Invoice | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Invoice, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: InvoiceUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [
                        "customer",
                        "billing_address",
                        "shipping_details",
                        "line_items",
                        "discounts",
                        "due_at",
                        "days_until_due",
                        "collection_method",
                        "default_payment_method",
                        "metadata",
                        "attachments",
                        "memo",
                        "footer",
                        "custom_fields",
                        "default_taxes",
                    ],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        finalize: (
            id: string,
            params?: InvoiceFinalizeParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/finalize",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        markPaid: (
            id: string,
            params?: InvoiceMarkPaidParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/mark_paid",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        markUncollectible: (
            id: string,
            params?: InvoiceMarkUncollectibleParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/mark_uncollectible",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        pdf: (
            id: string,
            params?: InvoicePdfParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | (typeof window.File)["prototype"]
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/pdf",
                method: "GET",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        receipt: (
            id: string,
            params?: InvoiceReceiptParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | (typeof window.File)["prototype"]
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/receipt",
                method: "GET",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        send: (
            id: string,
            params?: InvoiceSendParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/send",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: [],
                    body: ["email"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        void: (
            id: string,
            params?: InvoiceVoidParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Invoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/invoices/{id}/void",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    paymentMethods: {
        get: <P extends PaymentMethodGetParams>(
            id: string,
            params?: Exact<P, PaymentMethodGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | PaymentMethod
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<PaymentMethod, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/payment_methods/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: PaymentMethodUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | PaymentMethod
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/payment_methods/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["billing_details", "customer", "allow_redisplay"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends PaymentMethodListParams>(
            params?: Exact<P, PaymentMethodListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: PaymentMethod[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<PaymentMethod, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/payment_methods",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        deactivate: (
            id: string,
            params?: PaymentMethodDeactivateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | PaymentMethod
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/payment_methods/{id}/deactivate",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    payments: {
        create: (
            params: PaymentCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Payment
            | (InvalidRequestError | PaymentError)
            | InvalidRequestError
            | (InvalidRequestError | IdempotencyError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/payments",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "amount",
                        "capture_method",
                        "customer",
                        "description",
                        "invoice",
                        "metadata",
                        "mandate_data",
                        "off_session",
                        "recurring",
                        "payment_method",
                        "statement_descriptor",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends PaymentListParams>(
            params?: Exact<P, PaymentListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Payment[];
                        }
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Payment, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/payments",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: <P extends PaymentGetParams>(
            id: string,
            params?: Exact<P, PaymentGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Payment | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Payment, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/payments/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: PaymentUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Payment
            | InvalidRequestError
            | InvalidRequestError
            | (InvalidRequestError | IdempotencyError)
            | ServerError
        > =>
            resource({
                path: "/v1/payments/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        capture: (
            id: string,
            params?: PaymentCaptureParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Payment
            | (InvalidRequestError | PaymentError)
            | InvalidRequestError
            | (InvalidRequestError | IdempotencyError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/payments/{id}/capture",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        cancel: (
            id: string,
            params?: PaymentCancelParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Payment
            | (InvalidRequestError | PaymentError)
            | InvalidRequestError
            | (InvalidRequestError | IdempotencyError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/payments/{id}/cancel",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    prices: {
        create: (
            params: PriceCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Price
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/prices",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: ["product", "active", "name", "amount", "type", "recurring", "metadata"],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends PriceListParams>(
            params?: Exact<P, PriceListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Price[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Price, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/prices",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: <P extends PriceGetParams>(
            id: string,
            params?: Exact<P, PriceGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Price | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Price, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/prices/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: PriceUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Price
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/prices/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["active", "name", "metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    products: {
        create: (
            params: ProductCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Product
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/products",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "name",
                        "description",
                        "sku",
                        "attributes",
                        "active",
                        "images",
                        "metadata",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends ProductListParams>(
            params?: Exact<P, ProductListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Product[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Product, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/products",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        delete: (
            id: string,
            params?: ProductDeleteParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  object: "product";
                  id: string;
                  /**
                   * @default true
                   */
                  deleted: true;
              }
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/products/{id}",
                method: "DELETE",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        get: <P extends ProductGetParams>(
            id: string,
            params?: Exact<P, ProductGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Product | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Product, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/products/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: ProductUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Product
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/products/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [
                        "name",
                        "description",
                        "sku",
                        "attributes",
                        "active",
                        "default_price",
                        "images",
                        "metadata",
                    ],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    refunds: {
        get: <P extends RefundGetParams>(
            id: string,
            params?: Exact<P, RefundGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Refund | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Refund, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/refunds/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        list: <P extends RefundListParams>(
            params?: Exact<P, RefundListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Refund[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Refund, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/refunds",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        create: (
            params: RefundCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Refund
            | (InvalidRequestError | PaymentError)
            | (InvalidRequestError | IdempotencyError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/refunds",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: ["payment", "amount"],
                },
                config,
            })({}, params, requestConfig),
    },
    requests: {
        get: <P extends RequestGetParams>(
            id: string,
            params?: Exact<P, RequestGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ? Request | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Request, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/requests/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    mandates: {
        create: (
            params: MandateCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Mandate
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/mandates",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: [],
                    body: ["payment_method", "customer_acceptance", "authorization_text"],
                },
                config,
            })({}, params, requestConfig),
        list: (
            params?: MandateListParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  /**
                   * The object's type.
                   */
                  object: "list";
                  /**
                   * Whether there are more objects beyond this page.
                   */
                  has_more: boolean;
                  /**
                   * The objects on this page.
                   */
                  items: Mandate[];
              }
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/mandates",
                method: "GET",
                params: {
                    path: [],
                    query: ["ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: (
            id: string,
            params?: MandateGetParams,
            requestConfig?: RequestConfig,
        ): Promise<
            Mandate | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
        > =>
            resource({
                path: "/v1/mandates/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        revoke: (
            id: string,
            params?: MandateRevokeParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Mandate
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/mandates/{id}/revoke",
                method: "POST",
                params: {
                    path: ["id"],
                    query: [],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    shippingRates: {
        create: (
            params: ShippingRateCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | ShippingRate
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/shipping_rates",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: ["display_name", "amount", "delivery_estimate", "metadata"],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends ShippingRateListParams>(
            params?: Exact<P, ShippingRateListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: ShippingRate[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<ShippingRate, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/shipping_rates",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        get: <P extends ShippingRateGetParams>(
            id: string,
            params?: Exact<P, ShippingRateGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | ShippingRate
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<ShippingRate, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/shipping_rates/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: ShippingRateUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | ShippingRate
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/shipping_rates/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["active", "display_name", "delivery_estimate", "metadata"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    subscriptions: {
        create: (
            params: SubscriptionCreateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Subscription
            | (InvalidRequestError | PaymentError)
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: [],
                    query: ["expand"],
                    body: [
                        "customer",
                        "items",
                        "default_payment_method",
                        "collection_method",
                        "off_session",
                        "payment_behavior",
                        "days_until_due",
                        "default_taxes",
                        "trial_period_days",
                        "trial_end_at",
                        "cancel_at",
                        "shipping_details",
                        "shipping_rate",
                        "metadata",
                    ],
                },
                config,
            })({}, params, requestConfig),
        list: <P extends SubscriptionListParams>(
            params?: Exact<P, SubscriptionListParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Subscription[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * The object's type.
                             */
                            object: "list";
                            /**
                             * Whether there are more objects beyond this page.
                             */
                            has_more: boolean;
                            /**
                             * The objects on this page.
                             */
                            items: Expanded<Subscription, P["expand"]>[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/subscriptions",
                method: "GET",
                params: {
                    path: [],
                    query: ["expand", "ending_before", "starting_after", "limit", "filters"],
                    body: [],
                },
                config,
            })({}, params, requestConfig),
        upcomingInvoice: (
            id: string,
            params?: SubscriptionUpcomingInvoiceParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | UpcomingInvoice
            | InvalidRequestError
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}/upcoming_invoice",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["items", "apply_at", "proration_behavior", "proration_at"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        get: <P extends SubscriptionGetParams>(
            id: string,
            params?: Exact<P, SubscriptionGetParams>,
            requestConfig?: RequestConfig,
        ): Promise<
            undefined extends P["expand"]
                ?
                      | Subscription
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | Expanded<Subscription, P["expand"]>
                      | InvalidRequestError
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}",
                method: "GET",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        update: (
            id: string,
            params?: SubscriptionUpdateParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Subscription
            | (InvalidRequestError | PaymentError)
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}",
                method: "PATCH",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [
                        "items",
                        "apply_at",
                        "proration_behavior",
                        "proration_at",
                        "payment_behavior",
                        "pending_change",
                        "default_payment_method",
                        "collection_method",
                        "days_until_due",
                        "default_taxes",
                        "trial_end_at",
                        "cancel_at",
                        "cancellation_details",
                        "shipping_details",
                        "shipping_rate",
                        "metadata",
                    ],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        cancel: (
            id: string,
            params?: SubscriptionCancelParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Subscription
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}/cancel",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["prorate", "unused_credit", "cancellation_details"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        pause: (
            id: string,
            params?: SubscriptionPauseParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Subscription
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}/pause",
                method: "POST",
                contentType: "application/json",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: ["resumes_at"],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
        resume: (
            id: string,
            params?: SubscriptionResumeParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | Subscription
            | InvalidRequestError
            | InvalidRequestError
            | (IdempotencyError | InvalidRequestError)
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/subscriptions/{id}/resume",
                method: "POST",
                params: {
                    path: ["id"],
                    query: ["expand"],
                    body: [],
                },
                config,
            })(
                {
                    id,
                },
                params,
                requestConfig,
            ),
    },
    billingPortal: {
        sessions: {
            create: (
                params: BillingPortalSessionCreateParams,
                requestConfig?: RequestConfig,
            ): Promise<
                | BillingPortalSession
                | InvalidRequestError
                | (IdempotencyError | InvalidRequestError)
                | RateLimitError
                | ServerError
            > =>
                resource({
                    path: "/v1/billing_portal/sessions",
                    method: "POST",
                    contentType: "application/json",
                    params: {
                        path: [],
                        query: [],
                        body: ["customer", "subscription", "return_url", "flow"],
                    },
                    config,
                })({}, params, requestConfig),
        },
    },
});
