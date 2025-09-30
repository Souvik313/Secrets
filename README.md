# Lisper - Secrets Project

Lisper is a simple web application that displays random secrets fetched from the [Secrets API](https://secrets-api.appbrewery.com). Each secret is shown with the username of the person who submitted it.

## Features

- Fetches and displays a random secret on page load
- Stylish card UI with animated gradients
- Responsive design using custom fonts

## Technologies Used

- [Express](https://expressjs.com/) for the server
- [EJS](https://ejs.co/) for templating
- [Axios](https://axios-http.com/) for API requests
- [Body-Parser](https://www.npmjs.com/package/body-parser) for parsing form data
- Custom CSS for styling

## Getting Started

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd secrets_project
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Start the server:
   ```sh
   node index.js
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
secrets_project/
  index.js
  package.json
  public/
    images/
      whisper-img.jpg
    styles/
      main.css
  views/
    index.ejs
```

## License

This project is licensed under the ISC License.