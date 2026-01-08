# Static Site Template

This is a template repository for creating static websites with automated deployment to Kubernetes.

## Quick Start

This repository is designed to be used as a template by [site-factory](https://github.com/omniatix/site-factory).

```bash
# Create a new site using site-factory CLI
site-factory create-site --domain "mysite.com" --name "mysite"
```

## Manual Setup

If setting up manually:

1. Replace all placeholders in the files:
   - `SITE_NAME_PLACEHOLDER` - Your site identifier (e.g., `mysite`)
   - `DOMAIN_PLACEHOLDER` - Your primary domain (e.g., `mysite.com`)
   - `WWW_DOMAIN_PLACEHOLDER` - Your www domain (e.g., `www.mysite.com`)
   - `NAMESPACE_PLACEHOLDER` - Kubernetes namespace (e.g., `site-mysite`)

2. Configure GitHub Secrets:
   - `KUBECONFIG` - Base64-encoded kubeconfig file
   - `CLOUDFLARE_ZONE_ID` (optional) - Cloudflare Zone ID
   - `CLOUDFLARE_API_TOKEN` (optional) - Cloudflare API token
   - `TELEGRAM_BOT_TOKEN` (optional) - Telegram bot token
   - `TELEGRAM_CHAT_ID` (optional) - Telegram chat ID

3. Create the Kubernetes namespace:
   ```bash
   kubectl create namespace site-mysite
   kubectl create secret docker-registry ghcr-secret \
     -n site-mysite \
     --docker-server=ghcr.io \
     --docker-username=YOUR_USERNAME \
     --docker-password=YOUR_GITHUB_TOKEN
   ```

4. Push to `main` branch to trigger deployment.

## Project Structure

```
.
├── .github/workflows/
│   └── deploy.yaml         # CI/CD workflow
├── k8s/
│   ├── deployment.yaml     # Kubernetes deployment
│   ├── service.yaml        # Kubernetes service
│   └── ingress.yaml        # Kubernetes ingress
├── src/
│   ├── index.html          # Main page
│   ├── css/                # Stylesheets
│   ├── js/                 # JavaScript
│   └── assets/             # Images, fonts, etc.
├── site.yaml               # Site configuration
├── Dockerfile              # Container build
└── README.md
```

## Customization

### Content

Edit files in `src/` to customize your website content.

### Styling

The CSS uses CSS custom properties (variables) defined in `src/css/variables.css`:

```css
:root {
  --primary-color: #4f46e5;
  --text-color: #1e293b;
  --background-color: #ffffff;
  /* ... */
}
```

### Configuration

Edit `site.yaml` to change:
- Kubernetes resource limits
- Number of replicas
- Cloudflare settings
- Notification preferences

## Deployment

Deployment is automated via GitHub Actions. Every push to `main` triggers:

1. Build Docker image
2. Push to GitHub Container Registry
3. Deploy to Kubernetes
4. Purge Cloudflare cache (if configured)
5. Send Telegram notification (if configured)
6. Create Git tag

## Local Development

```bash
# Serve locally with Python
python3 -m http.server 8080 -d src

# Or with Docker
docker build -t mysite .
docker run -p 8080:80 mysite
```

## License

MIT License
