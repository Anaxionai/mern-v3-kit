# Marketplace: an online market for local makers

One of the four capstone briefs. Read the [capstone README](../README.md) first: it explains the plan, the required parts and the AI rules.

## The problem

In Pune, home bakers, potters and handloom weavers sell through WhatsApp groups and Instagram messages. A buyer asks "Is this still available?", waits hours for an answer, and pays by UPI to a stranger with no record of the order. Makers keep stock in their heads, sell the last piece twice, and lose track of who has paid. A weekly street market brings sellers and buyers to one place; this product does the same online, for one city.

Give your product its own name, for example MakersMarket.

## The users

- **Buyer:** searches, buys, pays and follows an order, mostly on a phone.
- **Seller:** runs a shop, lists products with photos, packs orders and gets paid.
- **Admin:** keeps the market safe: hides a bad listing, suspends a seller, and reads the platform's takings.

## Core features

You need 10 to 15 stories in your plan; these 12 features give you more than enough. For the two "or" parts, pick one option and leave the other for a Stretch goal.

| # | Feature | What the user can do | Required part |
|---|---|---|---|
| 1 | Accounts and roles | Sign up and sign in as a buyer or a seller; the admin role is given, not chosen | Sign-in and roles |
| 2 | Shops and listings | A seller opens a shop and lists products with a price in rupees and the stock in hand | |
| 3 | Product photos | A seller uploads photos straight to storage; a worker makes a thumbnail | Uploads (option) |
| 4 | Search | A buyer filters by category, price and area, and searches by words with a MongoDB text index | |
| 5 | Cart and checkout | A buyer pays through MockPay, and a signed webhook confirms the payment | Payments (option) |
| 6 | Fair stock | When two buyers take the last item at once, exactly one order succeeds | |
| 7 | Order status | An order moves through placed, paid, packed, shipped, delivered or cancelled, as a state machine | |
| 8 | Seller payouts | A double-entry ledger records each sale, the 5% platform fee and each payout | Payments (option) |
| 9 | Live order updates | The buyer and the seller see an order's status change without a refresh | Live updates (option) |
| 10 | Ask the market | A buyer asks about shipping or returns and gets an answer that cites the market's policy page | AI answer (option) |
| 11 | Reviews | Only a buyer who received an item can review it, once | Sign-in and roles |
| 12 | Moderation | The admin hides a product or suspends a seller, and every action is logged | Sign-in and roles |

Word search (feature 4) uses a MongoDB text index, which was a P10 Stretch goal. If you did not build it then, your tasks add a short learn card first.

## The hard rule: never sell more items than the stock

When two buyers try to buy the last terracotta diya set in the same second, exactly one order succeeds. Stock never goes below zero.

- Keep `stock` as a whole number on each `products` document.
- Take stock with one conditional atomic update, as RailSeat took a seat in P3: `Product.updateOne({ _id: productId, stock: { $gte: quantity } }, { $inc: { stock: -quantity } })`. If it modified 0 documents, the API answers **409** `{ "error": "Sorry, this item has sold out" }`.
- Write the order and the stock change in one transaction, so a failed order never keeps the stock, and a cancelled order puts it back.
- Prove it with a test that sends 20 orders at once for a product with a stock of 1: exactly one 201 and nineteen 409, and the stock ends at 0.

## The platform parts

Every capstone has these three parts. For the marketplace they could look like this:

**Tests and a pipeline with infrastructure as code:**

- the race test above, with `MongoMemoryReplSet` as in RailSeat;
- a pipeline that tests, builds and scans the images;
- OpenTofu that creates the photos bucket and the $5 budget on the cloud lab.

**Containers and Kubernetes:**

- the web app, the API, a worker, MongoDB (a one-node replica set) and Redis in Compose;
- a Helm chart on k3d with 2 API replicas, probes and limits.

**Observability, a real deploy and a cost report:**

- a dashboard with orders an hour, failed payments and the p95 time of search, and an alert on failed webhooks;
- one deploy to AWS behind the $5 budget alarm, torn down the same day;
- a cost report.

## Data hints (MongoDB)

Your data model decides the details. These hints show one shape that works. Keep money in integer paise and stock as a whole number, and give every document a user owns that user's id.

| Collection | One document is | Embeds | References |
|---|---|---|---|
| `users` | one person who can sign in, with a `role`: `buyer`, `seller` or `admin` | — | — |
| `shops` | one seller's shop | the pickup area and the shop's policies: small, and read with the shop | `ownerId` |
| `products` | one listing, with `pricePaise` and `stock` | the photo keys (at most 5) | `shopId` |
| `orders` | one checkout, with its status | the order items, each with a copy of the price paid: the price of a listing can change later | `buyerId`, `shopId` |
| `ledgerEntries` | one movement of money: a sale, the platform fee or a payout | — | `orderId`, `shopId` |
| `webhookEvents` | one MockPay event already handled | — | `orderId` |
| `reviews` | one buyer's review of one delivered item | — | `productId`, `buyerId`, `orderId` |

```mermaid
erDiagram
  USERS ||--o| SHOPS : owns
  SHOPS ||--o{ PRODUCTS : lists
  USERS ||--o{ ORDERS : places
  SHOPS ||--o{ ORDERS : receives
  ORDERS ||--o{ LEDGER_ENTRIES : creates
  ORDERS ||--o{ WEBHOOK_EVENTS : "is confirmed by"
  PRODUCTS ||--o{ REVIEWS : gets
```

Indexes to start from (add the ones your own queries need):

| Collection | Keys | Options | Serves |
|---|---|---|---|
| `users` | `{ email: 1 }` | unique | sign-in |
| `products` | `{ name: 'text', description: 'text' }` | text index | word search (see feature 4) |
| `products` | `{ category: 1, area: 1, pricePaise: 1 }` | — | filter by category and area, sort or range on price (ESR) |
| `webhookEvents` | `{ eventId: 1 }` | unique | a repeated webhook changes nothing |
| `reviews` | `{ buyerId: 1, productId: 1 }` | unique | one review per buyer per item |

## Stretch ideas

- UPI QR checkout in Razorpay test mode.
- Discount coupons with a usage limit.
- A delivery partner role that marks orders picked up and delivered.
- A sales dashboard for each seller.
- Hindi and Marathi listings.

## What "done" looks like at the demo

In about 10 minutes, with two or three browsers open:

1. A seller lists a terracotta diya set at ₹450 with a photo and a stock of 1.
2. A buyer searches "terracotta" in Pune and finds it.
3. Two buyers try to buy the last set at once: exactly one order succeeds.
4. The winning buyer pays through MockPay. With the live option, the seller sees the order turn "paid" without a refresh. With the AI option, the buyer asks "Can I return a broken diya?" and gets an answer with a citation.
5. Show the ledger for the sale: ₹450 in, the ₹22.50 fee, and the seller's ₹427.50.
6. Show the pipeline run, the Helm release on k3d, and the dashboard during a short k6 test.
7. Show the cost report and the teardown evidence.

Two numbers to show: one order out of 20 in the race test, and the p95 time of search at 50 virtual users.

## Data and privacy

Use made-up sellers, buyers and products. Do not copy product photos or text from a real shop or marketplace website, and do not collect real addresses or phone numbers. Generate test data with a short script, and keep every secret out of Git.
