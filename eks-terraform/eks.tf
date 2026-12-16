resource "aws_eks_cluster" "main" {
  name     = var.project_name
  role_arn = aws_iam_role.eks_cluster.arn

  vpc_config {
    subnet_ids = aws_subnet.public[*].id

    security_group_ids = [
      aws_security_group.eks.id
    ]

    endpoint_public_access  = false
    endpoint_private_access = true

    public_access_cidrs = [var.admin_cidr]
  }

  access_config {
    authentication_mode = "API"
  }

  depends_on = [
    aws_iam_role_policy_attachment.eks_cluster
  ]

  tags = {
    Name = var.project_name
  }
}


# Two EKS Worker Nodes

resource "aws_eks_node_group" "workers" {
  cluster_name    = aws_eks_cluster.main.name
  node_group_name = "${var.project_name}-workers"
  node_role_arn   = aws_iam_role.eks_nodes.arn

  subnet_ids = aws_subnet.public[*].id

  instance_types = [var.instance_type]
  capacity_type  = "ON_DEMAND"

  scaling_config {
    desired_size = 2
    min_size     = 2
    max_size     = 2
  }

  depends_on = [
    aws_iam_role_policy_attachment.worker_node,
    aws_iam_role_policy_attachment.cni,
    aws_iam_role_policy_attachment.ecr
  ]

  tags = {
    Name = "${var.project_name}-workers"
  }
}


# Allow the EC2 administration instance to access EKS

resource "aws_eks_access_entry" "ec2" {
  cluster_name  = aws_eks_cluster.main.name
  principal_arn = aws_iam_role.ec2_admin.arn
  type          = "STANDARD"
}

resource "aws_eks_access_policy_association" "ec2_admin" {
  cluster_name  = aws_eks_cluster.main.name
  principal_arn = aws_iam_role.ec2_admin.arn

  policy_arn = "arn:aws:eks::aws:cluster-access-policy/AmazonEKSClusterAdminPolicy"

  access_scope {
    type = "cluster"
  }
}