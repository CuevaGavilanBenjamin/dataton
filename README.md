# 🚀 AUTOMATIZACIÓN PYSPARK + GOOGLE SHEETS + GITHUB ACTIONS

Este proyecto permite ejecutar scripts de PySpark automáticamente cuando hay cambios en Google Sheets usando GitHub Actions.

## 📋 CONFIGURACIÓN PASO A PASO

### 1. 🔐 Configurar credenciales de Google Sheets

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la API de Google Sheets
4. Crea credenciales de cuenta de servicio
5. Descarga el archivo JSON de credenciales

### 2. 🔧 Configurar GitHub Secrets

Ve a tu repositorio en GitHub > Settings > Secrets and variables > Actions

Agrega estos secrets:
- `GOOGLE_CREDENTIALS`: Contenido completo del archivo JSON de credenciales
- `SPREADSHEET_ID`: ID de tu Google Sheet (desde la URL)

### 3. 📊 Configurar Google Apps Script (Para Webhook)

1. Abre [Google Apps Script](https://script.google.com)
2. Crea un nuevo proyecto
3. Pega el código de `google-apps-script-webhook.js`
4. Configura las variables:
   - `GITHUB_TOKEN`: Token personal de GitHub
   - `GITHUB_REPO`: Tu repositorio (formato: usuario/repo)
5. Ejecuta `setupTriggers()` una vez

### 4. 🔑 Crear GitHub Personal Access Token

1. GitHub Settings > Developer settings > Personal access tokens
2. Generate new token (classic)
3. Selecciona permisos: `repo` y `workflow`
4. Copia el token y úsalo en Google Apps Script

## 🎯 ESTRATEGIAS DE TRIGGER

### Opción 1: 🕐 Programado (Polling)
- Se ejecuta cada 15 minutos automáticamente
- Verifica cambios comparando hash de datos
- Simple pero puede gastar recursos

### Opción 2: 🔔 Webhook (Recomendado)
- Google Apps Script detecta cambios inmediatamente
- Envía webhook a GitHub Actions
- Ejecución instantánea

### Opción 3: 📅 Manual
- Ejecutar manualmente desde GitHub Actions
- Útil para pruebas y debugging

## 📁 ESTRUCTURA DEL PROYECTO

```
├── .github/workflows/
│   └── pyspark-sheets-trigger.yml   # Configuración GitHub Actions
├── pyspark_processor.py             # Script principal PySpark
├── google-apps-script-webhook.js    # Script para webhook
├── requirements.txt                 # Dependencias Python
├── EXTRACT.ipynb                    # Tu notebook actual
└── README.md                        # Esta documentación
```

## 🚀 CÓMO USAR

1. **Configuración inicial**: Sigue los pasos 1-4 arriba
2. **Modificar lógica**: Edita `procesar_datos()` en `pyspark_processor.py`
3. **Probar**: Haz un cambio en tu Google Sheet
4. **Verificar**: Ve a GitHub Actions para ver la ejecución

## 📊 PERSONALIZAR PROCESAMIENTO

Edita la función `procesar_datos()` en `pyspark_processor.py` con tu lógica:

```python
def procesar_datos(df):
    # Tu código PySpark aquí
    df.createOrReplaceTempView("mis_datos")
    
    resultado = spark.sql("""
        SELECT columna1, COUNT(*) as conteo
        FROM mis_datos 
        GROUP BY columna1
    """)
    
    # Guardar resultados
    resultado.write.mode("overwrite").csv("output/resultado.csv", header=True)
    
    return resultado
```

## 🔍 DEBUGGING

- **Ver logs**: GitHub Actions > Tu workflow > Ver detalles
- **Probar webhook**: Ejecuta `testWebhook()` en Google Apps Script
- **Ejecutar manual**: GitHub Actions > Run workflow

## 💡 OPTIMIZACIONES

- Ajusta la frecuencia del cron en el workflow
- Configura filtros en Google Apps Script para cambios específicos
- Usa caché de GitHub Actions para dependencias
- Configura notificaciones por email/Slack para errores

## ⚡ COSTOS

- GitHub Actions: 2000 minutos gratis/mes
- Google Sheets API: Gratis hasta 100 requests/100 segundos
- Google Apps Script: Gratis hasta 6 horas de ejecución/día
