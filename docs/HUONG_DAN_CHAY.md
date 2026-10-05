# Hướng dẫn chạy EoS trên máy (Windows)

## 1. Cần có

| Công cụ | Phiên bản | Kiểm tra |
| --- | --- | --- |
| Node.js | ≥ 20.9 (khuyên dùng 22 LTS hoặc 24) | `node --version` |
| pnpm | 10.34.5 (có sẵn qua Corepack, không cần cài riêng) | `corepack pnpm --version` |
| Git | bất kỳ | `git --version` |

Chưa có Node thì tải ở https://nodejs.org (bản LTS).

### Về lệnh `pnpm`

Máy chưa cài `pnpm` toàn cục nên gõ `pnpm` sẽ báo *"command not found"*. Có 2 cách:

- **Cách A (khuyên dùng), bật một lần là xong.** Mở PowerShell bằng quyền **Administrator** rồi chạy:

  ```powershell
  corepack enable
  ```

  Từ đó gõ `pnpm …` bình thường.

- **Cách B, không cần quyền admin.** Thêm `corepack` vào trước mọi lệnh, ví dụ `corepack pnpm dev`.

Các lệnh bên dưới viết theo cách A. Nếu dùng cách B thì thêm `corepack` vào trước.

## 2. Cài đặt (lần đầu)

```bash
cd C:\Users\tuv_n\Desktop\tuan\EoS
pnpm install
```

Mất khoảng 2 phút. Không cần file `.env`: mọi cấu hình đều có giá trị mặc định trỏ tới Robinhood Chain testnet.

## 3. Chạy để phát triển (dev)

```bash
pnpm dev
```

Mở trình duyệt:

| Trang | Địa chỉ |
| --- | --- |
| Trang chủ (con mắt WebGL) | http://localhost:3000 |
| **Dashboard** | http://localhost:3000/observe |
| Kết quả observe một hợp đồng | http://localhost:3000/observe/0x33e4191705c386532ba27cBF171Db86919200B94 |
| Watchlist | http://localhost:3000/watchlist |
| Tình trạng mạng | http://localhost:3000/status |
| Launch | http://localhost:3000/launch |

Sửa code thì trang tự tải lại. Dừng server bằng `Ctrl + C`.

> Lần đầu mở mỗi trang ở chế độ dev sẽ hơi chậm (vài giây) vì Next.js biên dịch theo yêu cầu. Muốn xem đúng tốc độ thật thì chạy bản production ở mục 4.

## 4. Chạy bản production (nhanh, mượt như khi deploy)

```bash
pnpm build
pnpm start
```

Rồi mở http://localhost:3000. Đổi cổng nếu 3000 đang bận:

```bash
pnpm --filter @eos/web start --port 3100
```

## 5. Kiểm tra chất lượng trước khi commit

```bash
pnpm lint
pnpm typecheck      # nếu báo lỗi LayoutProps/PageProps: chạy pnpm build (hoặc pnpm dev) một lần trước
pnpm test           # unit + component (Vitest)
pnpm build
pnpm test:e2e       # Playwright, tự bật server ở cổng 3200, gọi testnet thật
```

Lần đầu chạy `test:e2e` có thể cần tải trình duyệt cho Playwright:

```bash
pnpm --filter @eos/web exec playwright install chromium
```

## 6. Cấu hình tuỳ chọn (`apps/web/.env.local`)

Chỉ cần tạo file này khi muốn đổi mặc định. File `.env*` đã nằm trong `.gitignore`, không bị commit.

```bash
# Đường dẫn công khai của app (dùng cho metadata/OG)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Mạng (mặc định đã đúng Robinhood Chain testnet)
NEXT_PUBLIC_ROBINHOOD_TESTNET_RPC_URL=https://rpc.testnet.chain.robinhood.com/rpc
NEXT_PUBLIC_EXPLORER_URL=https://explorer.testnet.chain.robinhood.com

# Chỉ phía server: RPC riêng (có API key) để không lộ ra trình duyệt
ROBINHOOD_TESTNET_RPC_URL=
EXPLORER_API_URL=
OBSERVE_RATE_LIMIT_PER_MINUTE=30

# Launch / mạng xã hội (để trống thì app hiện "sắp có")
NEXT_PUBLIC_VIBEVIBE_PROJECT_URL=
NEXT_PUBLIC_EOS_TOKEN_ADDRESS=
NEXT_PUBLIC_GITHUB_URL=
NEXT_PUBLIC_X_URL=
NEXT_PUBLIC_SHOWCASE_URL=
```

Sửa `.env.local` xong thì phải tắt rồi chạy lại `pnpm dev`. Biến `NEXT_PUBLIC_*` được nhúng lúc build, nên bản production phải `pnpm build` lại.

## 7. Lỗi thường gặp

| Hiện tượng | Cách xử lý |
| --- | --- |
| `pnpm: command not found` / `'pnpm' is not recognized` | Xem mục 1: `corepack enable` (quyền admin) hoặc dùng `corepack pnpm …` |
| `Port 3000 is in use` | Tắt server cũ, hoặc chạy cổng khác: `pnpm --filter @eos/web dev --port 3100` |
| Thẻ số liệu hiện **Unavailable / Offline** | RPC hoặc explorer testnet không phản hồi. Kiểm tra mạng, hoặc xem http://localhost:3000/status. App vẫn chạy, chỉ thiếu số liệu đó |
| Typecheck báo `Cannot find name 'LayoutProps'` | Các type này do Next.js tự sinh. Chạy `pnpm build` hoặc `pnpm dev` một lần |
| Con mắt trang chủ đứng yên | Bình thường khi máy bật *giảm chuyển động* (Reduce motion) hoặc không có WebGL. App dùng ảnh tĩnh thay thế |
| Muốn tạo lại ảnh banner/logo từ `assets/` | `pnpm assets:optimize` |

## 8. Hợp đồng (không bắt buộc)

Nút **Record observation** chỉ bật khi `EoSRegistry` đã được deploy. Cách deploy (cần Foundry và ví testnet) nằm ở [LAUNCH_RUNBOOK.md](LAUNCH_RUNBOOK.md), mục 1.
