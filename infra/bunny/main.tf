locals {
  storage_endpoints = {
    DE  = "storage.bunnycdn.com"
    UK  = "uk.storage.bunnycdn.com"
    NY  = "ny.storage.bunnycdn.com"
    LA  = "la.storage.bunnycdn.com"
    SG  = "sg.storage.bunnycdn.com"
    SE  = "se.storage.bunnycdn.com"
    BR  = "br.storage.bunnycdn.com"
    JH  = "jh.storage.bunnycdn.com"
    SYD = "syd.storage.bunnycdn.com"
  }
}

resource "bunnynet_storage_zone" "site" {
  name                 = var.site_name
  region               = var.primary_region
  zone_tier            = "Standard"
  replication_regions  = var.replication_regions
  custom_404_file_path = "/404.html"
  rewrite_404_to_200   = false
}

resource "bunnynet_pullzone" "site" {
  name = var.site_name

  origin {
    type        = "StorageZone"
    storagezone = bunnynet_storage_zone.site.id
  }

  routing {
    tier  = "Standard"
    zones = var.cdn_regions
  }

  block_post_requests           = true
  cache_enabled                 = true
  cache_errors                  = false
  cache_expiration_time         = 86400
  cache_expiration_time_browser = 3600
  cache_stale                   = ["offline", "updating"]
  log_anonymized                = true
  log_enabled                   = false
  strip_cookies                 = true
}
