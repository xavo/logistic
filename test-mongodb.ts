import {PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

async function testMongoConnection() {
    try {
        console.log('🔍 Probando conexión con MongoDB...');

        // Probar conexión básica
        await prisma.$connect();
        console.log('✅ Conexión exitosa con MongoDB');

        // Crear un registro de prueba en Health
        const healthRecord = await prisma.health.create({
            data: {
                status: 'OK',
                message: 'MongoDB connection test successful',
            },
        });
        console.log('✅ Registro creado en Health:', healthRecord);

        // Crear un usuario de prueba
        const user = await prisma.user.create({
            data: {
                email: 'test@example.com',
                name: 'Usuario de Prueba',
            },
        });
        console.log('✅ Usuario creado:', user);

        // Leer los registros
        const healthRecords = await prisma.health.findMany();
        const users = await prisma.user.findMany();

        console.log('📊 Registros de Health:', healthRecords.length);
        console.log('👥 Usuarios:', users.length);
    } catch (error) {
        console.error('❌ Error conectando con MongoDB:', error);
    } finally {
        await prisma.$disconnect();
        console.log('🔌 Desconectado de MongoDB');
    }
}

testMongoConnection();
