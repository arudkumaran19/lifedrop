const AuditLog = require('../models/AuditLog');
const inMemoryStore = require('../config/inMemoryStore');

/**
 * Log an operational or security action
 */
async function logAudit({ actorId, actorName, actorRole, action, resourceType, resourceId, metadata }) {
  const auditData = {
    actorId: actorId || 'SYSTEM',
    actorName: actorName || 'System User',
    actorRole: actorRole || 'System',
    action,
    resourceType,
    resourceId: resourceId || '',
    metadata: metadata || {},
    timestamp: new Date()
  };

  try {
    if (global.isMongoConnected) {
      await AuditLog.create(auditData);
    } else {
      inMemoryStore.addAuditLog(auditData);
    }
  } catch (error) {
    console.error('[Audit Log Failed]:', error.message);
  }
}

module.exports = { logAudit };
