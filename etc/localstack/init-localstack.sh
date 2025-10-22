#!/bin/sh
set -e
# Variables
SQS_QUEUE=${SQS_QUEUE:=dummy}

echo "🚀 Iniciando configuración de LocalStack SQS y S3..."
echo "📋 Creando cola: $SQS_QUEUE"

# Crear un bucket S3 básico para evitar errores
echo "📦 Creando bucket S3 básico..."
awslocal s3 mb s3://logistic-bucket --region us-east-1 || echo "Bucket ya existe o error al crear"

# Crear la cola SQS si no existe
awslocal sqs create-queue \
    --queue-name $SQS_QUEUE \
    --region us-east-1 \
    --attributes '{"VisibilityTimeout": "30", "MessageRetentionPeriod": "1209600"}'

echo "✅ Cola '$SQS_QUEUE' creada exitosamente"

# Obtener el ARN de la cola SQS
SQS_QUEUE_ARN=$(awslocal sqs get-queue-attributes --queue-url $SQS_QUEUE_URL --attribute-names QueueArn --region us-east-1 --query 'Attributes.QueueArn' --output text)

# Crear la política de la cola SQS
SQS_POLICY=$(cat <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "sqs:SendMessage",
      "Resource": "${SQS_QUEUE_ARN}",
    }
  ]
}
EOF
)

# Escapar el JSON para pasarlo al comando
ESCAPED_POLICY=$(echo $SQS_POLICY | sed 's/"/\\"/g' | tr -d '\n')


# Aplicar la política a la cola SQS
awslocal sqs set-queue-attributes \
    --queue-url $SQS_QUEUE_URL \
    --attributes "{\"Policy\": \"$ESCAPED_POLICY\"}" \
    --region us-east-1


echo "Configuración completada:"
echo "SQS Queue URL: $SQS_QUEUE_URL"
echo "SQS Queue ARN: $SQS_QUEUE_ARN"

