![Inventory: The product list with counts for products, low stock, out of stock and stock value at cost, and a status on each row.](.github/inventory.png)

# Inventory

An open source inventory system for a small shop or warehouse, with a stock list, a movement history for each product, supplier records and purchase orders. Use the inventory system as it is, or ask an AI agent such as Claude Code for each change your business needs.

**[Run the inventory system on your machine](https://elements.dev/apps/inventory)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Stock list.** Every product shows its SKU, supplier, cost, quantity on hand and reorder point. Tabs and a search box narrow the list to low stock or to one SKU, product or supplier.
- **Stock counts.** Staff record a count, damage or a sale on a product page. The page shows the new quantity before the change is saved.
- **Movement history.** Each product keeps every change to its quantity with the date, the reason, the amount and the person who made it.
- **Purchase orders.** A manager drafts an order for a supplier, adds lines and sends it. The supplier receives the order by email.
- **Receiving.** Staff receive an order line by line. The order moves from sent to partly received to received, and each product's quantity goes up.
- **Low stock digest.** Every morning at 7am each manager receives an email that lists the products at or under their reorder point.

## Elements

You continue building the inventory system with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This inventory system is built with these parts of Elements:

- **Live tables.** Products, stock movements and purchase orders update on every open screen when one person changes them.
- **Sign-in and sessions.** Manager and staff accounts. Staff count and receive stock, and managers also edit products and create orders.
- **Jobs and cron.** A background job emails each purchase order to its supplier, and a schedule runs the low stock digest every day at 7am.
- **Email.** The purchase order email for the supplier and the low stock email for each manager.
- **RPC functions.** The browser calls server functions directly, such as the functions that adjust stock and receive an order line.
- **Migrations.** SQL files define the tables and the sample data, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
