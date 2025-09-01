/**
 * 🔔 GOOGLE APPS SCRIPT - WEBHOOK TRIGGER
 * Este script se ejecuta cuando hay cambios en Google Sheets
 * y envía un webhook a GitHub Actions
 */

// 🔧 CONFIGURACIÓN
const GITHUB_TOKEN = 'TU_GITHUB_TOKEN_AQUI'; // Personal Access Token
const GITHUB_REPO = 'TU_USUARIO/TU_REPOSITORIO'; // formato: usuario/repo
const WEBHOOK_EVENT = 'google-sheets-updated';

/**
 * Función que se ejecuta cuando hay cambios en la hoja
 */
function onEdit(e) {
  // Verificar si el cambio es significativo
  if (!e || !e.range) {
    return;
  }
  
  console.log('📝 Cambio detectado en:', e.range.getA1Notation());
  
  // Enviar webhook a GitHub Actions
  triggerGitHubActions();
}

/**
 * Función para cambios en formularios (si usas Google Forms)
 */
function onFormSubmit(e) {
  console.log('📋 Nuevo envío de formulario detectado');
  triggerGitHubActions();
}

/**
 * Enviar webhook a GitHub Actions
 */
function triggerGitHubActions() {
  try {
    const url = `https://api.github.com/repos/${GITHUB_REPO}/dispatches`;
    
    const payload = {
      event_type: WEBHOOK_EVENT,
      client_payload: {
        timestamp: new Date().toISOString(),
        source: 'google-sheets',
        sheet_name: SpreadsheetApp.getActiveSheet().getName(),
        trigger_type: 'data_change'
      }
    };
    
    const options = {
      method: 'POST',
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(payload)
    };
    
    const response = UrlFetchApp.fetch(url, options);
    
    if (response.getResponseCode() === 204) {
      console.log('✅ Webhook enviado exitosamente a GitHub Actions');
    } else {
      console.error('❌ Error enviando webhook:', response.getResponseCode(), response.getContentText());
    }
    
  } catch (error) {
    console.error('❌ Error en triggerGitHubActions:', error.toString());
  }
}

/**
 * Función de prueba - ejecutar manualmente
 */
function testWebhook() {
  console.log('🧪 Probando webhook...');
  triggerGitHubActions();
}

/**
 * Configurar triggers automáticamente
 */
function setupTriggers() {
  // Eliminar triggers existentes
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => ScriptApp.deleteTrigger(trigger));
  
  // Crear nuevo trigger para ediciones
  ScriptApp.newTrigger('onEdit')
    .onEdit()
    .create();
  
  // Si usas Google Forms, descomenta la siguiente línea:
  // ScriptApp.newTrigger('onFormSubmit').onFormSubmit().create();
  
  console.log('✅ Triggers configurados correctamente');
}

/**
 * INSTRUCCIONES DE CONFIGURACIÓN:
 * 
 * 1. Abre Google Apps Script: script.google.com
 * 2. Crea un nuevo proyecto
 * 3. Pega este código
 * 4. Configura las variables GITHUB_TOKEN y GITHUB_REPO
 * 5. Ejecuta setupTriggers() una vez
 * 6. Autoriza los permisos necesarios
 * 
 * Para obtener GITHUB_TOKEN:
 * 1. Ve a GitHub Settings > Developer settings > Personal access tokens
 * 2. Crea un token con permisos 'repo' y 'workflow'
 * 3. Copia el token en la variable GITHUB_TOKEN
 */
