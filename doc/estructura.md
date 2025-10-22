# Estructura de Carpetas

Este proyecto sigue una estructura organizada y modular que facilita la escalabilidad y el mantenimiento. A continuación se detalla la jerarquía de carpetas y se explica brevemente el propósito de cada una.

### `apps`

La carpeta `apps` contiene todos los elementos relacionados con el framework. Aquí se encuentran los controladores, módulos para la inyección de dependencias y el archivo `main.ts`, que es el punto de entrada para iniciar el servidor.

```plaintext
└── 📁apps
    └── 📁[Modulo]                # Ej. User, Auth
        └── 📁Controllers         # Controladores que manejan las rutas HTTP
            └── [Modulo]Controller.ts
        └── 📁Modules             # Módulos que agrupan servicios y controladores
            └── [Modulo].module.ts
    └── app.module.ts             # Módulo raíz que importa los demás módulos
    └── common.module.ts          # Módulo común que incluye servicios compartidos
    └── main.ts                   # Punto de entrada de la aplicación
```

### `prisma`

En la carpeta prisma se encuentran las migraciones, el esquema de la base de datos (schema.prisma), y los seeders que permiten pre-poblar la base de datos con datos iniciales.

```
└── 📁prisma
    └── 📁migrations              # Migraciones para mantener el esquema de la base de datos
        └── 📁[timestamp]_initial
            └── migration.sql
        └── migration_lock.toml   # Archivo de bloqueo para controlar el estado de las migraciones
    └── schema.prisma             # Definición del esquema de la base de datos
    └── seed.ts                   # Script para poblar la base de datos con datos iniciales
```

### `src`

La carpeta `src` contiene todo el código fuente de la aplicación. Está organizada siguiendo los principios de la arquitectura de puertos y adaptadores (o arquitectura hexagonal), lo que permite mantener una separación clara entre el núcleo de la aplicación y las dependencias externas.

-   **Bounded Context**: Separa el sistema en contextos delimitados, cada uno con su propio dominio. Esto facilita la gestión de la complejidad al dividir el sistema en partes independientes.
-   **[Modulo]**: Aquí se agrupa toda la lógica relacionada con un dominio específico (por ejemplo, `User`). Dentro de cada módulo, se encuentran tres capas principales:
    -   **Application**: Contiene los `adapters` y los `casos de uso`, que son los que orquestran el dominio.
    -   **Domain**: Incluye la lógica del dominio, como `Entities`, `Aggregates`, `Value Objects`, `Interfaces`, etc...
    -   **Infrastructure**: Aquí se ubican las implementaciones para interactuar con el mundo exterior, como `repositorios`, `APIs`, y otras integraciones.

```
└── 📁src
    └── 📁BoundedContext
        └── 📁[Modulo]             # Ej. User, Product
            └── 📁Application      # Lógica de aplicación (adapters, casos de uso)
            └── 📁Domain           # Lógica de dominio (Entities, Aggregates, etc.)
            └── 📁Infrastructure   # Implementaciones externas (repositorios, APIs)
    └── 📁Shared                   # Código compartido entre los distintos contextos
        └── 📁Domain               # Elementos compartidos del dominio (Error, ValueObject)
        └── 📁Infrastructure       # Implementaciones compartidas (p. ej., Prisma)
            └── 📁nestjs
            └── 📁Persistence
                └── 📁prisma
```
