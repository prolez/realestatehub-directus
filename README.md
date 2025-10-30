# RealEstateHub - Directus Extensions

This project contains a set of custom Directus extensions specifically designed for the RealEstateHub platform, along with the Directus schema configuration.

## Schema Configuration

This repository includes a suggested Directus schema (`schema.json`) derived from code found in the workspace. It is meant as a starting point to recreate collections in Directus.

### Schema Notes
- `directus_files` is the built-in Directus files collection; fields referencing files use `directus_files` relations.
- Types are suggested (string, text, integer, float, boolean, json, relation, files). Adjust to your Directus version.
- Relations marked `one-to-many` or `many-to-one` indicate how records link; you may implement as relational fields or junction collections in Directus.

### Schema Setup Steps
- Review `schema.json` and adjust types / required flags.
- Use Directus Admin UI or Directus Collections API to create collections and fields.
- Import example data or run the scraper pointing to your Directus instance.

## Project Structure

```
📦 realestatehub-directus
┣ 📂 extensions
┃ ┣ 📂 displays              # Custom display components
┃ ┃ ┣ 📂 display-contact-mail-btn
┃ ┃ ┣ 📂 display-euro
┃ ┃ ┗ 📂 display-program-mail-btn
┃ ┣ 📂 endpoints             # Custom API endpoints
┃ ┃ ┣ 📂 custom
┃ ┃ ┣ 📂 mailer
┃ ┃ ┣ 📂 sitemap
┃ ┃ ┗ 📂 unsubscribe
┃ ┣ 📂 hooks                 # Automation hooks
┃ ┃ ┗ 📂 email-on-new-contact
┃ ┗ 📂 templates            # Email templates
┗ 📜 schema.json            # Directus schema configuration
```

## Features

### Custom Displays

- **display-contact-mail-btn**: Email button for contacts
- **display-euro**: Custom display for euro amounts
- **display-program-mail-btn**: Email button for programs

### Custom Endpoints

- **custom**: Generic custom endpoints
- **mailer**: Email sending management
- **sitemap**: Sitemap generation
- **unsubscribe**: Unsubscription management

### Hooks

- **email-on-new-contact**: Automated email sending when a new contact is created

### Email Templates

- Template for program mailings
- Template for general mailings
- Template for new contacts

## Installation

1. Clone this repository into your Directus extensions folder
2. Install dependencies:
```bash
npm install
```

## Configuration

The extensions are automatically loaded by Directus. Make sure the necessary environment variables are configured in your Directus `.env` file.

## Development

To develop new extensions:

1. Create a new folder in the appropriate directory (displays, endpoints, hooks)
2. Follow Directus file structure for the extension type
3. Make sure to follow Directus naming conventions

## License

This project is private and part of the RealEstateHub suite.
