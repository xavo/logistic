// Configurar replica set
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" }
  ]
});

// Esperar a que el replica set esté listo
rs.status();

db = db.getSiblingDB('logistic_db');

// Crear usuario administrador
db.createUser({
  user: 'admin',
  pwd: 'password123',
  roles: [
    { role: 'readWrite', db: 'logistic_db' },
    { role: 'dbAdmin', db: 'logistic_db' }
  ]
});

// Crear colecciones iniciales
db.createCollection('users');
db.createCollection('health');

print('MongoDB inicializado correctamente con replica set');
