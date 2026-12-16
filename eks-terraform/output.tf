output "eks_cluster_name" {
  value = aws_eks_cluster.main.name
}

output "eks_cluster_endpoint" {
  value = aws_eks_cluster.main.endpoint
}

output "ec2_public_ip" {
  value = aws_instance.admin.public_ip
}

output "worker_node_group" {
  value = aws_eks_node_group.workers.node_group_name
}

output "vpc_id" {
  value = aws_vpc.main.id
}