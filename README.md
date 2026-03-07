# Aplicación TODO - Docker Compose

Aplicación de gestión de tareas desarrollada con Node.js + Express + MongoDB.

## Versión requerida

Docker Compose versión **3.8 o superior**

Levantar los servicios:

docker compose up --build -d

Acceso a la aplicación
Una vez levantados los servicios, abre tu navegador en:


http://localhost:3000


Generación de logs

docker compose logs > logs_dockercompose.log 

docker compose logs web > logs_docker_web.log

Publicación

docker build -t actividaddocker:latest . 

docker tag actividaddocker:latest usuario/actividaddocker:latest

docker push usuario/actividaddocker:latest


Autor: Raymundo Avila

Universidad: EP Newman

Última actualización: 3 de marzo de 2026