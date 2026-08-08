# Bunny infrastructure

This Terraform configuration creates two resources:

1. A Standard Bunny Storage Zone, with Johannesburg (`ZA`) as the default primary region.
2. A Standard Pull Zone connected directly to that storage.

It does not manage a custom domain because the domain has not been chosen yet.

## Apply

Create an account, verify its email address, and copy the account API key from the Bunny dashboard. The provider requires the main account API key; team-member keys are not supported by the provider.

```sh
export BUNNYNET_API_KEY="your-account-api-key"
cp example.tfvars terraform.tfvars
terraform init
terraform plan
terraform apply
```

The default `site_name` must be globally available. Change it in `terraform.tfvars` if Bunny reports a conflict.

The generated state contains the Storage Zone password. State and `.tfvars` files are gitignored; keep backups encrypted and never commit them.

## Connect GitHub Actions

After `terraform apply`, authenticate GitHub CLI and run this from the repository root:

```sh
./scripts/configure-github.sh
```

That script reads the Terraform outputs, stores credentials as GitHub Actions secrets, stores non-secret identifiers as repository variables, and enables deploys from `main`.

## Custom domain later

In Bunny, open the Pull Zone, choose **Hostnames**, add the domain, create the requested CNAME at the DNS provider, and enable the free SSL certificate. Keep the default `*.b-cdn.net` hostname until DNS and HTTPS are confirmed.
