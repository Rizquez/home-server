# Access portal

Web portal to centralize access to Home Server applications.

Developed using React, TypeScript, and Tailwind CSS. The portal functions as an application directory: it does not handle authentication, sessions, or data from the linked services.

## Local development

> [!IMPORTANT]
> **Requirements:** Node.js and npm, in versions compatible with Vite; `make` is optional.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### Using the Makefile

The project includes a `Makefile` with shortcuts for the most common tasks, so you can use either `npm run` or `make`:

```bash
make i     # npm install
make run   # npm run dev
```

### Other available commands

| npm command            | make command        | Description                                       |
| ---------------------- | ------------------- | ------------------------------------------------- |
| `npm run build`        | `make build`        | Check TypeScript and build the production version |
| `npm run preview`      | `make preview`      | Preview the production build                      |
| `npm run lint`         | `make lint`         | Run ESLint                                        |
| `npm run format`       | `make format`       | Format the code with Prettier                     |
| `npm run format:check` | `make format-check` | Check the format without modifying the files      |
