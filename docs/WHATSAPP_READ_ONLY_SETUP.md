# WhatsApp Read-Only Bot Setup Guide

**Version:** 1.0  
**Last Updated:** 2026-03-17  
**Author:** Abdul (OpenClaw Assistant)

---

## 🎯 OVERVIEW

Setup ini memungkinkan bot OpenClaw untuk:
- ✅ **Login ke WhatsApp** (via WhatsApp Web)
- ✅ **Baca semua pesan** yang masuk
- ✅ **TANPA blue ticks** (read receipts disabled)
- ✅ **TANPA auto-reply** sama sekali (strict read-only)
- ✅ **Terima pesan dari semua orang** (open DM policy)
- ✅ **Periodic summary** via heartbeat (check setiap 1 jam)

---

## 📋 REQUIREMENTS

1. **OpenClaw** installed (v2026.3.2+)
2. **Node.js** v22+
3. **WhatsApp number** (dedicated recommended)
4. **Telegram bot** (untuk receive summary)

---

## 🔧 CONFIGURATION FILES

### 1. `openclaw.json` - Main Config

```json
{
  "agents": {
    "defaults": {
      "model": {
        "primary": "bailian/qwen3.5-plus"
      },
      "heartbeat": {
        "every": "1h",
        "model": "bailian/qwen3.5-plus",
        "prompt": "Read HEARTBEAT.md if it exists (workspace context). Follow it strictly. Do not infer or repeat old tasks from prior chats. If nothing needs attention, reply HEARTBEAT_OK.",
        "includeReasoning": false,
        "session": "main",
        "directPolicy": "allow",
        "target": "none",
        "ackMaxChars": 300
      }
    }
  },

  "channels": {
    "whatsapp": {
      "enabled": true,
      "dmPolicy": "open",
      "allowFrom": ["*"],
      "sendReadReceipts": false
    },
    "telegram": {
      "enabled": true,
      "dmPolicy": "pairing",
      "botToken": "YOUR_TELEGRAM_BOT_TOKEN",
      "groupPolicy": "allowlist",
      "streaming": "partial"
    }
  },

  "gateway": {
    "port": 18789,
    "mode": "local",
    "bind": "loopback",
    "auth": {
      "mode": "token",
      "token": "YOUR_GATEWAY_TOKEN"
    }
  },

  "plugins": {
    "entries": {
      "telegram": { "enabled": true },
      "whatsapp": { "enabled": true }
    }
  }
}
```

**Key Settings:**
- `"sendReadReceipts": false` → **NO blue ticks**
- `"dmPolicy": "open"` + `"allowFrom": ["*"]` → **Accept from anyone**
- `"heartbeat": { "every": "1h" }` → **Summary every 1 hour**

---

### 2. `HEARTBEAT.md` - Heartbeat Instructions

```markdown
# HEARTBEAT - WhatsApp Summary Task

## 📱 WhatsApp Read-Only Summary (Every 1 Hour)

### Task:
Check WhatsApp messages and send summary to Telegram.

### Quick Command:
```bash
node /root/.openclaw/workspace/skills/whatsapp-summary.js
```

### What to Do Every Hour:

1. **Run the summary script**:
   ```bash
   node /root/.openclaw/workspace/skills/whatsapp-summary.js
   ```

2. **Send output to Telegram** (this chat)

3. **If no messages**: Just say "No new WhatsApp messages"

### Manual Check:
You can also ask:
- "Abdul, cek WhatsApp"
- "Ada pesan WhatsApp baru?"
- "Rangkum WhatsApp hari ini"

---

**Important:**
- ✅ WhatsApp is READ-ONLY (no auto-replies)
- ✅ Summary goes to Telegram
- ✅ Run every 1 hour
- ✅ Keep it concise

**Timezone:** Asia/Jakarta (WIB)
```

---

### 3. `skills/whatsapp-summary.js` - Summary Script

```javascript
/**
 * WhatsApp Summary Skill
 * 
 * Reads WhatsApp messages from log file and generates summary
 * for heartbeat periodic checks.
 */

const fs = require('fs');
const path = require('path');

function getTodayLogPath() {
  const today = new Date().toISOString().split('T')[0];
  return `/tmp/openclaw/openclaw-${today}.log`;
}

function readWhatsAppMessages(minutes = 60) {
  const logPath = getTodayLogPath();
  
  if (!fs.existsSync(logPath)) {
    console.log(`[WhatsApp Summary] Log file not found: ${logPath}`);
    return [];
  }
  
  const logContent = fs.readFileSync(logPath, 'utf8');
  const lines = logContent.split('\n');
  const messages = [];
  const cutoffTime = Date.now() - (minutes * 60 * 1000);
  
  for (const line of lines) {
    if (!line.trim()) continue;
    
    try {
      const logEntry = JSON.parse(line);
      const module = logEntry['0'] || '';
      const msg1 = logEntry['1'] || {};
      
      if (module.includes('web-inbound') || module.includes('whatsapp/inbound')) {
        if (msg1.from && msg1.to && msg1.body) {
          const timestamp = logEntry.time ? new Date(logEntry.time).getTime() : 0;
          
          if (timestamp >= cutoffTime) {
            messages.push({
              timestamp: logEntry.time,
              from: msg1.from,
              to: msg1.to,
              body: msg1.body,
              channel: 'whatsapp'
            });
          }
        }
      }
    } catch (e) {
      // Skip non-JSON lines
    }
  }
  
  // Deduplicate
  const seen = new Set();
  const unique = messages.filter(msg => {
    const key = `${msg.from}|${msg.body}|${msg.timestamp}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  
  console.log(`[WhatsApp Summary] Found ${unique.length} messages in last ${minutes} min`);
  return unique;
}

function generateSummary(messages) {
  if (messages.length === 0) {
    return `📱 *WhatsApp Summary* (Last 60 min)

No new messages received.

All quiet! ✅`;
  }
  
  // Group by sender
  const bySender = {};
  for (const msg of messages) {
    if (!bySender[msg.from]) {
      bySender[msg.from] = [];
    }
    bySender[msg.from].push(msg);
  }
  
  let summary = `📱 *WhatsApp Summary* (Last 60 min)\n\n`;
  summary += `*Messages Received:* ${messages.length}\n\n`;
  
  for (const [sender, msgs] of Object.entries(bySender)) {
    const senderName = sender.replace('+', '');
    summary += `*From ${senderName}:*\n`;
    
    for (const msg of msgs) {
      const time = msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta'
      }) : '??:??';
      
      const body = msg.body.length > 100 ? msg.body.substring(0, 100) + '...' : msg.body;
      summary += `• [${time}] "${body}"\n`;
    }
    summary += '\n';
  }
  
  // Extract topics
  const topics = [];
  const allText = messages.map(m => m.body.toLowerCase()).join(' ');
  
  if (allText.includes('panel surya')) topics.push('Panel Surya');
  if (allText.includes('harga') || allText.includes('biaya')) topics.push('Pricing');
  if (allText.includes('kantor') || allText.includes('lokasi')) topics.push('Location');
  if (allText.includes('produk')) topics.push('Products');
  if (allText.includes('hello') || allText.includes('halo')) topics.push('Greeting');
  
  if (topics.length > 0) {
    summary += `*Topics:* ${topics.join(', ')}\n\n`;
  }
  
  summary += `_WhatsApp is in READ-ONLY mode (no auto-replies)_`;
  
  return summary;
}

function getWhatsAppSummary(minutes = 60) {
  const messages = readWhatsAppMessages(minutes);
  return generateSummary(messages);
}

module.exports = {
  readWhatsAppMessages,
  generateSummary,
  getWhatsAppSummary,
  getTodayLogPath
};

if (require.main === module) {
  console.log(getWhatsAppSummary(60));
}
```

---

## 🔨 CODE PATCHES (CRITICAL!)

### Patch 1: Block WhatsApp Auto-Reply

**File:** `/root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js`

**Location:** Inside `processMessage()` function (around line 1520)

**Add this code at the TOP of the function:**

```javascript
async function processMessage(params) {
    // WhatsApp Read-Only Mode: Block ALL auto-replies for WhatsApp channel
    // This prevents infinite loops and spam while still logging messages
    if (params.msg.to && (params.msg.to.startsWith('+62') || params.msg.to.includes('@s.whatsapp.net'))) {
        whatsappOutboundLog.info(`🚫 WHATSAPP READ-ONLY: Blocked auto-reply to ${params.msg.from}`);
        whatsappInboundLog.info(`📩 Message from ${params.msg.from}: ${params.msg.body?.substring(0, 100) || '(media)'}`);
        return false; // Skip reply processing
    }
    // ... rest of function continues
}
```

**⚠️ IMPORTANT:** This patch MUST be reapplied after every OpenClaw update!

---

## 🚀 SETUP STEPS

### Step 1: Install OpenClaw

```bash
npm install -g openclaw
```

### Step 2: Configure `openclaw.json`

Copy the config from Section 1 above to:
```
~/.openclaw/openclaw.json
```

**Update these values:**
- `botToken` → Your Telegram bot token
- `gateway.auth.token` → Your gateway token

### Step 3: Create Files

```bash
# Create workspace directories
mkdir -p ~/.openclaw/workspace/skills
mkdir -p ~/.openclaw/workspace/docs

# Create HEARTBEAT.md
# (copy from Section 2)

# Create whatsapp-summary.js
# (copy from Section 3)
```

### Step 4: Apply Code Patch

**Edit:**
```
/root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js
```

**Add the patch code** from Section 4 at the top of `processMessage()` function.

### Step 5: Link WhatsApp

```bash
# Start gateway
openclaw gateway

# In another terminal, link WhatsApp
openclaw channels login --channel whatsapp
```

**Scan QR code** with WhatsApp app.

### Step 6: Restart Gateway

```bash
openclaw gateway restart
```

---

## ✅ VERIFICATION CHECKLIST

After setup, verify:

- [ ] Gateway is running: `pgrep -f "openclaw gateway"`
- [ ] WhatsApp connected: Check logs for "Listening for personal WhatsApp inbound messages"
- [ ] No auto-replies: Send test message → should NOT receive reply
- [ ] No blue ticks: Check from sender phone → should NOT see blue ticks
- [ ] Heartbeat running: Check logs every hour for heartbeat activity
- [ ] Summary working: Run `node skills/whatsapp-summary.js` manually

---

## 🔍 TROUBLESHOOTING

### Issue: Auto-reply still sent

**Solution:** Re-apply code patch. Check if patch code exists:
```bash
grep -n "WHATSAPP READ-ONLY" /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js
```

Should return line number with patch code.

### Issue: Blue ticks still appear

**Solution:** Verify config has:
```json
"channels": {
  "whatsapp": {
    "sendReadReceipts": false
  }
}
```

### Issue: Heartbeat not running

**Solution:** Check config:
```bash
grep -A 5 '"heartbeat"' ~/.openclaw/openclaw.json
```

Should show `"every": "1h"`.

### Issue: No summary output

**Solution:** Test script manually:
```bash
node /root/.openclaw/workspace/skills/whatsapp-summary.js
```

Check if log file exists:
```bash
ls -la /tmp/openclaw/openclaw-*.log
```

---

## 📊 MONITORING COMMANDS

### Check Gateway Status
```bash
pgrep -f "openclaw gateway" && echo "✅ RUNNING" || echo "❌ DOWN"
```

### Check WhatsApp Connection
```bash
tail -50 /tmp/openclaw/openclaw-*.log | grep -i "whatsapp"
```

### Check Recent Messages
```bash
grep -i "whatsapp/inbound" /tmp/openclaw/openclaw-$(date +%Y-%m-%d).log | tail -10
```

### Test Summary Script
```bash
node /root/.openclaw/workspace/skills/whatsapp-summary.js
```

### Check Heartbeat Logs
```bash
grep -i "heartbeat" /tmp/openclaw/openclaw-*.log | tail -20
```

---

## 🎯 BEST PRACTICES

1. **Backup Config:** Keep backup of `openclaw.json` before updates
2. **Re-apply Patch After Updates:** Code patch will be overwritten on OpenClaw update
3. **Monitor Log Size:** Rotate logs periodically to prevent disk full
4. **Use Dedicated Number:** Don't use personal WhatsApp number for production
5. **Test Regularly:** Send test messages weekly to verify read-only mode

---

## 📝 VERSION HISTORY

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-17 | Initial documentation |

---

## 🆘 SUPPORT

For issues or questions:
- Check logs: `/tmp/openclaw/openclaw-*.log`
- Run diagnostic: `openclaw doctor`
- Check status: `openclaw gateway status`

---

**End of Documentation**
