# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Quote form email

The quote form posts to `public/api/send-quote.php`, which sends submissions to
`78muzammil95@gmail.com` using PHPMailer over authenticated SMTP. Install the
PHP dependency with `composer install --no-dev --optimize-autoloader`.

Set these environment variables in the PHP hosting control panel:

- `SMTP_HOST`: outgoing mail server hostname
- `SMTP_PORT`: usually `587` for TLS or `465` for SSL
- `SMTP_ENCRYPTION`: `tls` or `ssl`
- `SMTP_USERNAME`: SMTP account username
- `SMTP_PASSWORD`: SMTP password or app password
- `AF_CREATION_MAIL_FROM`: verified sender address; defaults to `SMTP_USERNAME`

For example, use the actual values provided by your mail host:

```text
SMTP_HOST=smtp.your-mail-host.com
SMTP_PORT=587
SMTP_ENCRYPTION=tls
SMTP_USERNAME=info@afcreation.co.in
SMTP_PASSWORD=your-app-password
AF_CREATION_MAIL_FROM=info@afcreation.co.in
```

Keep SMTP credentials in server environment settings, never in React code or a
file under `public`. Build with `npm run build`, upload the generated `dist`
contents to the PHP document root, and upload the Composer `vendor` directory
one level above that document root. The endpoint loads
`../vendor/autoload.php` from outside the public directory.

The production canonical URL is `https://arcreation.elitewebs.in/`. The public
`.htaccess` file routes React pages to `index.html` while leaving real files and
the PHP API endpoint available. Enable SSL for the domain on the hosting
account before sharing the HTTPS URL.

For local development, run the PHP endpoint and Vite in separate terminals:

```sh
composer install
php -S 127.0.0.1:8000 -t public
npm run dev
```

Configure the same SMTP environment variables for the PHP process before
starting the local server.
