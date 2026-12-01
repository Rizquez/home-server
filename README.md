# 🌐 Home server

Configuring and deploying applications hosted on a home server (Ubuntu Server).

## 📂 Structure

On the server:

```bash
/srv/peka/
├── apps/       # Applications
├── data/       # Persistent data
├── backups/    # Backups
└── scripts/    # Maintenance scripts
```

In this repository:

```bash
home-server/
├── .github/
│   ├── workflows/...
│   └── CODEOWNERS
├── apps/
│   ├── household-economics/...
│   ├── photocraft/...
│   └── vectorcraft/...
├── scripts/
│   ├── clean-macos.sh
│   └── README.md
├── web/...                     # web portal built using React
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Initial setup

In a new installation, create the following directories:

```bash
sudo mkdir -p /srv/peka/{apps,data,backups,scripts}
sudo chown peka:peka /srv/peka /srv/peka/{apps,data,backups,scripts}
sudo chmod 750 /srv/peka /srv/peka/{apps,data,backups,scripts}
```

> [!NOTE]
> Deployment and specific maintenance commands are documented in the `README` file for each application or script.

## 🔒 License

This project is licensed under the **MIT License**, which allows its use, distribution, and modification under the conditions specified in the `LICENSE` file.