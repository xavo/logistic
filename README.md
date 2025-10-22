# Backend Node Hexagonal

## Indice

1. [Instalación](#installation)
2. [Tecnologías](#technologies)
3. [Estructura de carpetas](doc/estructura.md)
4. [Testing](#testing)
5. [Database Schema](doc/esquemaER.md)

## Installation

El repositorio contiene la arquitectura limpia para generar una proyecto.
Además, se ha integrado Husky con Commitlint en la raíz del proyecto para garantizar el cumplimiento de las buenas prácticas de desarrollo y control de versiones con Git.
Ver el documento de ayuda de [Instalación](doc/instalacion.md).

## Tecnologías

- [Husky](https://typicode.github.io/husky/): Herramienta que permite hooks de Git para hacer cumplir la calidad del código y garantizar la consistencia en los flujos de trabajo de desarrollo.
- [CommitLint](https://github.com/conventional-changelog/commitlint): Herramienta que obliga a cumplir con [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [NestJS](https://nestjs.com/): Framework en Node.js para construir la aplicación del lado del servidor.
- [TypeScript](https://www.typescriptlang.org/): Superset de JavaScript que agrega tipado estático y otras características para mejorar la calidad del código y la productividad del desarrollador.
- [Prisma](https://prisma.io/): Prisma es un ORM que facilita el trabajo con bases de datos y presenta las siguientes herramientas.
- [Jest](https://jestjs.io/): Framework de test en JavaScript, lo utilizamos para realizar pruebas unitarias.
- [ViTest](https://vitest.dev/): Herramienta de test que admite Behavior-Driven Development (BDD) lo utilizamos para realizar pruebas de integración.
- [TestContainer](https://www.testcontainers.org/): Permite ejecutar contenedores Docker en las pruebas de integración, proporcionando entornos realistas para servicios como bases de datos, Redis, etc. Esto asegura que las pruebas se ejecuten contra dependencias reales en lugar de mocks.
- [ViTest](https://github.com/ladjs/supertest): Biblioteca para realizar pruebas HTTP sobre aplicaciones Node.js. Se utiliza junto con frameworks como Express o NestJS para verificar endpoints y respuestas del servidor de forma sencilla.

## Development

Para arrancar todo el proyecto en local debes abrir un terminal en la raíz del repositorio y ejecutar los siguientes comandos:

### Instalamos las dependencias del proyecto

## Dockers

```bash
docker compose up -d
```

## Husky

```bash
npx husky init
```

### Setup base de datos

Ejecutamos las migraciones

```bash
npx prisma migrate dev
```

#Iniciamos el proyecto

```bash
nvm use
npm install
npm run start:dev
```

## Testing

Tenemos

```bash
# all tests
$ npm run test
# api unit tests with jest
$ npm run test:unit
# api e2e tests with ViTest
$ npm run test:feature
```
