import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("delta_power.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS menus (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    label TEXT NOT NULL,
    link TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    type TEXT DEFAULT 'link',
    content TEXT
  );
`);

// Seed initial data if empty
const postCount = db.prepare("SELECT COUNT(*) as count FROM posts").get() as { count: number };
if (postCount.count === 0) {
  const insertPost = db.prepare("INSERT INTO posts (title, content, image_url, category) VALUES (?, ?, ?, ?)");
  insertPost.run("신재생 에너지 솔루션 도입", "주식회사 델타전력은 최신 태양광 및 풍력 발전 시스템을 통해 지속 가능한 미래를 설계합니다.", "https://images.unsplash.com/photo-1509391366360-fe5bb6583e2c?auto=format&fit=crop&q=80&w=800", "뉴스");
  insertPost.run("스마트 그리드 구축 사업 수주", "국가 기반 시설의 효율적인 전력 관리를 위한 스마트 그리드 프로젝트를 성공적으로 수주하였습니다.", "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800", "프로젝트");
  insertPost.run("전기 안전 점검 서비스 강화", "고객의 안전을 최우선으로 생각하며, 정기적인 전기 설비 점검 서비스를 대폭 강화하였습니다.", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800", "공지사항");
  insertPost.run("OO산업단지 공장 전기 설비 증설", "대규모 공장의 안정적인 전력 공급을 위한 특고압 수변전 설비 증설 공사를 성공적으로 완료하였습니다.", "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800", "시공사례");
  insertPost.run("XX빌딩 LED 조명 교체 및 에너지 절감", "노후된 조명 시스템을 고효율 LED로 전면 교체하여 연간 30% 이상의 에너지 절감 효과를 달성했습니다.", "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&q=80&w=800", "시공사례");
  insertPost.run("산업현장 전기공사 솔루션", "공장 및 빌딩의 안정적인 전력 공급을 위한 정밀 시공 서비스를 제공합니다.", "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800", "사업분야");
  insertPost.run("에너지 효율화 컨설팅", "전력 사용 패턴 분석을 통한 효율적인 에너지 관리 솔루션을 제안합니다.", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800", "사업분야");
}

const settingCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
if (settingCount.count === 0) {
  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  insertSetting.run("site_name", "주식회사 델타전력");
  insertSetting.run("primary_color", "#E11D48"); // Red-600
  insertSetting.run("font_family", "'ONE-Mobile-Gothic', sans-serif");
  insertSetting.run("contact_email", "info@deltapower.co.kr");
  insertSetting.run("contact_phone", "02-1234-5678");
  insertSetting.run("address", "서울특별시 강남구 테헤란로 123 델타빌딩 5층");
  insertSetting.run("hero_title", "가장 안전하고 빛나는 전기를 확보해드립니다");
  insertSetting.run("hero_subtitle", "산업현장 전기공사, 전기요금 컨설팅, 스마트 그리드 전문 주식회사 델타전력");
  insertSetting.run("hero_image_url", "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1920");
  insertSetting.run("logo_url", "https://i.imgur.com/FJfE1kQ.png");
}

const menuCount = db.prepare("SELECT COUNT(*) as count FROM menus").get() as { count: number };
if (menuCount.count === 0) {
  const insertMenu = db.prepare("INSERT INTO menus (label, link, order_index, type, content) VALUES (?, ?, ?, ?, ?)");
  insertMenu.run("회사소개", "#about", 0, "about", JSON.stringify({ 
    title: "Welcome to DELTA ELECTRIC", 
    text: "높은 품질, 안전 시공을 준수하는 델타전력입니다.\n오랜 경험과 노하우로 축적된 기술로 정확한 현장 파악과 빠른 진단으로 시공합니다.\n델타전력의 기술을 경험해보세요." 
  }));
  insertMenu.run("사업분야", "#services", 1, "services", JSON.stringify([
    { title: '산업현장 전기공사', desc: '공장, 빌딩, 상업시설 등 대규모 산업 현장의 안정적인 전력 공급을 위한 정밀 시공', icon: 'Zap' },
    { title: '전기요금 컨설팅', desc: '전력 사용 패턴 분석을 통한 효율적인 에너지 관리 및 전기 요금 절감 솔루션 제공', icon: 'TrendingDown' },
    { title: '신재생 에너지', desc: '태양광 발전 시스템 및 ESS 구축을 통한 친환경 에너지 생태계 조성', icon: 'Sun' },
  ]));
  insertMenu.run("시공사례", "#portfolio", 2, "posts", JSON.stringify({ category: "시공사례" }));
  insertMenu.run("프로젝트", "#projects", 3, "posts", JSON.stringify({ category: "프로젝트" }));
  insertMenu.run("견적문의", "#contact", 4, "contact", null);
  insertMenu.run("고객지원", "#support", 5, "posts", JSON.stringify({ category: "공지사항" }));
}

// Ensure columns and settings exist even if already seeded
try {
  const columns = db.prepare("PRAGMA table_info(menus)").all() as any[];
  if (!columns.some(c => c.name === 'type')) {
    db.exec("ALTER TABLE menus ADD COLUMN type TEXT DEFAULT 'link'");
    db.exec("ALTER TABLE menus ADD COLUMN content TEXT");
    
    // Update existing menus if they were just link types
    db.prepare("UPDATE menus SET type = 'about' WHERE label = '회사소개'").run();
    db.prepare("UPDATE menus SET type = 'services' WHERE label = '사업분야'").run();
    db.prepare("UPDATE menus SET type = 'posts' WHERE label = '시공사례'").run();
    db.prepare("UPDATE menus SET type = 'contact' WHERE label = '견적문의'").run();
  }

  if (!columns.some(c => c.name === 'parent_id')) {
    db.exec("ALTER TABLE menus ADD COLUMN parent_id INTEGER");
  }

  // Seed sub-menus for '사업분야' if they don't exist
  const businessMenu = db.prepare("SELECT id FROM menus WHERE label = '사업분야'").get() as { id: number } | undefined;
  if (businessMenu) {
    const subMenuCount = db.prepare("SELECT COUNT(*) as count FROM menus WHERE parent_id = ?").get(businessMenu.id) as { count: number };
    if (subMenuCount.count === 0) {
      const insertSubMenu = db.prepare("INSERT INTO menus (label, link, order_index, type, parent_id) VALUES (?, ?, ?, ?, ?)");
      insertSubMenu.run("전기공사", "#services-elec", 0, "link", businessMenu.id);
      insertSubMenu.run("통신공사", "#services-comm", 1, "link", businessMenu.id);
      insertSubMenu.run("소방전기공사", "#services-fire", 2, "link", businessMenu.id);
    }
  }

  // Update '회사소개' content to match the new request
  db.prepare(`
    UPDATE menus 
    SET content = ? 
    WHERE label = '회사소개' AND type = 'about'
  `).run(JSON.stringify({ 
    title: "Welcome to DELTA ELECTRIC", 
    text: "높은 품질, 안전 시공을 준수하는 델타전력입니다.\n오랜 경험과 노하우로 축적된 기술로 정확한 현장 파악과 빠른 진단으로 시공합니다.\n델타전력의 기술을 경험해보세요." 
  }));

  // Update font family to ONE Mobile Gothic
  db.prepare("UPDATE settings SET value = ? WHERE key = 'font_family'").run("'ONE-Mobile-Gothic', sans-serif");
  
  const heroImageCheck = db.prepare("SELECT value FROM settings WHERE key = ?").get("hero_image_url");
  if (!heroImageCheck) {
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("hero_image_url", "https://picsum.photos/seed/delta/1920/1080");
  }

  // Force update logo to the new Imgur version
  db.prepare("UPDATE settings SET value = ? WHERE key = 'logo_url'").run("https://i.imgur.com/FJfE1kQ.png");

  const logoCheck = db.prepare("SELECT value FROM settings WHERE key = ?").get("logo_url");
  if (!logoCheck) {
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("logo_url", "https://i.ibb.co/v4m0Yv8/delta-logo.png");
  }
} catch (e) {
  console.error("Logo check failed", e);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/posts", (req, res) => {
    const posts = db.prepare("SELECT * FROM posts ORDER BY created_at DESC").all();
    res.json(posts);
  });

  app.post("/api/posts", (req, res) => {
    const { title, content, image_url, category, created_at } = req.body;
    const info = db.prepare("INSERT INTO posts (title, content, image_url, category, created_at) VALUES (?, ?, ?, ?, ?)").run(
      title, 
      content, 
      image_url, 
      category, 
      created_at || new Date().toISOString()
    );
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/posts/:id", (req, res) => {
    const { title, content, image_url, category, created_at } = req.body;
    db.prepare("UPDATE posts SET title = ?, content = ?, image_url = ?, category = ?, created_at = ? WHERE id = ?").run(
      title, 
      content, 
      image_url, 
      category, 
      created_at,
      req.params.id
    );
    res.json({ success: true });
  });

  app.delete("/api/posts/:id", (req, res) => {
    db.prepare("DELETE FROM posts WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Menu Routes
  app.get("/api/menus", (req, res) => {
    const menus = db.prepare("SELECT * FROM menus ORDER BY order_index ASC").all();
    res.json(menus);
  });

  app.post("/api/menus", (req, res) => {
    const { label, link, order_index, type, content } = req.body;
    const info = db.prepare("INSERT INTO menus (label, link, order_index, type, content) VALUES (?, ?, ?, ?, ?)").run(label, link, order_index, type, content);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/menus/:id", (req, res) => {
    const { label, link, order_index, type, content } = req.body;
    db.prepare("UPDATE menus SET label = ?, link = ?, order_index = ?, type = ?, content = ? WHERE id = ?").run(label, link, order_index, type, content, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/menus/:id", (req, res) => {
    db.prepare("DELETE FROM menus WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsMap = settings.reduce((acc: any, curr: any) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsMap);
  });

  app.post("/api/settings", (req, res) => {
    const updates = req.body;
    const upsert = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    const transaction = db.transaction((data) => {
      for (const [key, value] of Object.entries(data)) {
        upsert.run(key, String(value));
      }
    });
    transaction(updates);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
