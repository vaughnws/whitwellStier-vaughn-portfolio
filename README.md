# VWS Portfolio 

## Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (for containerized deployment)
- npm or yarn package manager


1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5575`

### Available Scripts

- `npm run dev` - Start development server on port 5575
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks

## Docker Deployment

### Using Docker Compose

1. Build and start the container:
```bash
docker-compose up -d
```

2. Access the application at `http://localhost:5575`

3. Stop the container:
```bash
docker-compose down
```

### Using Docker directly

1. Build the image:
```bash
docker build -t vaughn-portfolio:latest .
```

2. Run the container:
```bash
docker run -d -p 5575:5575 --name portfolio vaughn-portfolio:latest
```

3. Stop and remove the container:
```bash
docker stop portfolio
docker rm portfolio
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

© 2025 Vaughn-WS. All rights reserved.
