# Release Tag Viewer

A Next.js application that aggregates and displays Git tags from GitHub and GitLab repositories, organized by configurable tag groups.

## Features

- **Repository Management**: Configure multiple repositories with custom tag grouping patterns
- **Tag Grouping**: Organize tags using regular expressions (e.g., stable releases, beta releases, RC releases)
- **Multi-Platform Support**: Works with both GitHub and GitLab repositories
- **Responsive UI**: Clean, responsive interface built with Tailwind CSS
- **Real-time Data**: Fetches latest tags via GitHub/GitLab APIs

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd release_tag_viewer
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
pnpm build
pnpm start
```

## Docker Deployment

### Using Docker

1. Build the Docker image:
```bash
docker build -t release-tag-viewer .
```

2. Run the container:
```bash
docker run -p 3000:3000 release-tag-viewer
```

### Using Docker Compose

1. Run with Docker Compose:
```bash
docker-compose up -d
```

The `docker-compose.yml` automatically mounts `config.json` as a volume, allowing you to modify the configuration without rebuilding the image.

2. For custom configurations, copy the override example:
```bash
cp docker-compose.override.yml.example docker-compose.override.yml
# Edit docker-compose.override.yml with your custom settings
docker-compose up -d
```

3. Stop the application:
```bash
docker-compose down
```

### Configuration Updates

After modifying `config.json`, you can reload the configuration without restarting:

```bash
# Reload configuration cache
curl -X POST http://localhost:3000/api/config/reload
```

### Environment Variables

For production deployment, you can set environment variables for API tokens:

```bash
# GitHub Personal Access Token (optional, for higher rate limits)
docker run -p 3000:3000 -e GITHUB_TOKEN=your_token release-tag-viewer

# GitLab Personal Access Token (optional, for private repositories)  
docker run -p 3000:3000 -e GITLAB_TOKEN=your_token release-tag-viewer
```

Copy `.env.example` to `.env.local` and configure as needed.

## Configuration

The application reads repository configuration from a JSON file at runtime. Edit `config.json` in the project root:

```json
{
  "repositories": [
    {
      "id": "unique-id",
      "name": "Display Name", 
      "url": "https://github.com/owner/repo",
      "tagGroups": [
        {
          "name": "Stable Releases",
          "pattern": "^v\\d+\\.\\d+\\.\\d+$"
        },
        {
          "name": "Beta Releases",
          "pattern": "^v\\d+\\.\\d+\\.\\d+-beta\\.\\d+$"
        }
      ]
    }
  ]
}
```

### Custom Configuration Path

You can specify a custom configuration file path using the `CONFIG_PATH` environment variable:

```bash
# Use custom config file
export CONFIG_PATH=/path/to/your/custom-config.json

# Or with Docker
docker run -p 3000:3000 -e CONFIG_PATH=/app/custom-config.json release-tag-viewer
```

### Tag Group Patterns

Use regular expressions to define which tags belong to each group:

- `^v\\d+\\.\\d+\\.\\d+$` - Stable releases (v1.0.0, v2.1.3)
- `^v\\d+\\.\\d+\\.\\d+-beta\\.\\d+$` - Beta releases (v1.0.0-beta.1)
- `^v\\d+\\.\\d+\\.\\d+-rc\\.\\d+$` - Release candidates (v1.0.0-rc.1)
- `^v\\d+\\.\\d+\\.\\d+-alpha` - Alpha releases (v1.0.0-alpha.1)

## API Endpoints

- `GET /api/tags/[repositoryId]` - Fetches and groups tags for a specific repository

## Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── api/tags/          # API routes for tag fetching
│   ├── repository/[id]/   # Repository detail pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage (repository list)
├── components/            # Reusable React components
├── config/               # Repository configuration
├── lib/                  # Utility libraries (GitHub/GitLab clients)
└── types/                # TypeScript type definitions
```

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **GitHub API** - For fetching GitHub repository tags
- **GitLab API** - For fetching GitLab repository tags

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting: `pnpm lint`
5. Submit a pull request