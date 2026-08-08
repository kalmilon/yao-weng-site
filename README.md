# Yao Weng — personal site

A deliberately lightweight personal site with no runtime dependencies, no third-party trackers, and no framework payload. It builds to plain static files and is ready for Bunny Storage + Bunny CDN.

## Local development

Bun 1.3 or newer is the only requirement.

```sh
bun run dev
```

There is no install step: the site and its tooling use only Bun’s built-in APIs.

Open <http://127.0.0.1:4173>. The preview server rebuilds once at startup; restart it after editing. The editable site lives in `site/`.

Before committing:

```sh
bun run check
bun run deploy:bunny:dry
```

## What is already wired

- Responsive, accessible one-page portfolio and custom 404 page
- Light/dark theme, reduced-motion support, and zero external font or script requests
- Deterministic static build into `dist/`
- Build tests for links, anchors, manifest validity, and a 180 KiB size budget
- GitHub Actions quality checks on every branch
- A production workflow that uploads to Bunny Storage, purges the Pull Zone cache, and verifies the CDN URL
- Optional Terraform for a Johannesburg Storage Zone connected to a global Standard Pull Zone

## Create the Bunny account and CDN

1. [Create a Bunny account](https://dash.bunny.net/auth/register) and confirm the verification email. Bunny currently provides a 14-day trial with $20 credit and does not require a card; adding billing details is optional and increases trial credit.
2. Choose one setup route:
   - **Reproducible:** follow [`infra/bunny/README.md`](infra/bunny/README.md) to create the Storage and Pull Zones with Terraform.
   - **Dashboard:** create a Standard Storage Zone, choose Johannesburg as its primary region, then create a Standard Pull Zone whose origin type is that Storage Zone.
3. In the Storage Zone **Access → API / HTTP** page, note the zone name, password, and regional endpoint. The upload credential is the Storage Zone password—not the account API key.
4. Configure these GitHub repository values:

   | Kind | Name | Value |
   | --- | --- | --- |
   | Secret | `BUNNY_STORAGE_PASSWORD` | Storage Zone password from its Access page |
   | Secret | `BUNNY_API_KEY` | Account API key; used only to purge CDN cache |
   | Variable | `BUNNY_STORAGE_ZONE` | Storage Zone name |
   | Variable | `BUNNY_STORAGE_ENDPOINT` | Regional API hostname, e.g. `jh.storage.bunnycdn.com` |
   | Variable | `BUNNY_PULL_ZONE_ID` | Numeric Pull Zone ID |
   | Variable | `BUNNY_CDN_URL` | `https://<pull-zone>.b-cdn.net` |
   | Variable | `BUNNY_DEPLOY_ENABLED` | `true` after all values above are ready |

5. Run **Deploy to Bunny CDN** manually in GitHub Actions for the first release. Later pushes to `main` deploy automatically while `BUNNY_DEPLOY_ENABLED` is `true`.

The deploy command can also run locally. Copy `.env.example` to `.env`, fill in the credentials, and run `bun run deploy:bunny`. Bun loads `.env` automatically, and the file is ignored by Git.

## Domain and cache notes

The first release works at the Pull Zone’s `*.b-cdn.net` URL. To use a custom domain, add it under the Pull Zone’s **Hostnames**, point a CNAME to the Bunny hostname, then enable Bunny’s free SSL certificate. A root/apex domain may need an ALIAS/ANAME record or Bunny DNS, depending on the registrar.

The site uses regular file paths and in-page anchors, so it does not need an SPA fallback Edge Rule. Deployments upload every built file and then purge the whole Pull Zone. Removed files are not automatically deleted from Storage; remove old files in the Storage browser if the source tree ever drops an asset.

## Bunny references

- [Account quickstart](https://bunny.net/docs/quickstart)
- [Static frontend hosting](https://docs.bunny.net/storage/static-site-hosting)
- [Storage API over HTTP](https://docs.bunny.net/storage/http)
- [CDN Pull Zone quickstart](https://docs.bunny.net/cdn/quickstart)
- [Cache purge API](https://docs.bunny.net/cdn/purge-cache)
- [Billing and the account-wide $1 monthly minimum](https://docs.bunny.net/billing/add-funds)

## Personalise the copy

The first version synthesises public-safe details from Yao’s local project documentation, Git history, and public professional profile. It intentionally excludes private correspondence, financial/identity records, credentials, and personal details that do not belong on a public site. Before launch, review the project wording, contact email, and social links in `site/index.html`. A custom domain and social-preview image can be added once the final domain is known.
