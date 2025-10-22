### Prisma Migrate

Prisma Migrate es una herramienta para actualizar el esquema de la base de datos con migraciones. Permite crear y aplicar cambios en el esquema de la base de datos de forma controlada y mantenible.

Haz las modificaciones necesarias en el fichero `schema.prisma` y luego usa el client de prisma para crear y ejecutar las migraciones sobre la base de datos

**IMPORTANTE**
Recuerda que el cliente de Prisma Migrate está en la API, para poder usar los comandos npx deberás estar en la carpeta api.

#### Uso

```bash
$ npx prisma migrate [comando] [opciones]
```

#### Comandos para Desarrollo

- **dev**: Crea una migración a partir de los cambios en el esquema de Prisma y la aplica a la base de datos.
  ```bash
  $ npx prisma migrate dev
  ```
- **reset**: Restablece tu base de datos y aplica todas las migraciones. Todos los datos se perderán.
  ```bash
  $ npx prisma migrate reset
  ```

#### Comandos para Producción/Pruebas

- **deploy**: Aplica las migraciones pendientes a la base de datos en producción o pruebas.
  ```bash
  $ npx prisma migrate deploy
  ```
- **status**: Verifica el estado de las migraciones en la base de datos de producción o pruebas.
  ```bash
  $ npx prisma migrate status
  ```

#### Comando para cualquier etapa

- **diff**: Compara el esquema de la base de datos desde dos fuentes arbitrarias y muestra la diferencia como un script SQL.
  ```bash
  $ npx prisma migrate diff --from-url "$DATABASE_URL" --to-url "postgresql://login:password@localhost:5432/db" --script
  ```

#### Opciones

- **-h, --help**: Muestra este mensaje de ayuda.
- **--schema**: Ruta personalizada a tu archivo de esquema de Prisma.

#### Ejemplos

- Crear una migración a partir de cambios en el esquema de Prisma y aplicarla a la base de datos:

  ```bash
  $ npx prisma migrate dev
  ```

- Restablecer la base de datos y aplicar todas las migraciones:

  ```bash
  $ npx prisma migrate reset
  ```

- Aplicar las migraciones pendientes en producción/pruebas:

  ```bash
  $ npx prisma migrate deploy
  ```

- Verificar el estado de las migraciones en la base de datos de producción/pruebas:

  ```bash
  $ npx prisma migrate status
  ```

- Especificar un esquema personalizado:

  ```bash
  $ npx prisma migrate status --schema=./schema.prisma
  ```

- Comparar el esquema de la base de datos desde dos fuentes y mostrar la diferencia como un script SQL:
  ```bash
  $ npx prisma migrate diff --from-url "$DATABASE_URL" --to-url "postgresql://login:password@localhost:5432/db" --script
  ```

Con Prisma Migrate, puedes gestionar fácilmente tus migraciones de base de datos de una manera segura y eficiente, manteniendo un control completo sobre los cambios en el esquema de tu aplicación.
