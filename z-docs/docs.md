# Test Blog Documentation

## Overview

This is a simple website test blog designed to demonstrate basic blog functionality using HTML.

## Features

- Static HTML pages
- Simple navigation
- Basic blog post layout

## File Structure

```
/blog2/
    ├── index.html         # Homepage
    ├── posts/             # Blog posts
    │    ├── post1.html
    │    └── post2.html
    ├── css/
    │    └── style.css     # Stylesheet
    └── docs.md            # Documentation
```

## Usage

1. Open `index.html` in your browser to view the homepage.
2. Click on post links to read individual blog posts.

## Customization

- Add new posts in the `posts/` directory.
- Update navigation in `index.html` as needed.
- Modify `css/style.css` for custom styles.

## License

This project is for testing and demonstration purposes.

## Example Code Snippets

### Basic HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Test Blog</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <header>
        <h1>Welcome to My Blog</h1>
        <nav>
            <a href="index.html">Home</a>
            <a href="posts/post1.html">Post 1</a>
        </nav>
    </header>
    <main>
        <p>This is a simple blog homepage.</p>
    </main>
</body>
</html>
```

### CSS Styling Example
```css
body {
    font-family: Arial, sans-serif;
    background: #f9f9f9;
    margin: 0;
    padding: 0;
}

header {
    background: #333;
    color: #fff;
    padding: 1em;
}

nav a {
    color: #fff;
    margin-right: 1em;
    text-decoration: none;
}
```

### Blog Post HTML Example
```html
<article>
    <h2>My First Blog Post</h2>
    <p>Date: 2025-12-11</p>
    <p>This is the content of my first post.</p>
</article>
```

## Screenshots

### Blog Header
<img src="screenshots/header.png" alt="Blog Header" width="400" />

### E-Card
<img src="screenshots/e-card.png" alt="E-Card" width="400" />

### JavaScript Buttons
<img src="screenshots/js-buttons.png" alt="Buttons" width="400" />

### Footer
<img src="screenshots/footer.png" alt="Footer" width="400" />