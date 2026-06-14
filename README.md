# TeachFlow AI V12 自主練習 × 案例庫

## 功能
- 學員程度只有 UGY / PGY
- 學員可自主練習，不需教師控制答題節奏
- 教師可 AI 生成案例並儲存到案例庫
- 案例庫可重複使用
- 教師可查看學員作答紀錄
- 可從案例庫建立課堂互動 QR Code
- Redis 永久儲存

## GitHub 正確結構
最外層必須直接看到：

package.json
vercel.json
api/
public/
README.md

## Environment Variables
OPENAI_API_KEY
OPENAI_MODEL=gpt-4.1-mini

KV_REST_API_URL
KV_REST_API_TOKEN

或：

UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN

## 部署後檢查
打開 /api/debug，需看到 using: Upstash Redis。
