# Message API

## GET /api/messages

メッセージ一覧を取得します。

### レスポンス

```json
[
  {
    "id": 1,
    "username": "kanon",
    "message": "こんにちは",
    "created_at": "2026-06-30T10:00:00.000Z"
  }
]
```

---

## POST /api/messages

メッセージを追加します。

### リクエスト

```json
{
  "username": "kanon",
  "message": "こんにちは"
}
```

### レスポンス

```json
{
  "id": 1,
  "username": "kanon",
  "message": "こんにちは",
  "created_at": "2026-06-30T10:00:00.000Z"
}
```

---

## DELETE /api/messages/:id

指定したメッセージを削除します。

### レスポンス

```json
{
  "message": "削除しました"
}
```