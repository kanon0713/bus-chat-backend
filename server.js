require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

// PostgreSQL接続
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

// 接続確認
pool.query("SELECT NOW()")
  .then(() => console.log("PostgreSQL接続成功！"))
  .catch((err) => console.error("接続失敗:", err));

// 動作確認
app.get("/", (req, res) => {
  res.send("サーバーが起動しています！");
});

// ==========================
// GET メッセージ一覧取得
// ==========================
app.get("/api/messages", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM messages ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "取得できませんでした" });
  }
});

// ==========================
// POST メッセージ追加
// ==========================
app.post("/api/messages", async (req, res) => {
  const { username, message } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO messages (username, message) VALUES ($1, $2) RETURNING *",
      [username, message]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "追加できませんでした" });
  }
});

// ==========================
// DELETE メッセージ削除
// ==========================
app.delete("/api/messages/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM messages WHERE id = $1", [id]);

    res.json({
      message: "削除しました",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "削除できませんでした" });
  }
});

// サーバー起動
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});