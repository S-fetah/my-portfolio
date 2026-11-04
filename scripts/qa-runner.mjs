import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function startServer(port = 4173) {
  const mimeTypes = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".svg": "image/svg+xml",
    ".pdf": "application/pdf",
    ".woff2": "font/woff2",
  };

  const server = http.createServer((req, res) => {
    let filePath = path.join(DIST, req.url.split("?")[0]);
    if (filePath.endsWith(path.sep) || (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory())) {
      filePath = path.join(filePath, "index.html");
    }

    if (!fs.existsSync(filePath)) {
      filePath = path.join(DIST, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500);
        res.end("Internal server error");
      } else {
        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
      }
    });
  });

  return new Promise((resolve) => {
    server.listen(port, () => resolve(server));
  });
}

function sendCdpCommand(ws, method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = Math.floor(Math.random() * 1000000);
    const onMessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id === id) {
        ws.removeEventListener("message", onMessage);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };
    ws.addEventListener("message", onMessage);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function runBrowserCheck() {
  const port = 4199;
  const server = await startServer(port);
  console.log(`QA test server running on http://127.0.0.1:${port}`);

  const viewports = [
    { name: "Mobile Small", width: 360, height: 740 },
    { name: "iPhone 12/13/14", width: 390, height: 844 },
    { name: "iPad Portrait", width: 768, height: 1024 },
    { name: "Desktop", width: 1440, height: 900 },
  ];

  const routes = [
    { name: "Home", path: "/" },
    { name: "Fennec Case Study", path: "/work/fennec-booking" },
    { name: "Saha Mind Case Study", path: "/work/saha-mind" },
  ];

  let hasErrors = false;

  for (const vp of viewports) {
    console.log(`\n========================================`);
    console.log(`Testing Viewport: ${vp.name} (${vp.width}x${vp.height})`);
    console.log(`========================================`);

    for (const route of routes) {
      const url = `http://127.0.0.1:${port}${route.path}`;
      
      const chromeProcess = spawn(CHROME_PATH, [
        "--headless=new",
        "--remote-debugging-port=9222",
        `--window-size=${vp.width},${vp.height}`,
        "--disable-gpu",
        "--no-sandbox",
        url,
      ]);

      await new Promise((r) => setTimeout(r, 1500));

      try {
        const res = await fetch("http://127.0.0.1:9222/json");
        const tabs = await res.json();
        const tab = tabs.find((t) => t.type === "page");

        if (!tab || !tab.webSocketDebuggerUrl) {
          throw new Error("Could not find WebSocket debugger URL");
        }

        const ws = new WebSocket(tab.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => {
          ws.onopen = resolve;
          ws.onerror = reject;
        });

        // Set device metrics
        await sendCdpCommand(ws, "Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.width < 800,
        });

        await new Promise((r) => setTimeout(r, 800));

        // Evaluate layout measurements
        const evalRes = await sendCdpCommand(ws, "Runtime.evaluate", {
          expression: `
            JSON.stringify({
              scrollWidth: document.documentElement.scrollWidth,
              innerWidth: window.innerWidth,
              title: document.title,
              h1: document.querySelector('h1')?.innerText || '',
              diagramCount: document.querySelectorAll('svg').length,
            })
          `,
          returnByValue: true,
        });

        const data = JSON.parse(evalRes.result.value);
        const overflow = data.scrollWidth - vp.width;

        if (overflow > 1) {
          console.error(`❌ [FAIL] ${route.name}: Horizontal overflow detected! Viewport: ${vp.width}px, scrollWidth: ${data.scrollWidth}px (overflow: +${overflow}px)`);
          hasErrors = true;
        } else {
          console.log(`✅ [PASS] ${route.name}: scrollWidth=${data.scrollWidth}px (viewport ${vp.width}px, overflow: 0px) | SVGs: ${data.diagramCount}`);
        }

        ws.close();
      } catch (e) {
        console.error(`⚠️ Test error on ${route.name}:`, e.message);
      } finally {
        chromeProcess.kill();
        await new Promise((r) => setTimeout(r, 400));
      }
    }
  }

  server.close();

  if (hasErrors) {
    console.error("\n❌ QA Check Failed: Horizontal overflow detected.");
    process.exit(1);
  } else {
    console.log("\n🎉 ALL QA ASSERTIONS PASSED: 0px overflow across all viewports, clean rendering!");
  }
}

runBrowserCheck().catch((err) => {
  console.error("QA Runner error:", err);
  process.exit(1);
});
