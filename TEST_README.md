# TEST_README

Instructions for setting up the test environment and trying a few sample flows.

## Installation

1. Install Node.js 18+ and npm.
2. Clone this repository: `git clone <repo-url> && cd workspace`.
3. Install backend dependencies: `cd backend && npm install`.
4. Install client dependencies: `cd ../client && npm install`.

## Usage Examples

- **Start the backend locally**  
  `cd backend && npm run dev`

- **Start the client locally**  
  `cd client && npm run dev`

- **Hit a sample Contacts endpoint**  
  ```
  curl -X GET http://localhost:3000/contacts
  ```

- **Create a new Deal**  
  ```
  curl -X POST http://localhost:3000/deals \
    -H "Content-Type: application/json" \
    -d '{"name":"Sample Deal","value":1200}'
  ```
