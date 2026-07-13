export type Error =
    | ServerError
    | PaymentError
    | InvalidRequestError
    | IdempotencyError
    | RateLimitError;
export type List = {
    /**
     * Literal representing the object’s type.
     */
    object: "list";
    /**
     * Whether there are more items in the list
     */
    has_more: boolean;
    /**
     * An array containing the current page of list items
     */
    items: Record<string, unknown>[];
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
export type AddressAutocompleteSuggestion = {
    label: string;
    secondary_label: string;
    full_address: string;
    components: {
        country?: {
            name?: string;
            code?: string;
        };
        region?: {
            name?: string;
            code?: string;
        };
        postal_code?: string;
        district?: string;
        place?: string;
        locality?: string;
        address?: string;
    };
};
export type InvalidRequestError = {
    object: "error";
    error: {
        type: "invalid_request_error";
        live: boolean | null;
        code:
            | (
                  | "already_expired"
                  | "decryption_failed"
                  | "amount_exceeds_available"
                  | "amount_mismatch"
                  | "customer_mismatch"
                  | "invoice_mismatch"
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
                  | "session_payment_exists"
                  | "suspicious_request"
                  | "uncancelable_payment"
                  | "uncapturable_payment"
                  | "unrefundable_payment"
                  | "payment_method_unavailable"
                  | "url_invalid"
                  | "wrong_file_purpose"
              )
            | null;
        message: string;
        param: string | null;
    };
};
export type RateLimitError = {
    object: "error";
    error: {
        type: "rate_limit_error";
        live: boolean | null;
        code: null;
        message: string;
        param: null;
    };
};
export type ServerError = {
    object: "error";
    error: {
        type: "server_error";
        live: boolean | null;
        code: null;
        message: string;
        param: null;
    };
};
export type CheckoutSessionExpand = {
    payments?: boolean | PaymentExpand;
    customer?: boolean | CustomerExpand;
    invoice?: boolean | InvoiceExpand;
    line_items?: boolean | LineItemExpand;
    shipping_cost?: {
        shipping_rate?: boolean;
    } | null;
    shipping_options?: {
        shipping_rate?: boolean;
    } | null;
};
export type PaymentExpand = {
    customer?: boolean | CustomerExpand;
    dispute?: boolean | DisputeExpand;
    invoice?: boolean | InvoiceExpand;
    payment_method?:
        | boolean
        | {
              customer?: boolean | CustomerExpand;
          };
    session?: boolean | CheckoutSessionExpand;
};
export type CustomerExpand = Record<PropertyKey, never>;
export type DisputeExpand = {
    /**
     * Expands all evidence fields.
     */
    evidence?: boolean;
    payment?: boolean | PaymentExpand;
};
export type InvoiceExpand = {
    customer?: boolean | CustomerExpand;
    payments?: boolean | PaymentExpand;
    line_items?: boolean | LineItemExpand;
    attachments?: boolean | FileExpand;
    credit_notes?: boolean | CreditNoteExpand;
};
export type LineItemExpand = {
    product?: boolean | ProductExpand;
    price?: boolean | PriceExpand;
    discounts?: boolean | DiscountExpand;
};
export type ProductExpand = {
    images?: boolean | FileExpand;
    default_price?: boolean | PriceExpand;
    prices?: boolean | PriceExpand;
};
export type FileExpand = Record<PropertyKey, never>;
export type PriceExpand = {
    product?: boolean | ProductExpand;
};
export type DiscountExpand = {
    applies_to?: boolean | ProductExpand;
};
export type CreditNoteExpand = {
    invoice?: boolean | InvoiceExpand;
    line_items?: boolean;
};
export type CheckoutSession = {
    /**
     * Literal representing the object’s type.
     */
    object: "checkout_session";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The total of the checkout session in cents.
     */
    amount: number;
    /**
     * The amount collected from the customer in successful payments.
     */
    amount_collected: number;
    /**
     * Dual pricing settings for the checkout session. When present, card payments are charged above the session amount using this percentage, while non-card payment methods use the session amount as-is.
     */
    dual_pricing: {
        /**
         * The dual pricing rate as a percentage. For example, `3` represents 3%. This rate is applied only when the payment method type is `card`.
         */
        rate: number;
    } | null;
    /**
     * Information about the client that initiated the checkout session. Populated automatically from the client environment.
     */
    client_details: {
        /**
         * A unique fingerprint identifying the client device or browser.
         */
        fingerprint: string | null;
        /**
         * The IP address of the client that initiated the checkout session.
         */
        ip_address: string | null;
        /**
         * The type of device the client used to initiate the checkout session.
         */
        device_type: SessionDeviceType | null;
    } | null;
    /**
     * The client secret for the checkout session. Return this value to checkout elements to initialize the payment form.
     */
    client_secret: string;
    /**
     * Expandable. The customer associated with the checkout session.
     */
    customer: (string | Customer) | null;
    /**
     * The customer’s details entered in this session. When the session completes, the created customer will inherit these values.
     */
    customer_details: {
        /**
         * The customer‘s email address.
         */
        email: string | null;
        /**
         * The customer‘s full name or business name.
         */
        name: string | null;
        /**
         * The customer‘s phone number.
         */
        phone: string | null;
    };
    /**
     * The selected shipping rate and its amount.
     */
    shipping_cost: {
        shipping_rate: string | ShippingRate;
        amount_total: number;
    } | null;
    /**
     * The session’s delivery information.
     */
    shipping_details: {
        /**
         * The shipping recipient’s name.
         */
        name: string | null;
        /**
         * The shipping recipient’s phone number.
         */
        phone: string | null;
        /**
         * The shipping address.
         */
        address: Address;
    } | null;
    /**
     * The session’s billing information.
     */
    billing_details: {
        /**
         * The billing contact’s name.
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
         * The total cost for this shipping option, in cents.
         */
        shipping_amount: number;
        /**
         * Expandable. The shipping rate to use.
         */
        shipping_rate: string | ShippingRate;
    }[];
    /**
     * Expandable. The payments associated with the checkout session.
     */
    payments: (Payment[] | null) | null;
    /**
     * Expandable. The invoice this checkout session was created from.
     */
    invoice: (string | Invoice) | null;
    /**
     * The line items representing the products or services being purchased.
     */
    line_items: LineItem[] | null;
    metadata: Metadata;
    mode: SessionMode;
    /**
     * The payment method types accepted by this checkout session.
     */
    payment_method_types: ("card" | "us_bank_account")[];
    status: SessionStatus;
    submit_label: SessionSubmitLabel;
    /**
     * The URL to redirect the customer to after the checkout session is completed.
     */
    success_url: string | null;
};
export type SessionDeviceType = "mobile" | "desktop";
export type Customer = {
    /**
     * Literal representing the object’s type.
     */
    object: "customer";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the customer has been deleted.
     */
    deleted: boolean;
    /**
     * The customer‘s full name or business name.
     */
    name: string | null;
    /**
     * The customer‘s email address.
     */
    email: string | null;
    /**
     * The customer‘s phone number.
     */
    phone: string | null;
    /**
     * The external system record linked to this customer, if any.
     */
    external_sync: ExternalSync | null;
    metadata: Metadata;
};
export type ExternalSync = {
    provider: "quickbooks";
    external_id: string;
};
export type Metadata = {
    [key: string]: any;
};
export type ShippingRate = {
    /**
     * Literal representing the object’s type.
     */
    object: "shipping_rate";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the shipping rate has been deleted.
     */
    deleted: boolean;
    /**
     * Whether the shipping rate can be used for new purchases.
     */
    active: boolean;
    /**
     * The display name of the shipping rate, shown to customers.
     */
    display_name: string;
    /**
     * The amount to charge, in cents.
     */
    amount: number;
    /**
     * The estimated range for how long shipping will take.
     */
    delivery_estimate: {
        /**
         * The upper bound of the estimated range, inclusive.
         */
        maximum: {
            /**
             * A unit of time.
             */
            unit: DeliveryEstimateUnit;
            /**
             * Must be greater than 0.
             */
            value: number;
        } | null;
        /**
         * The lower bound of the estimated range, inclusive.
         */
        minimum: {
            /**
             * A unit of time.
             */
            unit: DeliveryEstimateUnit;
            /**
             * Must be greater than 0.
             */
            value: number;
        } | null;
    } | null;
    metadata: Metadata;
};
export type DeliveryEstimateUnit = "business_day" | "day" | "month" | "week";
export type Address = {
    /**
     * The first line of the address.
     */
    line1: string | null;
    /**
     * The second line of the address.
     */
    line2: string | null;
    /**
     * The city of the address.
     */
    city: string | null;
    /**
     * The state or province of the address.
     */
    state: string | null;
    /**
     * The postal or ZIP code of the address.
     */
    postal_code: string | null;
    /**
     * The country of the address.
     */
    country: CountryCode | null;
};
export type Payment = {
    /**
     * Literal representing the object’s type.
     */
    object: "payment";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The amount of the payment in cents.
     */
    amount: number;
    /**
     * The amount of the payment that is available to be captured.
     */
    amount_capturable: number;
    /**
     * The amount of the payment that has been received (captured).
     */
    amount_received: number;
    /**
     * The amount of the payment that has been refunded.
     */
    amount_refunded: number;
    /**
     * When to capture the payment.
     */
    capture_method: "automatic" | "manual";
    /**
     * Expandable. The customer associated with the payment.
     */
    customer: (string | Customer) | null;
    /**
     * A description of the payment’s purpose.
     */
    description: string | null;
    metadata: Metadata;
    /**
     * For `failed` payments. Contains information about the failure that occurred.
     */
    payment_error: {
        /**
         * The error message. This message can be shown to the customer.
         */
        message: string | null;
        /**
         * The parameter that caused the error.
         */
        param: string | null;
        /**
         * The decline code from the issuer.
         */
        code: PaymentDeclineCode | null;
        /**
         * The decline code from the payment network.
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
     * Literal representing the object’s type.
     */
    object: "payment_method";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Whether the payment method can be used for new payments. Has a value of `false` if the payment method has been deactivated or if it was created without `setup_future_usage`.
     */
    active: boolean;
    /**
     * Billing information for the payment method.
     */
    billing_details: {
        /**
         * The cardholder’s billing address.
         */
        address: {
            /**
             * The address city.
             */
            city: string | null;
            /**
             * The address country.
             */
            country: CountryCode | null;
            /**
             * The first line of the address.
             */
            line1: string | null;
            /**
             * The second line of the address (e.g. unit or floor number).
             */
            line2: string | null;
            /**
             * The address postal code.
             */
            postal_code: string | null;
            /**
             * The address state.
             */
            state: string | null;
        };
        /**
         * The cardholder’s name.
         */
        name: string | null;
        /**
         * The cardholder’s email address.
         */
        email: string | null;
        /**
         * The cardholder’s phone number.
         */
        phone: string | null;
    };
    /**
     * The payment method’s card details.
     */
    card: Card | null;
    /**
     * The payment method’s US bank account details.
     */
    us_bank_account: UsBankAccount | null;
    /**
     * The type of the payment method.
     */
    type: "card" | "us_bank_account";
    /**
     * Expandable. The customer this payment method is attached to.
     */
    customer: (string | Customer) | null;
};
export type Card = {
    /**
     * Literal representing the object’s type.
     */
    object: "card";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The first 6 to 8 digits of the card number
     */
    bin: string;
    /**
     * The card brand, e.g. Visa, Mastercard, etc.
     */
    brand: string;
    /**
     * Card verification check statuses
     */
    checks: {
        /**
         * The AVS status for the street address number
         */
        address_line_1: ("pass" | "fail" | "unavailable" | "unchecked") | null;
        /**
         * The AVS status for the postal code
         */
        address_postal_code: ("pass" | "fail" | "unavailable" | "unchecked") | null;
        /**
         * The CVC verification status
         */
        cvc: (("pass" | "fail" | "unavailable" | "unchecked") | null) | null;
    };
    /**
     * The card country
     */
    country: string | null;
    /**
     * The card expiration month
     */
    exp_month: number;
    /**
     * The card expiration year
     */
    exp_year: number;
    /**
     * The card funding source
     */
    funding: "credit" | "debit" | "prepaid" | "unknown";
    /**
     * The card issuer, e.g. Chase Bank, Wells Fargo, etc.
     */
    issuer: string | null;
    /**
     * The last 4 digits of the card number
     */
    last4: string;
};
export type UsBankAccount = {
    /**
     * Literal representing the object’s type.
     */
    object: "us_bank_account";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The type of bank account.
     */
    account_type: "checking" | "savings";
    /**
     * The name of the bank.
     */
    bank_name: string | null;
    /**
     * The last 4 digits of the account number.
     */
    last4: string;
    /**
     * The 9-digit ACH routing number.
     */
    routing_number: string;
};
export type PaymentStatus = "requires_capture" | "processing" | "canceled" | "succeeded" | "failed";
export type Dispute = {
    /**
     * Literal representing the object’s type.
     */
    object: "dispute";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    status: DisputeStatus;
    /**
     * The disputed amount.
     */
    amount: number;
    reason: DisputeReason;
    /**
     * Expandable. The payment that is disputed. `null` only if the dispute was expanded from a payment object.
     */
    payment: (string | Payment) | null;
    evidence: {
        /**
         * Server or user activity logs demonstrating customer access or download of the purchased digital service or product. Include IP addresses, timestamps, and detailed recorded activity.
         */
        access_activity_log: string | null;
        /**
         * The billing address provided by the customer.
         */
        billing_address: string | null;
        /**
         * Expandable. Your subscription cancellation policy, as presented to the customer.
         */
        cancellation_policy: (string | File) | null;
        /**
         * Explanation of how and when the customer was shown your refund or cancellation policy before purchase.
         */
        cancellation_policy_disclosure: string | null;
        /**
         * Justification for why the customer's subscription was not canceled.
         */
        cancellation_rebuttal: string | null;
        /**
         * Expandable. Relevant communication with the customer, such as emails proving product receipt, usage, or satisfaction.
         */
        customer_communication: (string | File) | null;
        /**
         * The customer's email address.
         */
        customer_email: string | null;
        /**
         * The customer's name.
         */
        customer_name: string | null;
        /**
         * The IP address used by the customer during the purchase.
         */
        customer_purchase_ip: string | null;
        /**
         * Expandable. Document or contract displaying the customer's signature.
         */
        customer_signature: (string | File) | null;
        /**
         * Expandable. Documentation uniquely identifying the prior charge, such as a receipt or shipping label. Pair with a similar document from the disputed payment to prove that transactions are separate.
         */
        duplicate_charge_documentation: (string | File) | null;
        /**
         * Explanation of the differences between the disputed charge and the apparent duplicate prior charge.
         */
        duplicate_charge_explanation: string | null;
        /**
         * The payment ID for the prior charge that appears to be a duplicate of the disputed charge.
         */
        duplicate_payment: (string | Payment) | null;
        /**
         * Category of product or service purchased.
         */
        product_category:
            | (("physical" | "digital" | "offline_service" | "event" | "booking") | string)
            | null;
        /**
         * Description of the product or service sold.
         */
        product_description: string | null;
        /**
         * Expandable. Receipt or message sent to the customer notifying them of the charge.
         */
        receipt: (string | File) | null;
        /**
         * Expandable. Your refund policy, as shown to the customer.
         */
        refund_policy: (string | File) | null;
        /**
         * Documentation showing the customer was presented with your refund policy before purchase.
         */
        refund_policy_disclosure: string | null;
        /**
         * Justification for why the customer is not entitled to a refund.
         */
        refund_refusal_explanation: string | null;
        /**
         * Date the customer received or began receiving the purchased service, in a clear human-readable format.
         */
        service_date: string | null;
        /**
         * Expandable. Proof of service provided to the customer, such as a signed contract or work order.
         */
        service_documentation: (string | File) | null;
        /**
         * The address to which a physical product was shipped. Include complete address information when possible.
         */
        shipping_address: string | null;
        /**
         * The delivery service(s) used to ship the physical product. Separate multiple carriers with commas.
         */
        shipping_carrier: string | null;
        /**
         * Date the physical product began its route to the shipping address, in a clear human-readable format.
         */
        shipping_date: string | null;
        /**
         * Expandable. Proof of product shipment to the customer's provided address, such as a shipment receipt or shipping label. Should show the full shipping address if possible.
         */
        shipping_documentation: (string | File) | null;
        /**
         * Tracking number(s) for the physical product from the delivery service. Separate multiple numbers with commas.
         */
        shipping_tracking_number: string | null;
        /**
         * Expandable. Your terms and conditions, as presented to the customer.
         */
        terms_and_conditions: (string | File) | null;
        /**
         * Expandable. Any additional evidence or statements.
         */
        uncategorized_file: (string | File) | null;
        /**
         * Any additional evidence or statements in text form.
         */
        uncategorized_text: string | null;
        /**
         * The reason you should win this dispute.
         */
        win_reason: (("withdrawn" | "refunded" | "not_fraudulent") | string) | null;
    };
    evidence_details: {
        /**
         * The deadline by which you must respond to the dispute.
         */
        due_by: number;
        /**
         * The date the dispute was submitted.
         */
        submitted_at: number | null;
    };
    payment_method_details: {
        card: {
            /**
             * Whether the dispute is an inquiry (retrieval) or a chargeback.
             */
            case_type: "chargeback" | "inquiry";
            /**
             * The reason code from the card network.
             */
            network_reason_code: string | null;
        };
    };
    /**
     * Metadata about the dispute.
     */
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
    | "general";
export type File = {
    /**
     * Literal representing the object’s type.
     */
    object: "file";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The name of the file.
     */
    name: string;
    /**
     * The file’s intented use.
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
     * Literal representing the object’s type.
     */
    object: "invoice";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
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
     * The invoice number.
     */
    number: string;
    shipping_details: {
        /**
         * Recipient's name.
         */
        name: string | null;
        /**
         * Recipient's phone number.
         */
        phone: string | null;
        /**
         * Shipping address for the invoice.
         */
        address: Address;
    };
    status: InvoiceStatus;
    /**
     * The due date for the invoice as a Unix timestamp in milliseconds.
     */
    due_at: number | null;
    /**
     * The number of days until the invoice is due. When the invoice is finalized, this will be used to calculate the due_at if set.
     */
    days_until_due: number | null;
    /**
     * The default taxes used for line items without their own taxes.
     */
    default_taxes:
        | {
              /**
               * The tax percentage out of 100.
               * @max 100
               */
              percentage: number;
              /**
               * The display name for the tax (e.g., 'CA Sales Tax').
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
     * The amount owed on the invoice, net of any issued credit notes. Set when the invoice is finalized and does not decrease as payments are made; use `amount_paid` to track payments.
     */
    amount_billed: number;
    /**
     * The amount that has been paid on this invoice.
     */
    amount_paid: number;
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
     * Internal memo for the invoice.
     */
    memo: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer: string | null;
    /**
     * Additional customer-visible fields to include on the invoice.
     */
    custom_fields: {
        [key: string]: any;
    } | null;
    /**
     * A link to a payment page for this invoice.
     */
    payment_link: string | null;
};
export type LineItem = {
    /**
     * Literal representing the object’s type.
     */
    object: "line_item";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    type: LineItemType;
    /**
     * The quantity of this product being purchased.
     */
    quantity: number;
    /**
     * The display name for this line item when not backed by a catalog price.
     */
    name: string | null;
    /**
     * Optional descriptive text for this line item.
     */
    description: string | null;
    /**
     * The unit amount in cents for this line item when it is not backed by a catalog price.
     */
    unit_amount: number | null;
    /**
     * Expandable. The catalog price backing this line item, if any.
     */
    price: (string | Price) | null;
    /**
     * Expandable. The discounts applied to this line item.
     */
    discounts: Discount[] | null;
    /**
     * The taxes applied to this line item.
     */
    taxes: {
        /**
         * The tax percentage out of 100.
         * @max 100
         */
        percentage: number;
        /**
         * The display name for the tax (e.g., 'CA Sales Tax').
         */
        display_name: string;
    }[];
    /**
     * The subtotal amount in cents after discounts.
     */
    subtotal: number;
    /**
     * The total amount in cents after applying discounts and taxes.
     */
    total: number;
};
export type LineItemType = "custom" | "catalog";
export type Price = {
    /**
     * Literal representing the object’s type.
     */
    object: "price";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the price has been deleted.
     */
    deleted: boolean;
    /**
     * The product that this price is attached to.
     */
    product: string | Product;
    /**
     * Whether the price can be used for new purchases.
     */
    active: boolean;
    /**
     * A short description of the price for internal use. Price descriptions are not shown to customers.
     */
    description: string | null;
    /**
     * The price in cents
     */
    amount: number;
    /**
     * The price type.
     */
    type: "one_time";
    metadata: Metadata;
};
export type Product = {
    /**
     * Literal representing the object’s type.
     */
    object: "product";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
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
     * An optional description of the product.
     */
    description: string | null;
    /**
     * Whether the product can be used for new purchases.
     */
    active: boolean;
    /**
     * Expandable. The default price for this product.
     */
    default_price: (string | Price) | null;
    /**
     * Expandable. All prices for this product.
     */
    prices: (Price[] | null) | null;
    /**
     * Visual media representing the product.
     */
    images: File[] | null;
    metadata: Metadata;
};
export type Discount = {
    /**
     * Literal representing the object’s type.
     */
    object: "discount";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Whether the discount has been deleted.
     */
    deleted: boolean;
    /**
     * The discount’s name as shown to customers.
     */
    name: string;
    /**
     * The flat rate discount amount in cents
     */
    amount_off: number | null;
    /**
     * The percentage discount amount (e.g. 15 for 15%)
     */
    percent_off: number | null;
    /**
     * Customer-redeemable code that can be used to apply this coupon to an order.
     */
    promotion_code: string | null;
    /**
     * Expandable. The products this discount applies to. When null, applies to all products.
     */
    applies_to: (Product[] | null) | null;
    metadata: Metadata;
};
export type InvoiceStatus = "draft" | "open" | "paid" | "uncollectible" | "void";
export type CreditNote = {
    /**
     * Literal representing the object’s type.
     */
    object: "credit_note";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Time at which the object was last updated. Measured in milliseconds since the Unix epoch.
     */
    updated_at: number;
    /**
     * Expandable. The invoice this credit note credits.
     */
    invoice: string | Invoice;
    status: CreditNoteStatus;
    /**
     * Expandable. The line items included in this credit note.
     */
    line_items: CreditNoteLineItem[] | null;
    /**
     * The sum of the credit note line item pre-tax amounts.
     */
    subtotal: number;
    /**
     * The total amount of taxes on the credit note.
     */
    tax_total: number;
    /**
     * The total amount credited to the invoice, including taxes.
     */
    total: number;
    /**
     * An optional memo describing the credit note.
     */
    memo: string | null;
    metadata: Metadata;
};
export type CreditNoteStatus = "issued" | "void";
export type CreditNoteLineItem = {
    /**
     * Literal representing the object’s type.
     */
    object: "credit_note_line_item";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * The display name for this credit note line item.
     */
    name: string;
    /**
     * Optional descriptive text for this credit note line item.
     */
    description: string | null;
    /**
     * The pre-tax unit amount in cents being credited. Always positive.
     */
    unit_amount: number;
    /**
     * The quantity being credited.
     */
    quantity: number;
    /**
     * The taxes applied to this credit note line item.
     */
    taxes: {
        /**
         * The tax percentage out of 100.
         * @max 100
         */
        percentage: number;
        /**
         * The display name for the tax (e.g., 'CA Sales Tax').
         */
        display_name: string;
    }[];
    /**
     * The pre-tax subtotal in cents (unit_amount × quantity).
     */
    subtotal: number;
    /**
     * The total in cents after applying taxes.
     */
    total: number;
};
export type SessionMode = "payment" | "setup";
export type SessionStatus = "open" | "expired" | "complete";
export type SessionSubmitLabel = "auto" | "book" | "donate" | "pay" | "subscribe";
export type CheckoutSessionFilters = {
    /**
     * Filter by the checkout session's amount.
     */
    amount?:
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
        | NumberFilter
        | {
              or: NumberFilter[];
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
};
export type NumberFilter = {
    eq?: number;
    gt?: number;
    gte?: number;
    lt?: number;
    lte?: number;
    exists?: boolean;
};
export type MetadataInput = {
    [key: string]: any;
};
export type IdempotencyError = {
    object: "error";
    error: {
        type: "idempotency_error";
        live: boolean | null;
        code: null;
        message: string;
        param: null;
    };
};
export type CreditNoteFilters = {
    /**
     * Filter by the credit note's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the credit note's last update date
     */
    updated_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
export type CustomerFilters = {
    /**
     * Filter by the customer’s creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the customer’s email
     */
    email?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the customer’s name
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the customer’s phone number
     */
    phone?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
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
export type DiscountFilters = {
    /**
     * Filter by the discount's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
    /**
     * Filter by the discount's promotion code
     */
    promotion_code?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by product ID that the discount applies to
     */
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
export type DisputeFilters = {
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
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
    request?: boolean | RequestExpand;
};
export type RequestExpand = {
    api_key?: boolean | ApiKeyExpand;
    dashboard_user?: boolean | Record<string, unknown>;
};
export type ApiKeyExpand = Record<PropertyKey, never>;
export type OrganizationExpand = {
    merchants?: boolean | Record<string, unknown>;
};
export type Event = {
    /**
     * Literal representing the object’s type.
     */
    object: "event";
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The full object state before the event occurred.
     */
    previous_state:
        | (
              | CheckoutSession
              | CreditNote
              | Customer
              | Discount
              | Dispute
              | File
              | Invoice
              | Payment
              | PaymentMethod
              | Price
              | Product
              | Refund
              | ShippingRate
          )
        | null;
    /**
     * The full object state after the event occurred.
     */
    state:
        | (
              | CheckoutSession
              | CreditNote
              | Customer
              | Discount
              | Dispute
              | File
              | Invoice
              | Payment
              | PaymentMethod
              | Price
              | Product
              | Refund
              | ShippingRate
          )
        | null;
    /**
     * Expandable. The request, if any, that triggered the event.
     */
    request: (string | Request) | null;
    type: EventType;
    /**
     * Supplemental context describing the circumstances of the event, if any.
     */
    context: EventContext | null;
};
export type Refund = {
    /**
     * Literal representing the object’s type.
     */
    object: "refund";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * The amount refunded.
     */
    amount: number;
    /**
     * If `status` is `failed`, contains a message explaining why the refund failed.
     */
    failed_reason: string | null;
    /**
     * Expandable. The payment being refunded.
     */
    payment: string | Payment;
    status: RefundStatus;
};
export type RefundStatus = "failed" | "pending" | "succeeded";
export type Request = {
    /**
     * Literal representing the object’s type.
     */
    object: "request";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Has the value `true` if the object exists in a production environment or the value `false` if the object exists in a sandbox environment.
     */
    live: boolean;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    url: string;
    resource_path: string[] | null;
    request: {
        body: {
            [key: string]: any;
        } | null;
        headers: {
            [key: string]: any;
        };
        ip: string;
    };
    response: {
        body: {
            [key: string]: any;
        } | null;
        headers: {
            [key: string]: any;
        } | null;
        status: number | null;
    };
    api_key: (string | ApiKey) | null;
    dashboard_user: (string | Record<string, unknown>) | null;
};
export type ApiKey = {
    /**
     * Literal representing the object’s type.
     */
    object: "api_key";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    live: boolean;
    active: boolean;
    description: string;
};
export type Organization = {
    /**
     * Literal representing the object’s type.
     */
    object: "organization";
    /**
     * Unique identifier for the object.
     */
    id: string;
    /**
     * Time at which the object was created. Measured in milliseconds since the Unix epoch.
     */
    created_at: number;
    /**
     * Whether the organization has been deleted.
     */
    deleted: boolean;
    name: string;
    active: boolean;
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
    | "shipping_rate.created"
    | "shipping_rate.updated";
export type EventContext = {
    /**
     * The email address the document was sent to.
     */
    recipient_email: string;
};
export type EventFilters = {
    /**
     * Filter by the event's creation date.
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * ID of a resource. Filter by event that pertain to a specific resource.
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
     * Filter by the event's object type, e.g. `customer`.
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
    | "invoice"
    | "credit_note"
    | "shipping_rate";
export type FileFilters = {
    /**
     * Filter by the file's creation date.
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
     * Filter by the invoices's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the invoices's last update date
     */
    updated_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the invoice's due date as a Unix timestamp in milliseconds
     */
    due_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
};
export type PaymentMethodFilters = {
    /**
     * Filter by the payment method's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the customer associated with the payment method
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
     * Filter by the payment method's active status
     */
    active?: BooleanFilter;
};
export type BooleanFilter =
    | boolean
    | {
          eq?: boolean;
      };
export type PaymentMethodCreate =
    | PaymentMethodCardCreate
    | PaymentMethodCardEncrypted
    | PaymentMethodUsBankAccountCreate
    | PaymentMethodUsBankAccountEncrypted;
export type PaymentMethodCardCreate = {
    billing_details?: PaymentMethodCreateBillingDetails;
    card: CardDetails;
    /**
     * Set to `off_session` or `on_session` to activate the payment method for future use.
     */
    setup_future_usage?: SetupFutureUsage | null;
};
export type PaymentMethodCreateBillingDetails = {
    /**
     * The payment method holder’s name.
     */
    name?: string | null;
    /**
     * The payment method holder’s email address.
     */
    email?: string | null;
    /**
     * The payment method holder’s phone number.
     */
    phone?: string | null;
    address?: PaymentMethodCreateBillingAddress;
};
export type PaymentMethodCreateBillingAddress = {
    /**
     * The first line of the address.
     */
    line1?: string | null;
    /**
     * The second line of the address.
     */
    line2?: string | null;
    /**
     * The city of the address.
     */
    city?: string | null;
    /**
     * The state or province of the address.
     */
    state?: string | null;
    /**
     * The postal or ZIP code of the address.
     */
    postal_code?: string | null;
    /**
     * The country of the address.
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
export type PaymentMethodCardEncrypted = {
    billing_details?: PaymentMethodCreateBillingDetails;
    card: EncryptedCardDetails;
    /**
     * Set to `off_session` or `on_session` to activate the payment method for future use.
     */
    setup_future_usage?: SetupFutureUsage | null;
};
export type EncryptedCardDetails = {
    encrypted_number: string;
    encrypted_expiry: string;
    encrypted_cvc: string;
};
export type PaymentMethodUsBankAccountCreate = {
    billing_details?: PaymentMethodCreateBillingDetails;
    us_bank_account: UsBankAccountDetails;
    /**
     * Set to `off_session` or `on_session` to activate the payment method for future use.
     */
    setup_future_usage?: SetupFutureUsage | null;
};
export type UsBankAccountDetails = {
    account_number: string;
    routing_number: string;
    account_type: "checking" | "savings";
};
export type PaymentMethodUsBankAccountEncrypted = {
    billing_details?: PaymentMethodCreateBillingDetails;
    us_bank_account: EncryptedUsBankAccountDetails;
    /**
     * Set to `off_session` or `on_session` to activate the payment method for future use.
     */
    setup_future_usage?: SetupFutureUsage | null;
};
export type EncryptedUsBankAccountDetails = {
    encrypted_account_number: string;
    encrypted_routing_number: string;
    account_type: "checking" | "savings";
};
export type PaymentError = {
    object: "error";
    error: {
        type: "payment_error";
        live: boolean | null;
        code: null;
        decline_code: PaymentDeclineCode | null;
        network_decline_code: string | null;
        message: string;
        param: string | null;
        payment: Payment | null;
    };
};
export type PaymentFilters = {
    /**
     * Filter by the payment’s amount.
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
     * Filter by the payment’s creation date.
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the payment’s customer.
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
     * Filter by the payment’s invoice.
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
     * Filter by the payment’s checkout session.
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
     * Filter by the payment’s status.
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
export type PriceFilters = {
    /**
     * Filter by the price's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the price's product ID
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
     * Filter by the price's active status
     */
    active?: BooleanFilter;
    /**
     * Filter by the price's amount
     */
    amount?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the price's description
     */
    description?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
};
export type ProductFilters = {
    /**
     * Filter by the product's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    /**
     * Filter by the product's name
     */
    name?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the product's description
     */
    description?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    /**
     * Filter by the product's active status
     */
    active?: BooleanFilter;
};
export type RefundExpand = {
    payment?: boolean | PaymentExpand;
};
export type RefundFilters = {
    /**
     * Filter by the refund's creation date.
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
export type ShippingRateExpand = Record<PropertyKey, never>;
export type ShippingRateFilters = {
    /**
     * Filter by the shipping rate's creation date
     */
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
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
export type StatisticQuery =
    | {
          object: "payment";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field: "created_at" | "amount";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "customer";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field: "created_at";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "dispute";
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
          aggregation: {
              field: "created_at" | "amount";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "refund";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field: "created_at" | "amount";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "invoice";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field:
                  | "created_at"
                  | "total"
                  | "subtotal"
                  | "amount_paid"
                  | "amount_billed"
                  | "due_at";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "product";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field: "created_at";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "event";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
          aggregation: {
              field: "created_at";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      }
    | {
          object: "request";
          /**
           * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
           */
          filters?:
              | RequestFilters
              | {
                    or: RequestFilters[];
                }
              | {
                    and: (
                        | RequestFilters
                        | {
                              or: RequestFilters[];
                          }
                    )[];
                };
          aggregation: {
              field: "created_at";
              type: StatisticAggregationType;
          };
          group_by?: {
              time?: {
                  interval: StatisticTimeInterval;
                  /**
                   * @default UTC
                   */
                  timezone?: string;
              };
          };
          /**
           * @default zero
           */
          fill_missing?: "zero" | "null" | "previous";
      };
export type StatisticAggregationType =
    | "sum"
    | "average"
    | "count"
    | "min"
    | "max"
    | "median"
    | "percentile_95"
    | "percentile_99";
export type StatisticTimeInterval =
    | "1m"
    | "5m"
    | "10m"
    | "15m"
    | "30m"
    | "1h"
    | "2h"
    | "4h"
    | "6h"
    | "12h"
    | "1d"
    | "1w"
    | "1M"
    | "1q"
    | "1y";
export type RequestFilters = {
    created_at?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
    url?:
        | string
        | StringFilter
        | {
              or: StringFilter[];
          };
    method?:
        | ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")
        | {
              eq?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
              not_eq?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
              in?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")[];
              not_in?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")[];
              exists?: boolean;
          }
        | {
              or: {
                  eq?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
                  not_eq?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
                  in?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")[];
                  not_in?: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")[];
                  exists?: boolean;
              }[];
          };
    api_key?:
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
    dashboard_user?:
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
    status?:
        | number
        | NumberFilter
        | {
              or: NumberFilter[];
          };
};
export type Stats = {
    object: "stats";
    stats: {
        /**
         * Start time of the interval if using `group_by`. Measured in milliseconds since the Unix epoch.
         */
        time?: number;
        value: number | null;
    }[][];
};

export type CheckoutAddressAutocompleteParams = {
    input: string;
    /**
     * Two-character uppercase ISO 3166-1 alpha-2 country code
     */
    country?: CountryCode;
};
export type CheckoutSessionPublicKeyParams = Record<PropertyKey, never>;
export type CheckoutSessionGetParams = {
    expand?: CheckoutSessionExpand;
};
export type CheckoutSessionUpdateParams = {
    expand?: CheckoutSessionExpand;
    /**
     * Amount in cents for this session. Mutually exclusive with `line_items`. Can only be used if the session was not created with line items.
     */
    amount?: number | null;
    /**
     * The line items representing what is being purchased
     */
    line_items?: (
        | {
              /**
               * ID of existing line item to keep or update
               */
              id: string;
              /**
               * The ID of the [price](/api-reference/prices) to use for this line item.
               */
              price?: string | null;
              /**
               * The quantity of the line item.
               */
              quantity?: number | null;
              /**
               * An array of discount IDs to apply to this line item.
               */
              discounts?: string[] | null;
          }
        | {
              /**
               * The ID of the [price](/api-reference/prices) to use for this line item.
               */
              price: string;
              /**
               * The quantity of the line item.
               */
              quantity: number;
              /**
               * An array of discount IDs to apply to this line item.
               */
              discounts?: string[] | null;
          }
    )[];
    /**
     * The customer's associated with the session.
     */
    customer?: string;
    /**
     * The customer’s details entered in this session. When the session completes, the created customer will inherit these values.
     */
    customer_details?: {
        /**
         * The customer‘s email address.
         */
        email?: string | null;
        /**
         * The customer‘s full name or business name.
         */
        name?: string | null;
        /**
         * The customer‘s phone number.
         */
        phone?: string | null;
    };
    /**
     * The session’s delivery information.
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
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        };
    } | null;
    /**
     * The session’s billing information.
     */
    billing_details?: {
        name?: string | null;
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        };
    } | null;
    /**
     * The shipping options the customer can choose from. Replaces all existing shipping options. Omit or pass `null` to leave existing shipping options unchanged.
     */
    shipping_options?:
        | (
              | string
              | {
                    /**
                     * The display name of the shipping rate, shown to customers.
                     */
                    display_name: string;
                    /**
                     * The amount to charge, in cents.
                     */
                    amount: number;
                    /**
                     * The estimated range for how long shipping will take.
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
     * The selected shipping rate, chosen from the session's shipping options. Pass `null` to clear the current selection.
     */
    shipping_rate?: string | null;
    /**
     * Dual pricing settings for the checkout session. When present, card payments are charged above the session amount using this percentage, while non-card payment methods use the session amount as-is.
     */
    dual_pricing?: {
        /**
         * The dual pricing rate as a percentage. For example, `3` represents 3%. This rate is applied only when the payment method type is `card`.
         */
        rate: number;
    } | null;
    /**
     * A [key-value store](/api-reference/metadata) that is attached to the object. Useful for storing miscellaneous structured data for your integration’s internal use.
     */
    metadata?: MetadataInput | null;
};
export type CheckoutSessionListParams = {
    expand?: CheckoutSessionExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * Amount in cents for this session. Mutually exclusive with `line_items` and `invoice`.
     */
    amount?: number | null;
    /**
     * The line items representing the products or services being purchased.
     */
    line_items?:
        | {
              /**
               * The ID of the [price](/api-reference/prices) to use for this line item.
               */
              price: string;
              /**
               * The quantity of the line item.
               */
              quantity: number;
              /**
               * An array of discount IDs to apply to this line item.
               */
              discounts?: string[] | null;
          }[]
        | null;
    /**
     * Expandable. The customer associated with the checkout session.
     */
    customer?: string;
    /**
     * The customer’s details entered in this session. When the session completes, the created customer will inherit these values.
     */
    customer_details?: {
        email?: string | null;
        name?: string | null;
        phone?: string | null;
    };
    /**
     * The session’s delivery information.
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
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        };
    } | null;
    /**
     * Array of existing [shipping rate](/api-reference/shipping-rates) IDs or shipping rate objects to create.
     */
    shipping_options?:
        | (
              | string
              | {
                    /**
                     * The display name of the shipping rate, shown to customers.
                     */
                    display_name: string;
                    /**
                     * The amount to charge, in cents.
                     */
                    amount: number;
                    /**
                     * The estimated range for how long shipping will take.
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
     * Expandable. The invoice this checkout session was created from.
     */
    invoice?: string;
    /**
     * Dual pricing settings for the checkout session. When present, card payments are charged above the session amount using this percentage, while non-card payment methods use the session amount as-is.
     */
    dual_pricing?: {
        /**
         * The dual pricing rate as a percentage. For example, `3` represents 3%. This rate is applied only when the payment method type is `card`.
         */
        rate: number;
    } | null;
    metadata?: MetadataInput | null;
    /**
     * @default payment
     */
    mode?: SessionMode;
    /**
     * The payment method types to accept for this session.
     */
    payment_method_types?: ("card" | "us_bank_account")[];
    /**
     * @default auto
     */
    submit_label?: SessionSubmitLabel;
    /**
     * The URL to redirect the customer to after the checkout session is completed.
     */
    success_url?: string | null;
};
export type CheckoutSessionExpireParams = Record<PropertyKey, never>;
export type CreditNoteCreateParams = {
    expand?: CreditNoteExpand;
    /**
     * The invoice this credit note credits.
     */
    invoice: string;
    /**
     * The line items for this credit note.
     */
    line_items: {
        /**
         * The display name for this credit note line item.
         */
        name: string;
        /**
         * Optional descriptive text for this credit note line item.
         */
        description?: string | null;
        /**
         * The pre-tax unit amount in cents being credited. Must be non-negative.
         */
        unit_amount: number;
        /**
         * The quantity being credited.
         */
        quantity: number;
        /**
         * The taxes to apply to this line item. If not provided, the credit note's default_taxes will be used.
         */
        taxes?: {
            /**
             * @max 100
             */
            percentage: number;
            display_name: string;
        }[];
    }[];
    /**
     * Default taxes to apply to all line items that don't specify their own taxes.
     */
    default_taxes?: {
        /**
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * An optional memo describing the credit note.
     */
    memo?: string | null;
    metadata?: MetadataInput | null;
};
export type CreditNoteListParams = {
    expand?: CreditNoteExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * The line items for this credit note. Replaces all existing line items.
     */
    line_items?: {
        /**
         * The display name for this credit note line item.
         */
        name: string;
        /**
         * Optional descriptive text for this credit note line item.
         */
        description?: string | null;
        /**
         * The pre-tax unit amount in cents being credited. Must be non-negative.
         */
        unit_amount: number;
        /**
         * The quantity being credited.
         */
        quantity: number;
        /**
         * The taxes to apply to this line item. If not provided, the credit note's default_taxes will be used.
         */
        taxes?: {
            /**
             * @max 100
             */
            percentage: number;
            display_name: string;
        }[];
    }[];
    /**
     * Default taxes to apply to all line items that don't specify their own taxes.
     */
    default_taxes?: {
        /**
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
    /**
     * An optional memo describing the credit note.
     */
    memo?: string | null;
    metadata?: MetadataInput | null;
};
export type CreditNoteVoidParams = Record<PropertyKey, never>;
export type CustomerCreateParams = {
    /**
     * The customer‘s full name or business name.
     */
    name?: string | null;
    /**
     * The customer‘s email address.
     */
    email?: string | null;
    /**
     * The customer‘s phone number.
     */
    phone?: string | null;
    metadata?: MetadataInput | null;
};
export type CustomerListParams = {
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
     * The customer‘s full name or business name.
     */
    name?: string | null;
    /**
     * The customer‘s email address.
     */
    email?: string | null;
    /**
     * The customer‘s phone number.
     */
    phone?: string | null;
    metadata?: MetadataInput | null;
};
export type DiscountCreateParams = {
    expand?: DiscountExpand;
    /**
     * The discount’s name as shown to customers.
     */
    name: string;
    /**
     * The flat rate discount amount in cents
     */
    amount_off?: number | null;
    /**
     * The percentage discount amount (e.g. 15 for 15%)
     */
    percent_off?: number | null;
    /**
     * Customer-redeemable code that can be used to apply this coupon to an order.
     */
    promotion_code?: string | null;
    /**
     * Expandable. The products this discount applies to. When null, applies to all products.
     */
    applies_to?: string[] | null;
    metadata?: MetadataInput | null;
};
export type DiscountListParams = {
    expand?: DiscountExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
     */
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
    /**
     * The discount’s name as shown to customers.
     */
    name?: string;
    /**
     * Customer-redeemable code that can be used to apply this coupon to an order.
     */
    promotion_code?: string | null;
    metadata?: MetadataInput | null;
};
export type DisputeGetParams = {
    expand?: DisputeExpand;
};
export type DisputeUpdateParams = {
    expand?: DisputeExpand;
    /**
     * @example [object Object]
     */
    evidence?: {
        /**
         * Server or user activity logs demonstrating customer access or download of the purchased digital service or product. Include IP addresses, timestamps, and detailed recorded activity.
         */
        access_activity_log?: string | null;
        /**
         * The billing address provided by the customer.
         */
        billing_address?: string | null;
        /**
         * Expandable. Your subscription cancellation policy, as presented to the customer.
         */
        cancellation_policy?: string | null;
        /**
         * Explanation of how and when the customer was shown your refund or cancellation policy before purchase.
         */
        cancellation_policy_disclosure?: string | null;
        /**
         * Justification for why the customer's subscription was not canceled.
         */
        cancellation_rebuttal?: string | null;
        /**
         * Expandable. Relevant communication with the customer, such as emails proving product receipt, usage, or satisfaction.
         */
        customer_communication?: string | null;
        /**
         * The customer's email address.
         */
        customer_email?: string | null;
        /**
         * The customer's name.
         */
        customer_name?: string | null;
        /**
         * The IP address used by the customer during the purchase.
         */
        customer_purchase_ip?: string | null;
        /**
         * Expandable. Document or contract displaying the customer's signature.
         */
        customer_signature?: string | null;
        /**
         * Expandable. Documentation uniquely identifying the prior charge, such as a receipt or shipping label. Pair with a similar document from the disputed payment to prove that transactions are separate.
         */
        duplicate_charge_documentation?: string | null;
        /**
         * Explanation of the differences between the disputed charge and the apparent duplicate prior charge.
         */
        duplicate_charge_explanation?: string | null;
        /**
         * The payment ID for the prior charge that appears to be a duplicate of the disputed charge.
         */
        duplicate_payment?: string | null;
        /**
         * Category of product or service purchased.
         */
        product_category?:
            | (("physical" | "digital" | "offline_service" | "event" | "booking") | string)
            | null;
        /**
         * Description of the product or service sold.
         */
        product_description?: string | null;
        /**
         * Expandable. Receipt or message sent to the customer notifying them of the charge.
         */
        receipt?: string | null;
        /**
         * Expandable. Your refund policy, as shown to the customer.
         */
        refund_policy?: string | null;
        /**
         * Documentation showing the customer was presented with your refund policy before purchase.
         */
        refund_policy_disclosure?: string | null;
        /**
         * Justification for why the customer is not entitled to a refund.
         */
        refund_refusal_explanation?: string | null;
        /**
         * Expandable. Your terms and conditions, as presented to the customer.
         */
        terms_and_conditions?: string | null;
        /**
         * Date the customer received or began receiving the purchased service, in a clear human-readable format.
         */
        service_date?: string | null;
        /**
         * Expandable. Proof of service provided to the customer, such as a signed contract or work order.
         */
        service_documentation?: string | null;
        /**
         * The address to which a physical product was shipped. Include complete address information when possible.
         */
        shipping_address?: string | null;
        /**
         * The delivery service(s) used to ship the physical product. Separate multiple carriers with commas.
         */
        shipping_carrier?: string | null;
        /**
         * Date the physical product began its route to the shipping address, in a clear human-readable format.
         */
        shipping_date?: string | null;
        /**
         * Expandable. Proof of product shipment to the customer's provided address, such as a shipment receipt or shipping label. Should show the full shipping address if possible.
         */
        shipping_documentation?: string | null;
        /**
         * Tracking number(s) for the physical product from the delivery service. Separate multiple numbers with commas.
         */
        shipping_tracking_number?: string | null;
        /**
         * Expandable. Any additional evidence or statements.
         */
        uncategorized_file?: string | null;
        /**
         * Any additional evidence or statements in text form.
         */
        uncategorized_text?: string | null;
        /**
         * The reason you should win this dispute.
         */
        win_reason?: (("withdrawn" | "refunded" | "not_fraudulent") | string) | null;
    };
    metadata?: MetadataInput | null;
    /**
     * Submit the provided dispute evidence to the cardholder’s bank. Once submitted, you will not be able to update the dispute evidence.
     */
    submit?: boolean;
};
export type DisputeListParams = {
    expand?: DisputeExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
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
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Stream events matching the provided parameters as they are created. If true, the response will be a stream of events, separated by a newline. Space characters are sent periodically to keep the stream alive.
     */
    stream?: boolean;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
     * The file’s intended use.
     */
    purpose: FilePurpose;
};
export type FileViewParams = Record<PropertyKey, never>;
export type InvoiceCreateParams = {
    expand?: InvoiceExpand;
    /**
     * The customer who this invoice is for.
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
         * The second line of the address.
         */
        line2?: string | null;
        /**
         * The city of the address.
         */
        city?: string | null;
        /**
         * The state or province of the address.
         */
        state?: string | null;
        /**
         * The postal or ZIP code of the address.
         */
        postal_code?: string | null;
        /**
         * The country of the address.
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
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        } | null;
    } | null;
    /**
     * The line items for this invoice.
     */
    line_items: (
        | {
              /**
               * Specifies this as a catalog-priced line item.
               */
              type: "catalog";
              /**
               * The quantity of this item.
               */
              quantity: number;
              /**
               * The discounts to apply to this line item.
               */
              discounts?: string[];
              /**
               * The taxes to apply to this line item. If not provided, the invoice's default_taxes will be used.
               */
              taxes?: {
                  /**
                   * @max 100
                   */
                  percentage: number;
                  display_name: string;
              }[];
              /**
               * The ID of the catalog price for this line item.
               */
              price: string;
              /**
               * Optional descriptive text for this line item.
               */
              description?: string | null;
          }
        | {
              /**
               * Specifies this as a one-off (custom) line item.
               */
              type: "custom";
              /**
               * The quantity of this item.
               */
              quantity: number;
              /**
               * The discounts to apply to this line item.
               */
              discounts?: string[];
              /**
               * The taxes to apply to this line item. If not provided, the invoice's default_taxes will be used.
               */
              taxes?: {
                  /**
                   * @max 100
                   */
                  percentage: number;
                  display_name: string;
              }[];
              /**
               * The display name for a one-off line item.
               */
              name: string;
              /**
               * Optional descriptive text for this line item.
               */
              description?: string | null;
              /**
               * The unit amount in cents for a one-off line item.
               */
              unit_amount: number;
          }
    )[];
    /**
     * The due date for this invoice as a Unix timestamp in milliseconds.
     */
    due_at?: number | null;
    /**
     * The number of days until the invoice is due. When the invoice is finalized, this will be used to calculate the due_at if set.
     */
    days_until_due?: number | null;
    metadata?: MetadataInput | null;
    /**
     * The IDs of files to attach to this invoice.
     */
    attachments?: string[] | null;
    /**
     * Internal memo for the invoice.
     */
    memo?: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer?: string | null;
    /**
     * Additional customer-visible fields to include on the invoice.
     */
    custom_fields?: {
        [key: string]: any;
    } | null;
    /**
     * Default taxes to apply to all line items that don't specify their own taxes.
     */
    default_taxes?: {
        /**
         * @max 100
         */
        percentage: number;
        display_name: string;
    }[];
};
export type InvoiceListParams = {
    expand?: InvoiceExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
         * The second line of the address.
         */
        line2?: string | null;
        /**
         * The city of the address.
         */
        city?: string | null;
        /**
         * The state or province of the address.
         */
        state?: string | null;
        /**
         * The postal or ZIP code of the address.
         */
        postal_code?: string | null;
        /**
         * The country of the address.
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
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        } | null;
    } | null;
    /**
     * The line items for this invoice. Replaces all existing line items.
     */
    line_items?: (
        | {
              /**
               * Specifies this as a catalog-priced line item.
               */
              type: "catalog";
              /**
               * The quantity of this item.
               */
              quantity: number;
              /**
               * The discounts to apply to this line item.
               */
              discounts?: string[];
              /**
               * The taxes to apply to this line item. If not provided, the invoice's default_taxes will be used.
               */
              taxes?: {
                  /**
                   * @max 100
                   */
                  percentage: number;
                  display_name: string;
              }[];
              /**
               * The ID of the catalog price for this line item.
               */
              price: string;
              /**
               * Optional descriptive text for this line item.
               */
              description?: string | null;
          }
        | {
              /**
               * Specifies this as a one-off (custom) line item.
               */
              type: "custom";
              /**
               * The quantity of this item.
               */
              quantity: number;
              /**
               * The discounts to apply to this line item.
               */
              discounts?: string[];
              /**
               * The taxes to apply to this line item. If not provided, the invoice's default_taxes will be used.
               */
              taxes?: {
                  /**
                   * @max 100
                   */
                  percentage: number;
                  display_name: string;
              }[];
              /**
               * The display name for a one-off line item.
               */
              name: string;
              /**
               * Optional descriptive text for this line item.
               */
              description?: string | null;
              /**
               * The unit amount in cents for a one-off line item.
               */
              unit_amount: number;
          }
    )[];
    /**
     * The due date for this invoice as a Unix timestamp in milliseconds.
     */
    due_at?: number | null;
    /**
     * The number of days until the invoice is due. When the invoice is finalized, this will be used to calculate the due_at if set.
     */
    days_until_due?: number | null;
    metadata?: MetadataInput | null;
    /**
     * The IDs of files to attach to this invoice. Replaces all existing attachments.
     */
    attachments?: string[] | null;
    /**
     * Internal memo for the invoice.
     */
    memo?: string | null;
    /**
     * Footer text displayed on the invoice.
     */
    footer?: string | null;
    /**
     * Additional customer-visible fields to include on the invoice.
     */
    custom_fields?: {
        [key: string]: any;
    } | null;
    /**
     * Default taxes to apply to all line items that don't specify their own taxes. Only updateable on draft invoices.
     */
    default_taxes?: {
        /**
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
     * Email address to send the invoice notification to. Overrides the invoice customer's email. Falls back to the customer's email when omitted.
     */
    email?: string | null;
};
export type InvoiceVoidParams = Record<PropertyKey, never>;
export type PaymentMethodGetParams = {
    /**
     * Optional object that allows you to [expand](/api-reference/expansion) certain ID fields to include related resources.
     */
    expand?: {
        customer?: boolean | CustomerExpand;
    };
};
export type PaymentMethodUpdateParams = {
    expand?: {
        customer?: boolean | CustomerExpand;
    };
    /**
     * Billing information for the payment method
     */
    billing_details?: {
        /**
         * The cardholder’s billing address
         */
        address?: {
            /**
             * The first line of the address.
             */
            line1?: string | null;
            /**
             * The second line of the address.
             */
            line2?: string | null;
            /**
             * The city of the address.
             */
            city?: string | null;
            /**
             * The state or province of the address.
             */
            state?: string | null;
            /**
             * The postal or ZIP code of the address.
             */
            postal_code?: string | null;
            /**
             * The country of the address.
             */
            country?: CountryCode | null;
        };
        /**
         * The cardholder’s name
         */
        name?: string | null;
        /**
         * The cardholder’s email address
         */
        email?: string | null;
        /**
         * The cardholder’s phone number
         */
        phone?: string | null;
    };
    /**
     * The customer to associate with the payment method
     */
    customer?: string | null;
};
export type PaymentMethodListParams = {
    /**
     * Optional object that allows you to [expand](/api-reference/expansion) certain ID fields to include related resources.
     */
    expand?: {
        customer?: boolean | CustomerExpand;
    };
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * The amount to charge, in USD cents. Required unless an `invoice` or checkout session is provided, in which case the amount defaults to the invoice total or remaining session amount.
     */
    amount?: number;
    /**
     * When to capture the payment.
     * @default automatic
     */
    capture_method?: "automatic" | "manual";
    /**
     * The customer to associate with the payment.
     */
    customer?: string | null;
    /**
     * A description of the payment’s purpose.
     */
    description?: string | null;
    /**
     * The invoice to associate with the payment.
     */
    invoice?: string | null;
    /**
     * A [key-value store](/api-reference/metadata) that is attached to the object. Useful for storing miscellaneous structured data for your integration’s internal use.
     */
    metadata?: MetadataInput | null;
    /**
     * The payment method to charge. Can be the ID of an existing payment method or an object containing payment method details.
     */
    payment_method: string | PaymentMethodCreate;
    /**
     * A statement descriptor for the payment. **This property overrides the default descriptor**. It must begin with your business name or storefront domain. Include only latin characters, exlcuding `<`, `>`, `\`, `'`, `"`, `*`.
     */
    statement_descriptor?: string | null;
};
export type PaymentListParams = {
    expand?: PaymentExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    metadata?: MetadataInput | null;
};
export type PaymentCaptureParams = Record<PropertyKey, never>;
export type PaymentCancelParams = Record<PropertyKey, never>;
export type PriceCreateParams = {
    expand?: PriceExpand;
    /**
     * The product this price belongs to
     */
    product: string;
    /**
     * Whether the price can be used for new purchases.
     */
    active?: boolean | null;
    /**
     * A short description of the price for internal use. Price descriptions are not shown to customers.
     */
    description?: string | null;
    /**
     * The price in cents
     */
    amount: number;
    /**
     * The price type.
     * @default one_time
     */
    type?: "one_time";
    metadata?: MetadataInput | null;
};
export type PriceListParams = {
    expand?: PriceExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * Whether the price can be used for new purchases.
     */
    active?: boolean;
    /**
     * A short description of the price for internal use. Price descriptions are not shown to customers.
     */
    description?: string | null;
    metadata?: MetadataInput | null;
};
export type ProductCreateParams = {
    expand?: ProductExpand;
    /**
     * The product's name.
     */
    name: string;
    /**
     * An optional description of the product.
     */
    description?: string | null;
    /**
     * Whether the product can be used for new purchases.
     */
    active?: boolean | null;
    /**
     * Visual media representing the product.
     */
    images?: string[] | null;
    metadata?: MetadataInput | null;
};
export type ProductListParams = {
    expand?: ProductExpand;
    /**
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * The product's name.
     */
    name?: string;
    /**
     * An optional description of the product.
     */
    description?: string | null;
    /**
     * Whether the product can be used for new purchases.
     */
    active?: boolean;
    /**
     * The ID of the default price for this product.
     */
    default_price?: string | null;
    /**
     * Visual media representing the product.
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
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * The payment to refund. Must have a status of `succeeded`.
     */
    payment: string;
    /**
     * The amount to refund. Defaults to the full amount of the payment if omitted. Must be less than or equal to the payment’s `amount_refunded` subtracted from the payment’s `amount_received`.
     */
    amount?: number;
};
export type RequestGetParams = {
    expand?: RequestExpand;
};
export type ShippingRateCreateParams = {
    expand?: ShippingRateExpand;
    /**
     * The display name of the shipping rate, shown to customers.
     */
    display_name: string;
    /**
     * The amount to charge, in cents.
     */
    amount: number;
    /**
     * The estimated range for how long shipping will take.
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
     * A cursor for use in pagination. `ending_before` is an object ID that results will end before. Used to move backward through the list.
     */
    ending_before?: string;
    /**
     * A cursor for use in pagination. `starting_after` is an object ID that results will start after. Used to move forward through the list.
     */
    starting_after?: string;
    /**
     * Maximum number of objects to return.
     * @min 1
     * @max 1000
     * @default 50
     */
    limit?: number;
    /**
     * Filters to apply to the list. Combine multiple conditions with `and` and `or`.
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
    /**
     * Whether the shipping rate can be used for new purchases.
     */
    active?: boolean;
    /**
     * The display name of the shipping rate, shown to customers.
     */
    display_name?: string;
    /**
     * The estimated range for how long shipping will take.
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
export type StatParams = {
    stats: StatisticQuery[];
};
import { resource } from "./resource";
import type { InstanceConfig, RequestConfig, Exact } from "./types";
import type { Expanded } from "./expands";
export const resources = (config: InstanceConfig) => ({
    checkout: {
        address: {
            autocomplete: (
                params: CheckoutAddressAutocompleteParams,
                requestConfig?: RequestConfig,
            ): Promise<
                AddressAutocompleteSuggestion[] | InvalidRequestError | RateLimitError | ServerError
            > =>
                resource({
                    path: "/v1/checkout/address/autocomplete",
                    method: "GET",
                    params: {
                        path: [],
                        query: ["input", "country"],
                        body: [],
                    },
                    config,
                })({}, params, requestConfig),
        },
    },
    checkoutSessions: {
        publicKey: (
            id: string,
            params?: CheckoutSessionPublicKeyParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  /**
                   * The RSA-OAEP 4096-bit public key (SPKI, base64-encoded) for this checkout session.
                   */
                  public_key: string;
              }
            | InvalidRequestError
            | InvalidRequestError
            | RateLimitError
            | ServerError
        > =>
            resource({
                path: "/v1/checkout_sessions/{id}/public_key",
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
                        "amount",
                        "line_items",
                        "customer",
                        "customer_details",
                        "shipping_details",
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: CheckoutSession[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                        "amount",
                        "line_items",
                        "customer",
                        "customer_details",
                        "shipping_details",
                        "shipping_options",
                        "invoice",
                        "dual_pricing",
                        "metadata",
                        "mode",
                        "payment_method_types",
                        "submit_label",
                        "success_url",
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
                    body: ["invoice", "line_items", "default_taxes", "memo", "metadata"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: CreditNote[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                    body: ["name", "email", "phone", "metadata"],
                },
                config,
            })({}, params, requestConfig),
        list: (
            params?: CustomerListParams,
            requestConfig?: RequestConfig,
        ): Promise<
            | {
                  /**
                   * Literal representing the object’s type.
                   */
                  object: "list";
                  /**
                   * Whether there are more items in the list
                   */
                  has_more: boolean;
                  /**
                   * An array containing the current page of list items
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
            | IdempotencyError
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
                    body: ["name", "email", "phone", "metadata"],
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
                        "amount_off",
                        "percent_off",
                        "promotion_code",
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Discount[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                    body: ["name", "promotion_code", "metadata"],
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
                ? Dispute | InvalidRequestError | InvalidRequestError | RateLimitError | ServerError
                :
                      | Expanded<Dispute, P["expand"]>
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
                    body: ["evidence", "metadata", "submit"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Dispute[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Expanded<Dispute, P["expand"]>[];
                        }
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: File[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
        ): Promise<File | InvalidRequestError | IdempotencyError | RateLimitError | ServerError> =>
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
                        "due_at",
                        "days_until_due",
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Invoice[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                        "due_at",
                        "days_until_due",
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
                    body: ["billing_details", "customer"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: PaymentMethod[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Payment[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Expanded<Payment, P["expand"]>[];
                        }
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
                    body: ["product", "active", "description", "amount", "type", "metadata"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Price[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                    body: ["active", "description", "metadata"],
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
                    body: ["name", "description", "active", "images", "metadata"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Product[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                    body: ["name", "description", "active", "default_price", "images", "metadata"],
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: Refund[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
                             */
                            items: ShippingRate[];
                        }
                      | InvalidRequestError
                      | RateLimitError
                      | ServerError
                :
                      | {
                            /**
                             * Literal representing the object’s type.
                             */
                            object: "list";
                            /**
                             * Whether there are more items in the list
                             */
                            has_more: boolean;
                            /**
                             * An array containing the current page of list items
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
    stats: (
        params: StatParams,
        requestConfig?: RequestConfig,
    ): Promise<Stats | InvalidRequestError | RateLimitError | ServerError> =>
        resource({
            path: "/v1/stats",
            method: "POST",
            contentType: "application/json",
            params: {
                path: [],
                query: [],
                body: ["stats"],
            },
            config,
        })({}, params, requestConfig),
});
