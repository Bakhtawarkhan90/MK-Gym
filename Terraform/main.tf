provider "aws" {
  region = "ap-south-1"
}

# Default VPC
resource "aws_default_vpc" "vpc" {}

# Key Pair
resource "aws_key_pair" "key" {
  key_name   = "terra-key"
  public_key = file("terra-key.pub")
}

# Security Group
resource "aws_security_group" "sg" {
  name        = "MKLG"
  description = "Allow SSH, HTTP, HTTPS"
  vpc_id      = aws_default_vpc.vpc.id

  # SSH
  ingress {
    description = "Allow SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # HTTP
  ingress {
    description = "Allow HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # HTTPS
  ingress {
    description = "Allow HTTPS"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Web
  ingress {
    description = "Allow web"
    from_port   = 5173
    to_port     = 5173
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Outbound (required)
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "MKLG"
  }
}

# EC2 Instance
resource "aws_instance" "ec2" {
  ami                    = "ami-019715e0d74f695be"
  instance_type          = "t3.micro"
  key_name               = aws_key_pair.key.key_name
  vpc_security_group_ids = [aws_security_group.sg.id]
  user_data = file("script.sh")

  tags = {
    Name    = "MKLG"
    Project = "GYM"
  }
}
