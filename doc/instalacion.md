# Instalación del Entorno de Desarrollo

## Requisitos

Asegúrate de tener instalados los siguientes requisitos en tu sistema:

-   Node.js (v20.x)
-   nvm (Node Version Manager)

## Configuración

El repositorio incluye el archivo `.nvmrc` para garantizar que todos los desarrolladores utilicen la misma versión de Node.js. Para configurar y activar la versión de Node.js adecuada, sigue estos pasos:

1. Instala la versión especificada en el archivo `.nvmrc` ejecutando el siguiente comando:

    ```bash
    nvm install
    ```

2. Si ya dispones de la versión correcta usa el comando
    ```bash
    nvm use
    ```

## Instrucciones de Instalación

Desde la raíz del repositorio, ejecuta el siguiente comando para instalar todos los paquetes requeridos..

```bash
npm install
```

Sigue estos pasos para asegurar una instalación correcta:

1. Crea el archivo .env, puedes utilizar como referencia el archivo .env.example. Para configurar las variables de entorno de la suite.

## Commandos

Desde la raíz del proyecto dispones de los comandos necesarios para poder arrancar

#### Comandos en la raíz del proyecto

-   Ejecución

    -   `npm run start` inicia el servidor web
    -   `npm run start:dev` inicia el servidor web en modo development

-   Compilado

    -   `npm run build` compila

-   Test

    -   `npm run test` ejecuta todos los test del proyecto, test unitarios y test e2e
    -   `npm run test:unit` ejecuta los test unitarios
    -   `npm run test:e2e` ejecuta los test e2e

-   Lintern
    -   `npm run lint` Ejecuta el lintern check en los dos subproyectos
