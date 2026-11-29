# P2-Challenge-2 (Client Side)

> Tuliskan API Docs kamu di sini
## API Docs

Base URL: `https://api.p2.gc01aio.foxhub.space`

| Fitur | Method | Endpoint | Autentikasi |
|---|---|---|---|
| Daftar artikel public | GET | `/apis/pub/blog/posts` | Publik |
| Detail artikel public | GET | `/apis/pub/blog/posts/:id` | Publik |
| Login | POST | `/apis/auth/login` | Publik |
| Daftar artikel CMS | GET | `/apis/blog/posts` | Bearer token |
| Detail artikel CMS | GET | `/apis/blog/posts/:id` | Bearer token |
| Tambah artikel | POST | `/apis/blog/posts` | Bearer token |
| Edit artikel | PUT | `/apis/blog/posts/:id` | Bearer token |
| Upload gambar artikel | PATCH | `/apis/blog/posts/:id` | Bearer token |
| Hapus artikel | DELETE | `/apis/blog/posts/:id` | Bearer token |
| Daftar kategori CMS | GET | `/apis/blog/categories` | Bearer token |
| Tambah Staff | POST | `/apis/auth/add-user` | Bearer token Admin |