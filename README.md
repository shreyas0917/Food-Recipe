# 🍽️ Food Recipe App

A modern, responsive React application for sharing and discovering delicious recipes. Built with React, Supabase, and modern web technologies.

![Food Recipe App](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=for-the-badge&logo=supabase)
![React Router](https://img.shields.io/badge/React_Router-6.8.1-red?style=for-the-badge&logo=react-router)

## ✨ Features

### 🎯 **Core Functionality**
- **Browse Recipes**: Discover a collection of delicious meals with beautiful images
- **Share Recipes**: Upload and share your favorite recipes with the community
- **Recipe Details**: View detailed instructions and cooking information
- **Community Stats**: See total recipes, chefs, and community engagement
- **Responsive Design**: Perfect experience on desktop, tablet, and mobile

### 🎨 **Modern UI/UX**
- **Glass Morphism Effects**: Beautiful backdrop blur and transparency
- **Smooth Animations**: Elegant transitions and hover effects
- **Gradient Design**: Modern color schemes and visual appeal
- **Loading States**: Professional loading spinners and placeholders
- **Error Handling**: Graceful error states with retry functionality

### 📱 **Responsive Features**
- **Mobile-First Design**: Optimized for all screen sizes
- **Touch-Friendly Interface**: Easy navigation on mobile devices
- **Adaptive Layouts**: Flexible grid systems that adapt to content
- **Performance Optimized**: Fast loading and smooth interactions

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/food-recipe-app.git
   cd food-recipe-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_SUPABASE_URL=your_supabase_url
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ Technology Stack

### **Frontend**
- **React 18.2.0** - Modern React with hooks and functional components
- **React Router DOM 6.8.1** - Client-side routing and navigation
- **CSS3** - Modern styling with flexbox, grid, and animations
- **JavaScript ES6+** - Modern JavaScript features

### **Backend & Database**
- **Supabase** - Backend-as-a-Service with PostgreSQL database
- **Supabase Storage** - Image upload and management
- **Real-time Database** - Live data synchronization

### **Development Tools**
- **Create React App** - Development and build tooling
- **npm** - Package management
- **Git** - Version control

## 📁 Project Structure

```
food-recipe-app/
├── public/
│   ├── images/          # Recipe images
│   └── index.html       # HTML template
├── src/
│   ├── components/      # Reusable components
│   │   ├── ErrorBoundary.js
│   │   ├── ImagePicker.js
│   │   ├── ImageSlideshow.js
│   │   ├── LoadingSpinner.js
│   │   ├── MainHeader.js
│   │   ├── MealItem.js
│   │   ├── MealsFormSubmit.js
│   │   ├── MealsGrid.js
│   │   └── NavLink.js
│   ├── pages/           # Page components
│   │   ├── CommunityPage.js
│   │   ├── HomePage.js
│   │   ├── MealDetailPage.js
│   │   ├── MealsPage.js
│   │   ├── NotFoundPage.js
│   │   └── ShareMealPage.js
│   ├── lib/             # Utility functions
│   │   ├── meals.js     # Meal data management
│   │   └── supabase.js  # Supabase configuration
│   ├── App.js           # Main app component
│   ├── App.css          # Global styles
│   ├── index.js         # App entry point
│   └── index.css        # Base styles
├── package.json          # Dependencies and scripts
└── README.md            # Project documentation
```

## 🎨 Key Components

### **MainHeader**
- Responsive navigation with mobile menu
- Logo and navigation links
- Active state highlighting

### **MealItem**
- Recipe card with image, title, and description
- Loading states and error handling
- Responsive design with hover effects

### **ImageSlideshow**
- Rotating image carousel on homepage
- Smooth transitions and animations
- Optimized image loading

### **ShareMealPage**
- Recipe submission form
- Image upload with preview
- Form validation and error handling

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App
npm run eject
```

## 🌐 Deployment

### **Vercel (Recommended)**
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### **Netlify**
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure environment variables
4. Deploy

### **Manual Deployment**
1. Run `npm run build`
2. Upload the `build` folder to your hosting provider
3. Configure your server to serve the React app

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📱 Features in Detail

### **Homepage**
- Hero section with image slideshow
- Call-to-action buttons
- Community statistics
- Responsive design

### **Browse Meals**
- Grid layout of recipe cards
- Loading states and error handling
- Search and filter functionality
- Infinite scroll (optional)

### **Share Recipe**
- Multi-step form with validation
- Image upload with preview
- Real-time form feedback
- Success/error messaging

### **Recipe Details**
- Full recipe information
- High-quality images
- Cooking instructions
- Author information

### **Community Page**
- Statistics dashboard
- Community features
- Call-to-action sections

## 🎯 Performance Optimizations

- **React.memo()** for component optimization
- **Lazy loading** for images
- **Code splitting** for better performance
- **Optimized images** with proper sizing
- **Efficient state management**

## 🚨 Error Handling

- **Error Boundaries** for React error catching
- **404 Page** for unknown routes
- **Loading States** for better UX
- **Fallback Data** when database is unavailable
- **Graceful Degradation** for offline scenarios

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- **Supabase** for the amazing backend service
- **React Team** for the excellent framework
- **Community** for inspiration and feedback

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact me at your.email@example.com
- Check the documentation

---

⭐ **Star this repository if you found it helpful!**

![GitHub stars](https://img.shields.io/github/stars/yourusername/food-recipe-app?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/food-recipe-app?style=social)