#!/bin/bash

# Script para reiniciar LocalStack con la nueva configuración que incluye S3
echo "🔄 Reiniciando LocalStack con servicios SQS y S3..."

# Detener LocalStack
echo "⏹️  Deteniendo LocalStack..."
docker compose stop localstack

# Eliminar el contenedor para asegurar una configuración limpia
echo "🗑️  Eliminando contenedor LocalStack..."
docker compose rm -f localstack

# Iniciar LocalStack con la nueva configuración
echo "🚀 Iniciando LocalStack con servicios SQS y S3..."
docker compose up -d localstack

# Esperar a que LocalStack esté listo
echo "⏳ Esperando a que LocalStack esté listo..."
sleep 10

# Verificar que los servicios estén funcionando
echo "🔍 Verificando servicios..."
echo "📋 Servicios SQS:"
awslocal sqs list-queues --region us-east-1 2>/dev/null || echo "SQS no disponible aún"

echo "📦 Servicios S3:"
awslocal s3 ls --region us-east-1 2>/dev/null || echo "S3 no disponible aún"

echo "✅ LocalStack reiniciado con servicios SQS y S3"
echo "🌐 Endpoint: http://localhost:4566"
