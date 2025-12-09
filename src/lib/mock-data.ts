export const SUKUK_SERIES = [
    {
        id: "sukuk_1",
        name: "Agro-Sukuk Series 1: Smart Paddy Fields",
        symbol: "AGRO-SPF",
        amount: "RM 100,000,000",
        price: "RM 1.02",
        priceHistory: [
            { date: "2024-01-01", price: "RM 1.00" },
            { date: "2024-02-01", price: "RM 1.01" },
            { date: "2024-03-01", price: "RM 1.02" },
        ],
        yield: "4.5%",
        maturity: "5 Years",
        status: "Active",
        investors: 124,
        description: "Financing for the modernization of paddy fields in Kedah using IoT sensors and automated irrigation systems."
    },
    {
        id: "sukuk_2",
        name: "Fisheries Modernization Fund",
        symbol: "AGRO-FMF",
        amount: "RM 50,000,000",
        price: "RM 1.00",
        priceHistory: [
            { date: "2024-03-01", price: "RM 1.00" },
        ],
        yield: "5.0%",
        maturity: "3 Years",
        status: "Pending",
        investors: 45,
        description: "Supporting deep-sea fishing vessels with sustainable equipment and cold storage facilities."
    },
    {
        id: "sukuk_3",
        name: "Sustainable Palm Oil Initiative",
        symbol: "AGRO-SPO",
        amount: "RM 250,000,000",
        price: "RM 1.05",
        priceHistory: [
            { date: "2023-06-01", price: "RM 1.00" },
            { date: "2023-12-01", price: "RM 1.03" },
            { date: "2024-03-01", price: "RM 1.05" },
        ],
        yield: "4.8%",
        maturity: "7 Years",
        status: "Active",
        investors: 312,
        description: "Funding for smallholders to adopt MSPO-certified sustainable farming practices."
    }
]

export const RECENT_TRANSACTIONS = [
    {
        id: "tx_1",
        type: "Subscription",
        investor: "Tabung Haji",
        amount: "RM 5,000,000",
        date: "2024-03-20",
        status: "Completed"
    },
    {
        id: "tx_2",
        type: "Subscription",
        investor: "PNB",
        amount: "RM 10,000,000",
        date: "2024-03-19",
        status: "Completed"
    },
    {
        id: "tx_3",
        type: "Profit Distribution",
        investor: "Multiple",
        amount: "RM 1,200,000",
        date: "2024-03-15",
        status: "Completed"
    }
]
