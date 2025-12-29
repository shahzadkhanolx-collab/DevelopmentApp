
# HU Stats Guru

A high-performance analytics engine for university data (Students, Faculty, and Staff).

## How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment to GitHub Pages

Since this is a Vite project, you can deploy it using GitHub Actions:

1. Go to your GitHub Repository **Settings**.
2. Click on **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Create a new file in your repo: `.github/workflows/deploy.yml` and follow the [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages).

## Features
- **Exhaustive Data**: Guarantees data for every combination (e.g., Computer Science 2023).
- **Multi-Role Support**: Switch between Student, Faculty, and Staff analytics.
- **Deep Filtering**: Filter by GPA, Batch, Rank, Publications, Shift, and more.
