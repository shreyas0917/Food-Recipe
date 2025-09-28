# Contributing to Food Recipe App

Thank you for your interest in contributing to the Food Recipe App! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### 1. Fork the Repository
- Click the "Fork" button on the GitHub repository page
- Clone your fork locally:
  ```bash
  git clone https://github.com/yourusername/food-recipe-app.git
  cd food-recipe-app
  ```

### 2. Set Up Development Environment
```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm start
```

### 3. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 4. Make Your Changes
- Write clean, readable code
- Follow the existing code style
- Add comments for complex logic
- Test your changes thoroughly

### 5. Commit Your Changes
```bash
git add .
git commit -m "Add: Brief description of your changes"
```

### 6. Push and Create Pull Request
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 📋 Pull Request Guidelines

### Before Submitting
- [ ] Code follows the project's style guidelines
- [ ] Self-review of your code has been performed
- [ ] Code has been commented, particularly in hard-to-understand areas
- [ ] Corresponding changes to documentation have been made
- [ ] Changes generate no new warnings
- [ ] New and existing unit tests pass locally

### PR Description Template
```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested locally
- [ ] All tests pass
- [ ] No console errors

## Screenshots (if applicable)
Add screenshots to help explain your changes.

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code
- [ ] I have made corresponding changes to documentation
```

## 🎨 Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Use meaningful variable and function names
- Add PropTypes or TypeScript for type safety
- Use const/let instead of var
- Use template literals for string concatenation

### CSS
- Use meaningful class names
- Follow BEM methodology when possible
- Use CSS custom properties for theming
- Keep styles organized and commented

### File Organization
- Keep components small and focused
- Use descriptive file names
- Group related files together
- Keep imports organized

## 🐛 Reporting Bugs

### Before Reporting
1. Check if the bug has already been reported
2. Try to reproduce the bug
3. Check the browser console for errors

### Bug Report Template
```markdown
**Bug Description**
A clear description of what the bug is.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen.

**Actual Behavior**
What actually happened.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g. Windows, macOS, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]

**Additional Context**
Any other context about the problem.
```

## ✨ Feature Requests

### Before Requesting
1. Check if the feature has already been requested
2. Consider if it fits the project's scope
3. Think about implementation complexity

### Feature Request Template
```markdown
**Feature Description**
A clear description of the feature you'd like to see.

**Use Case**
Why would this feature be useful?

**Proposed Solution**
How do you think this should be implemented?

**Alternatives**
Any alternative solutions you've considered.

**Additional Context**
Any other context about the feature request.
```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests
- Write tests for new features
- Ensure tests are meaningful and not just for coverage
- Test edge cases and error conditions
- Use descriptive test names

## 📚 Documentation

### Code Documentation
- Comment complex logic
- Use JSDoc for functions
- Keep README.md updated
- Document API changes

### README Updates
- Update installation instructions
- Add new features to features list
- Update screenshots if UI changes
- Keep technology stack current

## 🏷️ Issue Labels

We use the following labels for issues:

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `question` - Further information is requested

## 🎯 Development Workflow

1. **Create Issue** - Discuss the feature/bug first
2. **Fork & Branch** - Create a feature branch
3. **Develop** - Write code and tests
4. **Test** - Ensure everything works
5. **Submit PR** - Create pull request
6. **Review** - Address feedback
7. **Merge** - Once approved, merge to main

## 📞 Getting Help

- **GitHub Issues** - For bugs and feature requests
- **Discussions** - For questions and general discussion
- **Email** - For private matters

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to the Food Recipe App! 🎉
