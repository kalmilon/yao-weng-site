terraform {
  required_version = ">= 1.8.0"

  required_providers {
    bunnynet = {
      source  = "BunnyWay/bunnynet"
      version = "~> 0.15.1"
    }
  }
}

provider "bunnynet" {}
