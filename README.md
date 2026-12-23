<br>

<div align="center">
	<img src="src/assets/logo.svg">
</div>

# Blink - Instant editing

Blink is a working browser-based note taking application built using SurrealDB for demonstration purposes. This project highlights the integration of SurrealDB in a larger projects, combining the power of TanStack Query and SurrealDB.

Explore Blink at https://blink-surrealdb.netlify.app/

## Technical breakdown

- **React**: Frontend framework
- **Mantine**: UI Framework
- **TanStack Query**: Making it easy to execute async requests
- **SurrealDB**: The most powerful multi-modal database, running in a web worker and storing data in the browser's Origin Private File System

---

## How to Run This Beauty

### Prerequisites

Make sure you have the following installed:
- [Bun](https://bunjs.org/)

### Installation

Follow these steps to get the project up and running:

1. Clone the repo:
   ```bash
   git clone https://github.com/your-repo/blink.git
   cd blink
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Start the development server
   ```
   bun dev
   ```

7. Open your browser at [http://localhost:5173](http://localhost:5173)

---

## File Structure

This diagram explains the file structure of the project

```
/src
├── /assets - Contains all the assets used in the project
├── /components - Contains all the components used in the project
├── /queries - TanStack Query queries
├── /schema - The SurrealDB schema migration files
├── /styles - Global styles
├── /typings - TypeScript typings
├── /utils - Utility functions
└── index.tsx - The entry point of the application
```
