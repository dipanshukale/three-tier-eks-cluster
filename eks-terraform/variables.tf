variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "ap-south-2"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "three-tier-eks-cluster"
}

variable "vpc_cidr" {
  description = "VPC CIDR"
  type        = string
  default     = "10.0.0.0/16"
}

variable "instance_type" {
  description = "EKS worker instance type"
  type        = string
  default     = "t3.medium"
}

variable "admin_cidr" {
  description = "Your public IP address with /32"
  type        = string
}

variable "key_name" {
  description = "Existing EC2 key pair name"
  type        = string
}