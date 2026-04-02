# 📱 BRIEF: WhatsApp Read-Only Bot Setup

**Untuk:** Bot Developer/Implementer  
**Dari:** Alief Irham (via Abdul - OpenClaw Assistant)  
**Tanggal:** 2026-03-17  
**Status:** ✅ PROVEN & TESTED  
**Complexity:** ⚠️ MEDIUM (requires code patching)

---

## 🎯 OBJECTIVE

Buat bot OpenClaw yang bisa:
1. ✅ **Login ke WhatsApp** (via WhatsApp Web)
2. ✅ **Baca SEMUA pesan** yang masuk dari siapa saja
3. ✅ **TANPA blue ticks** (sender nggak tahu pesan sudah dibaca)
4. ✅ **TANPA auto-reply** sama sekali (strict read-only)
5. ✅ **Periodic summary** via heartbeat (check setiap 1 jam)
6. ✅ **Forward summary ke Telegram** untuk monitoring

---

## 📊 CAPABILITIES SUMMARY

### What The Bot CAN Do:
- ✅ Receive WhatsApp messages from ANY sender (open DM policy)
- ✅ Log all messages to file with timestamps
- ✅ Generate periodic summaries (hourly)
- ✅ Send summaries to Telegram for monitoring
- ✅ Track contacts, topics, and conversation patterns
- ✅ Block ALL auto-replies at code level

### What The Bot CANNOT Do:
- ❌ Send ANY reply to WhatsApp (by design)
- ❌ Mark messages as read with blue ticks (disabled)
- ❌ Initiate conversations on WhatsApp
- ❌ Send media/files to WhatsApp

---

## 🔧 TECHNICAL REQUIREMENTS

### Prerequisites:
```bash
- Node.js v22+
- OpenClaw v2026.3.2+
- WhatsApp number (dedicated recommended)
- Telegram bot token (for summary notifications)
- Server with 2GB+ RAM, 10GB+ storage
```

### Files to Create:
```
~/.openclaw/
├── openclaw.json                    # Main config
├── workspace/
│   ├── HEARTBEAT.md                 # Heartbeat instructions
│   ├── skills/
│   │   └── whatsapp-summary.js      # Summary script
│   └── docs/
│       └── WHATSAPP_READ_ONLY_SETUP.md  # Full documentation
```

---

## ⚙️ CONFIGURATION (CRITICAL!)

### 1. `openclaw.json` - Key Settings

```json
{
  "agents": {
    "defaults": {
      "heartbeat": {
        "every": "1h",
        "model": "bailian/qwen3.5-plus",
        "prompt": "Read HEARTBEAT.md if it exists...",
        "session": "main",
        "directPolicy": "allow",
        "target": "none"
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
      "botToken": "YOUR_TELEGRAM_BOT_TOKEN"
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

### 🔴 CRITICAL SETTINGS:

| Setting | Value | Why |
|---------|-------|-----|
| `sendReadReceipts` | `false` | **NO blue ticks** |
| `dmPolicy` | `"open"` | Accept from anyone |
| `allowFrom` | `["*"]` | No sender restrictions |
| `heartbeat.every` | `"1h"` | Summary every 1 hour |

---

## 🔨 CODE PATCH (MOST CRITICAL!)

### File to Patch:
```
/root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js
```

### Location:
Inside `async function processMessage(params)` (around line 1520)

### Code to ADD (at the TOP of function):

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

### ⚠️ IMPORTANT:
- **THIS PATCH MUST BE REAPPLIED AFTER EVERY OPENCLAW UPDATE!**
- Backup the file before patching
- Verify patch after each update

### Verification Command:
```bash
grep -n "WHATSAPP READ-ONLY" /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js
```
Should return line number with patch code.

---

## 📝 STEP-BY-STEP IMPLEMENTATION

### Step 1: Install OpenClaw
```bash
npm install -g openclaw
```

### Step 2: Create Config
```bash
# Create config directory
mkdir -p ~/.openclaw/workspace/skills

# Edit openclaw.json
nano ~/.openclaw/openclaw.json
# (copy config from above)
```

### Step 3: Create HEARTBEAT.md
```bash
nano ~/.openclaw/workspace/HEARTBEAT.md
```

Content:
```markdown
# HEARTBEAT - WhatsApp Summary Task

## 📱 WhatsApp Read-Only Summary (Every 1 Hour)

### Task:
Check WhatsApp messages and send summary to Telegram.

### Quick Command:
```bash
node /root/.openclaw/workspace/skills/whatsapp-summary.js
```

### What to Do:
1. Run summary script
2. Send output to Telegram
3. If no messages: Say "No new WhatsApp messages"

**Important:**
- ✅ WhatsApp is READ-ONLY (no auto-replies)
- ✅ Summary goes to Telegram
- ✅ Run every 1 hour
```

### Step 4: Create Summary Script
```bash
nano ~/.openclaw/workspace/skills/whatsapp-summary.js
```

(Copy full script from `WHATSAPP_READ_ONLY_SETUP.md`)

### Step 5: Apply Code Patch
```bash
# Backup original file
cp /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js \
   /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js.backup

# Edit file
nano /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js

# Add patch code at top of processMessage() function
```

### Step 6: Link WhatsApp
```bash
# Start gateway
openclaw gateway

# In another terminal
openclaw channels login --channel whatsapp

# Scan QR code with WhatsApp
```

### Step 7: Restart & Verify
```bash
openclaw gateway restart

# Check status
pgrep -f "openclaw gateway" && echo "✅ RUNNING"

# Test summary script
node /root/.openclaw/workspace/skills/whatsapp-summary.js
```

---

## ✅ VERIFICATION CHECKLIST

After implementation, verify:

- [ ] Gateway running: `pgrep -f "openclaw gateway"`
- [ ] WhatsApp connected: Check logs for "Listening for personal WhatsApp inbound messages"
- [ ] Patch applied: `grep -n "WHATSAPP READ-ONLY" <file>`
- [ ] No auto-replies: Send test message → should NOT receive reply
- [ ] No blue ticks: Check from sender phone → should NOT see blue ticks
- [ ] Heartbeat running: Check logs every hour
- [ ] Summary working: Run script manually → should output summary

---

## 🔍 MONITORING COMMANDS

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

### Verify Patch
```bash
grep -n "WHATSAPP READ-ONLY" /root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/dist/channel-web-BZO9MGfW.js
```

---

## 🚨 TROUBLESHOOTING

### Issue: Auto-reply still sent
**Solution:** Re-apply code patch. Verify with grep command.

### Issue: Blue ticks still appear
**Solution:** Verify `sendReadReceipts: false` in config.

### Issue: Heartbeat not running
**Solution:** Check `heartbeat.every` config. Restart gateway.

### Issue: No summary output
**Solution:** Test script manually. Check log file exists.

### Issue: Patch lost after update
**Solution:** Re-apply patch. Keep backup of patched file.

---

## 📊 EXPECTED BEHAVIOR

### When Message Arrives:
1. ✅ Message logged to `/tmp/openclaw/openclaw-YYYY-MM-DD.log`
2. ✅ NO reply sent (blocked by patch)
3. ✅ NO blue ticks sent (disabled in config)
4. ✅ Sender sees: single grey tick (delivered, not read)
5. ✅ Summary available via script/heartbeat

### Hourly Heartbeat:
1. ✅ Script reads last 60 min of logs
2. ✅ Generates summary (messages, contacts, topics)
3. ✅ Sends summary to Telegram
4. ✅ If no messages: "No new WhatsApp messages"

---

## 🎯 SUCCESS CRITERIA

Bot is working correctly when:

1. ✅ Can receive messages from ANY WhatsApp number
2. ✅ Messages are logged with timestamps
3. ✅ NO auto-replies sent (verified by test)
4. ✅ NO blue ticks (verified from sender phone)
5. ✅ Hourly summary sent to Telegram
6. ✅ Manual summary check works anytime

---

## 📚 ADDITIONAL RESOURCES

- Full Setup Guide: `WHATSAPP_READ_ONLY_SETUP.md`
- OpenClaw Docs: `/root/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/docs/`
- WhatsApp Channel Docs: `.../docs/channels/whatsapp.md`
- Config Reference: `.../docs/gateway/configuration-reference.md`

---

## ⚠️ MAINTENANCE NOTES

### After OpenClaw Update:
1. Re-apply code patch
2. Verify config still valid
3. Test with sample message
4. Check heartbeat still running

### Regular Maintenance:
- Rotate logs monthly (prevent disk full)
- Check heartbeat logs weekly
- Test read-only mode monthly
- Backup config after changes

---

## 🆘 SUPPORT

For issues:
1. Check logs: `/tmp/openclaw/openclaw-*.log`
2. Run diagnostic: `openclaw doctor`
3. Check status: `openclaw gateway status`
4. Review docs: `WHATSAPP_READ_ONLY_SETUP.md`

---

**END OF BRIEF**

---

## 📋 QUICK START FOR BOT DEVELOPERS

**TL;DR - Minimum to Get Working:**

1. Install OpenClaw: `npm install -g openclaw`
2. Config: Add `sendReadReceipts: false` to WhatsApp channel
3. Patch: Add read-only check to `processMessage()` function
4. Link: `openclaw channels login --channel whatsapp`
5. Test: Send message → verify NO reply, NO blue ticks
6. Monitor: Check logs hourly for summaries

**That's it!** Everything else is optimization.

---

**Version:** 1.0  
**Last Updated:** 2026-03-17  
**Tested On:** OpenClaw v2026.3.2, Node.js v22.22.1  
**Status:** ✅ PRODUCTION READY
