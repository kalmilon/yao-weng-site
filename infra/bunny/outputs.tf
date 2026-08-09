output "storage_zone_name" {
  description = "Set this as the BUNNY_STORAGE_ZONE GitHub variable."
  value       = bunnynet_storage_zone.site.name
}

output "storage_zone_password" {
  description = "Set this as the BUNNY_STORAGE_PASSWORD GitHub secret. It is also stored in Terraform state."
  value       = bunnynet_storage_zone.site.password
  sensitive   = true
}

output "storage_endpoint" {
  description = "Set this as the BUNNY_STORAGE_ENDPOINT GitHub variable."
  value       = local.storage_endpoints[var.primary_region]
}

output "pull_zone_id" {
  description = "Set this as the BUNNY_PULL_ZONE_ID GitHub variable."
  value       = bunnynet_pullzone.site.id
}

output "cdn_url" {
  description = "Default Bunny CDN URL for the site."
  value       = "https://${bunnynet_pullzone.site.name}.b-cdn.net"
}
