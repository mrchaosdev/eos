# EoS — Launch Runbook (vibe/vibe testnet)

Các bước cần **chính bạn** làm (cần ví, tài khoản và chữ ký của bạn) để đưa EoS lên vibe/vibe testnet. Code đã sẵn sàng. Mỗi bước có ghi chỗ cần cập nhật trong app.

> Category: **Vibecoded / Product**. Yêu cầu tối thiểu: có MVP / demo / prototype / usable flow. EoS đã đáp ứng (observe thật trên testnet, ví, ghi on-chain).

---

## 0. Chuẩn bị ví

1. Cài ví EVM (MetaMask, Rabby, Coinbase Wallet…).
2. Thêm mạng: https://faucet.testnet.chain.robinhood.com/add-chain (chain ID `46630`, RPC `https://rpc.testnet.chain.robinhood.com/rpc`).
3. Lấy testnet ETH: https://faucet.testnet.chain.robinhood.com/

## 1. Deploy EoSRegistry (khuyến nghị, khoảng 2 phút)

Bước này bật nút **Record observation**, chức năng on-chain thật của sản phẩm.

```bash
# một lần: tạo keystore mã hoá (dán private key của ví deploy, đặt mật khẩu)
cast wallet import eos-deployer --interactive

cd eos
pnpm --filter @eos/contracts setup        # cài forge-std
pnpm --filter @eos/contracts deploy:testnet
```

Script sẽ tự ghi địa chỉ vào `packages/contracts/deployments/46630.json`. Dùng ví riêng cho testnet, đừng dùng ví chứa tài sản thật.

## 2. Public repository (GitHub)

```bash
cd eos
git init && git add . && git commit -m "feat: EoS MVP"
gh repo create eos --public --source . --push
```

Sau đó đặt `NEXT_PUBLIC_GITHUB_URL=https://github.com/<you>/eos`.

## 3. Deploy web (Vercel)

1. Import repo trên Vercel. Đặt **Root Directory** là `apps/web` (Vercel tự nhận pnpm workspace).
2. Env vars: copy từ `apps/web/.env.example`. Bắt buộc có `NEXT_PUBLIC_APP_URL=https://<domain>`, các biến còn lại có default.
3. Deploy, rồi kiểm tra `/status`: RPC và Explorer phải ở trạng thái Operational.

## 4. Social presence

Tạo X/Twitter cho EoS. Ảnh có sẵn trong `assets/marketing/`:
- Banner X: tải "X banner" trong Brand kit ở `/launch` (1500×500, lấy từ `eos-x-banner.png`)
- Avatar: tải "Token image" trong Brand kit

Đặt `NEXT_PUBLIC_X_URL`.

## 5. Launch trên vibe/vibe

1. Vào https://testnet.vibevibe.fun và kết nối ví (mạng Robinhood testnet).
2. Tạo project/token kèm bonding curve:
   - **Name:** EoS
   - **Ticker:** gợi ý `EYE` (vì `EOS` trùng ticker của một mạng lớn có sẵn). Bạn chọn.
   - **Category:** Vibecoded / Product
   - **Description:** "The Eye sees the chain. Observe wallets, contracts and signals on Robinhood Chain testnet." kèm link app
   - **Image:** tải "Token image" trong mục **Brand kit** ở trang `/launch` (`/brand/kit/eos-token-image-1024.png`, 1024×1024, lấy từ `eos-app-icon.png`)
   - **Links:** website (Vercel URL), X, GitHub
3. Ký giao dịch tạo curve trong ví. **Đọc kỹ ví hiển thị gì trước khi ký.**
4. Copy **địa chỉ token** và **URL trang project** trên vibe/vibe.

## 6. Nối launch vào app

Thêm vào env trên Vercel rồi redeploy:

```bash
NEXT_PUBLIC_EOS_TOKEN_ADDRESS=0x...          # app sẽ tự đọc name/symbol/supply on-chain
NEXT_PUBLIC_VIBEVIBE_PROJECT_URL=https://testnet.vibevibe.fun/...
```

Trang `/launch` sẽ chuyển sang trạng thái **Live on the curve**, và nút "Enter the curve" trỏ tới trang project.

## 7. Showcase

Đăng nội dung trong `docs/SHOWCASE.md` vào kênh **project-showcase**, sau đó đặt `NEXT_PUBLIC_SHOWCASE_URL` (link tới post) để checklist đủ 7/7.

## 8. Khi gặp vấn đề

Hỏi trong kênh **builder-help**. Kèm request ID hiển thị trong mục "Technical details" của màn hình lỗi.

---

### Checklist cuối (khớp với blueprint §58)

- [ ] Site public trên HTTPS
- [ ] Wallet flow trên Robinhood testnet chạy được
- [ ] Observe dùng dữ liệu testnet thật
- [ ] EoSRegistry đã deploy (nút Record hoạt động)
- [ ] Token/project đã launch trên vibe/vibe, đúng category
- [ ] Link bonding curve hiện trong app
- [ ] X account public
- [ ] Đã post showcase
- [ ] README hướng dẫn test, repo public
- [ ] Đã kiểm tra trên mobile
- [ ] OG card hiển thị đúng (thử dán link vào X hoặc Discord)
