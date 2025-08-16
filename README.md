# Podcast API

A simple Node.js REST API for listing and filtering podcast episodes made with Typescript without frameworks.

## Features

- List all podcast episodes
- Filter episodes by podcast name
- Structured response with status codes

## Project Structure

```
.env
.gitignore
package.json
tsconfig.json
docs/
src/
  app.ts
  server.ts
  controllers/
    podscasts-controller.ts
  models/
    podcast-model.ts
    podcast-transfer-model.ts
  repositories/
    podcasts-repository.ts
    podcasts.json
  routes/
    routes.ts
  services/
    filter-episodes-service.ts
    list-episodes-service.ts
  utils/
    content-type.ts
    http-methods.ts
    status-code.ts
```

## Getting Started

### Prerequisites

- Node.js version >= 18
- npm

### Installation

```sh
npm install
```

### Running the Server

Start the development server:

```sh
npm run start:dev
```

Or run with file watching:

```sh
npm run start:watch
```

The server will run on the port specified in `.env` (default: 3636).

### API Endpoints

#### List Episodes

- **GET** `/api/list`
- Returns all podcast episodes.

#### Filter Episodes

- **GET** `/api/episode?p={podcastName}`
- Returns episodes filtered by podcast name.

## Example Request

```sh
curl "http://localhost:3636/api/episode?p=Tech Talks"
