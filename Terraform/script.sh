#!/bin/bash

# DOCKER SETUP 

sudo apt update -y
sudo apt-get  install docker.io -y
sudo systemctl start docker
sudo usermod -aG docker $USER
sudo chown $USER /var/run/docker.sock
sudo apt-get install  docker-compose-v2

# Running Web
git clone https://github.com/Bakhtawarkhan90/MK-Gym.git
cd MK-GYM
docker compose down
docker compose up -d --build

