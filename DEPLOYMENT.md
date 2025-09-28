# 🚀 Deployment Guide

This guide covers different ways to deploy your Food Recipe App to various platforms.

## 📋 Prerequisites

- Node.js (v14 or higher)
- Git repository
- Supabase account and project
- Environment variables configured

## 🌐 Deployment Options

### 1. Vercel (Recommended)

Vercel is the easiest way to deploy React applications.

#### Steps:
1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository

3. **Configure Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add:
     ```
     REACT_APP_SUPABASE_URL=your_supabase_url
     REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

4. **Deploy**
   - Click "Deploy"
   - Your app will be available at `https://your-app.vercel.app`

### 2. Netlify

#### Steps:
1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository

3. **Configure Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add your Supabase credentials

4. **Custom Domain (Optional)**
   - Go to Domain Settings
   - Add your custom domain

### 3. GitHub Pages

#### Steps:
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add Deploy Script**
   Update `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Select "gh-pages" branch
   - Your app will be at `https://username.github.io/repository-name`

### 4. Heroku

#### Steps:
1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

3. **Add Buildpack**
   ```bash
   heroku buildpacks:set https://github.com/mars/create-react-app-buildpack.git
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set REACT_APP_SUPABASE_URL=your_url
   heroku config:set REACT_APP_SUPABASE_ANON_KEY=your_key
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### 5. AWS S3 + CloudFront

#### Steps:
1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Upload to S3**
   - Create S3 bucket
   - Upload `build` folder contents
   - Configure for static website hosting

3. **Set Up CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain

## 🔧 Environment Variables

### Required Variables:
```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Getting Supabase Credentials:
1. Go to your Supabase project dashboard
2. Go to Settings → API
3. Copy the Project URL and anon public key

## 📱 Mobile Deployment

### PWA (Progressive Web App)
1. **Add PWA Support**
   ```bash
   npm install --save-dev workbox-webpack-plugin
   ```

2. **Configure Service Worker**
   - Add `public/manifest.json`
   - Configure service worker
   - Add offline support

3. **Deploy as PWA**
   - Users can install the app
   - Works offline
   - Native app-like experience

## 🔍 Performance Optimization

### Build Optimization:
```bash
# Analyze bundle size
npm run build
npx serve -s build

# Check for unused dependencies
npx depcheck
```

### Image Optimization:
- Use WebP format for images
- Implement lazy loading
- Optimize image sizes
- Use CDN for static assets

## 🚨 Troubleshooting

### Common Issues:

1. **Build Fails**
   - Check Node.js version
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall

2. **Environment Variables Not Working**
   - Ensure variables start with `REACT_APP_`
   - Restart development server
   - Check deployment platform settings

3. **Routing Issues**
   - Configure redirects for SPA
   - Use `_redirects` file for Netlify
   - Configure server for client-side routing

### Platform-Specific Issues:

#### Vercel:
- Check build settings
- Verify environment variables
- Check function timeout limits

#### Netlify:
- Add `_redirects` file for SPA routing
- Check build command and publish directory
- Verify environment variables

#### Heroku:
- Check buildpack compatibility
- Monitor build logs
- Verify environment variables

## 📊 Monitoring

### Analytics:
- Google Analytics
- Vercel Analytics
- Netlify Analytics

### Performance:
- Lighthouse audits
- Core Web Vitals
- Bundle size monitoring

## 🔄 Continuous Deployment

### GitHub Actions:
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 🎯 Best Practices

1. **Security**
   - Never commit environment variables
   - Use HTTPS in production
   - Implement proper CORS settings

2. **Performance**
   - Optimize images
   - Use CDN for static assets
   - Implement caching strategies

3. **Monitoring**
   - Set up error tracking
   - Monitor performance metrics
   - Implement logging

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Search existing GitHub issues
3. Create a new issue with details
4. Contact the maintainers

---

Happy deploying! 🚀
