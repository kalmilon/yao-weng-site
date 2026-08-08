variable "site_name" {
  description = "Globally unique Bunny Storage/Pull Zone name. Lowercase letters and numbers only."
  type        = string
  default     = "yaoweng"

  validation {
    condition     = can(regex("^[a-z0-9]+$", var.site_name))
    error_message = "site_name must contain only lowercase letters and numbers."
  }
}

variable "primary_region" {
  description = "Bunny Storage primary region. ZA is Johannesburg."
  type        = string
  default     = "ZA"

  validation {
    condition     = contains(["DE", "UK", "NY", "LA", "SG", "SE", "BR", "ZA", "SYD"], var.primary_region)
    error_message = "Choose a supported Bunny Standard Storage region."
  }
}

variable "replication_regions" {
  description = "Optional additional Bunny Storage replication regions. Each adds storage cost."
  type        = set(string)
  default     = []
}

variable "cdn_regions" {
  description = "CDN pricing regions to enable. Disabled regions route to the nearest enabled region."
  type        = set(string)
  default     = ["AF", "ASIA", "EU", "SA", "US"]

  validation {
    condition     = length(setsubtract(var.cdn_regions, ["AF", "ASIA", "EU", "SA", "US"])) == 0
    error_message = "cdn_regions may contain AF, ASIA, EU, SA, and US."
  }
}
