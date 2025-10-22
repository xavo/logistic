# Configuración de MongoDB con Docker y Prisma

## Configuración Completada

✅ **MongoDB agregado a docker-compose.yml**

- Imagen: mongo:7
- Puerto: 27017
- Variables de entorno configuradas

✅ **Prisma configurado para MongoDB**

- Schema actualizado con modelos de ejemplo
- Cliente generado correctamente

✅ **Dependencias instaladas**

- @prisma/client
- prisma

## Variables de Entorno Requeridas

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# MongoDB Configuration
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=password123
MONGO_DATABASE=logistic_db

# Database URL for Prisma
DATABASE_URL="mongodb://admin:password123@localhost:27017/logistic_db?authSource=admin"
```

## Comandos para Iniciar

1. **Levantar MongoDB con Docker:**

```bash
docker-compose up mongodb -d
```

2. **Generar cliente de Prisma:**

```bash
npx prisma generate
```

3. **Probar conexión:**

```bash
npx ts-node test-mongodb.ts
```

## Modelos Disponibles

### User

- `id`: ObjectId (automático)
- `email`: String (único)
- `name`: String (opcional)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Health

- `id`: ObjectId (automático)
- `status`: String
- `message`: String (opcional)
- `timestamp`: DateTime

## Uso en el Código

```typescript
import {PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

// Crear un usuario
const user = await prisma.user.create({
    data: {
        email: 'usuario@ejemplo.com',
        name: 'Nombre Usuario',
    },
});

// Crear un registro de salud
const health = await prisma.health.create({
    data: {
        status: 'OK',
        message: 'Sistema funcionando correctamente',
    },
});
```

## Notas Importantes

- MongoDB usa ObjectId en lugar de IDs incrementales
- No hay migraciones en MongoDB, los esquemas se crean automáticamente
- Los campos `@map("_id")` son necesarios para MongoDB
- Usa `@db.ObjectId` para campos de ID
