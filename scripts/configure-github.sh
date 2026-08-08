#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
terraform_dir="$repo_root/infra/bunny"

for command_name in gh terraform; do
  if ! command -v "$command_name" >/dev/null 2>&1; then
    echo "Required command not found: $command_name" >&2
    exit 1
  fi
done

if [[ -z "${BUNNYNET_API_KEY:-}" ]]; then
  echo "Set BUNNYNET_API_KEY before running this script." >&2
  exit 1
fi

gh auth status >/dev/null

if [[ ! -f "$terraform_dir/terraform.tfstate" ]]; then
  echo "No Terraform state found. Run terraform apply in infra/bunny first." >&2
  exit 1
fi

cd "$terraform_dir"

terraform output -raw storage_zone_password | gh secret set BUNNY_STORAGE_PASSWORD
printf '%s' "$BUNNYNET_API_KEY" | gh secret set BUNNY_API_KEY

gh variable set BUNNY_STORAGE_ZONE --body "$(terraform output -raw storage_zone_name)"
gh variable set BUNNY_STORAGE_ENDPOINT --body "$(terraform output -raw storage_endpoint)"
gh variable set BUNNY_PULL_ZONE_ID --body "$(terraform output -raw pull_zone_id)"
gh variable set BUNNY_CDN_URL --body "$(terraform output -raw cdn_url)"
gh variable set BUNNY_DEPLOY_ENABLED --body "true"

echo "GitHub Actions is configured for Bunny deployment."
