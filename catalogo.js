const fechaCatalogo = "2026-12-18";

const equipos = [
  {
    "marca": "ASUS",
    "modelo": "Vivobook 14",
    "procesadorNombre": "Intel Core 5 120U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1699990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156926256/portatil-asus-vivobook-14-intel-core-5-120u-ram-8gb-ssd-512gb-led-fhd-14/156926257",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15-fd1340la",
    "procesadorNombre": "Intel Core 3",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 1909900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73648662/laphp15-fd1340lac3-8g512gfhd15-6/73648662?sponsoredClickData=%257B%2522isXLP%2522%253Atrue%252C%2522pageType%2522%253A%2522category%2522%252C%2522adType%2522%253A%2522products%2522%252C%2522platform%2522%253A%2522desktop%2522%252C%2522regionCode%2522%253A%2522co%2522%252C%2522context%2522%253A%257B%2522userIdentifier%2522%253A%2522MTc5NzU3MTE1NjM4OA%253D%253D%2522%252C%2522adIdentifier%2522%253A%2522u8kARwoQBrJMJSFgeh-bBKAGXYa4AxIQAaDy_lZVd_eZV030CuAClhoQAZhmZVTjfyGTMFAtscQHDyIMCgg3MzY0ODY2MhABMMnjakgBUKyh3LyoNGC2pBVyEAAAAAAAAAAAAAAAAAAAAAB4AYUBAAAgQQ%2522%252C%2522slot%2522%253A2%252C%2522signal%2522%253A%2522Computadores-Portatiles%2522%252C%2522categoryId%2522%253A%2522cat1361001%2522%252C%2522providerName%2522%253A%2522topsort%2522%257D%257D",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15.6” Full HD",
    "procesadorNombre": "AMD Ryzen 7 7730U",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2199990,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/127619966/portatil-hp-amd-ryzen-7-7730u-ssd-512gb-ram-16gb-led-15-6-full-hd/127619968",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15-Fd1151La",
    "procesadorNombre": "Intel Core Ultra 5 120U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2249900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73729044/lapthp15-fd1151lac5-8g512fhdtou/73729044?sponsoredClickData=%257B%2522isXLP%2522%253Atrue%252C%2522pageType%2522%253A%2522category%2522%252C%2522adType%2522%253A%2522products%2522%252C%2522platform%2522%253A%2522desktop%2522%252C%2522regionCode%2522%253A%2522co%2522%252C%2522context%2522%253A%257B%2522userIdentifier%2522%253A%2522MTc5NzU3MTE1NjM4OA%253D%253D%2522%252C%2522adIdentifier%2522%253A%2522O9JsoAoQBrJMJSFgeh-bBKAGXYa4AxIQAaDy_lZVd_eZV030CuAClhoQAZhmZVTjfyGTMFAtscQHDyIMCgg3MzcyOTA0NBABMMnjakgBUKyh3LyoNGCR8RdyEAAAAAAAAAAAAAAAAAAAAAB4AYUBAAAgQQ%2522%252C%2522slot%2522%253A1%252C%2522signal%2522%253A%2522Computadores-Portatiles%2522%252C%2522categoryId%2522%253A%2522cat1361001%2522%252C%2522providerName%2522%253A%2522topsort%2522%257D%257D",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15-Fc0287La",
    "procesadorNombre": "AMD Ryzen 7 7730U",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2349900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/73580860/hp-15-fc0287ryzen78gb-512gb/73580860?sponsoredClickData=%257B%2522isXLP%2522%253Atrue%252C%2522pageType%2522%253A%2522category%2522%252C%2522adType%2522%253A%2522products%2522%252C%2522platform%2522%253A%2522desktop%2522%252C%2522regionCode%2522%253A%2522co%2522%252C%2522context%2522%253A%257B%2522userIdentifier%2522%253A%2522MTc5NzU3MTE1NjM4OA%253D%253D%2522%252C%2522adIdentifier%2522%253A%2522j4QuXQoQBrJMJSFgeh-bBKAGXYa4AxIQAaDy_lZVd_eZV030CuAClhoQAZhmZVTjfyGTMFAtscQHDyIMCgg3MzU4MDg2MBABMMnjakgBUKyh3LyoNGCVlBlyEAAAAAAAAAAAAAAAAAAAAAB4AYUBAAAgQQ%2522%252C%2522slot%2522%253A7%252C%2522signal%2522%253A%2522Computadores-Portatiles%2522%252C%2522categoryId%2522%253A%2522cat1361001%2522%252C%2522providerName%2522%253A%2522topsort%2522%257D%257D",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "Ideapad Slim 3",
    "procesadorNombre": "Intel Core i5 13420H",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2563900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/150251939/portatil-ideapad-slim-3-i5-13420h-24gb-ram-512gb-ssd-15-3-fhd-green-light/150251940",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "LENOVO",
    "modelo": "IdeaPad 3",
    "procesadorNombre": "AMD Ryzen 7 7735HS",
    "ram": 24,
    "disco": 512,
    "tipo": "SSD",
    "precio": 2999900,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/153402910/portatil-lenovo-ip-3-15arp10-r7-7735hs-24-gb-512-gb-15/153402911",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "APPLE",
    "modelo": "MacBook Neo",
    "procesadorNombre": "Chip A18 Pro",
    "ram": 8,
    "disco": 256,
    "tipo": "SSD",
    "precio": 3599010,
    "tienda": "Alkosto",
    "url": "https://prd-ads.alkst.co/r?e=eyJ2IjoiMS4xNCIsImF2Ijo2MTU5NzQyLCJhdCI6MTE4ODksImJ0IjowLCJjbSI6NjU5Mjc0OTkyLCJjaCI6NjU0MjQsImNrIjp7fSwiY3IiOjk1MzE4Njc2MSwiZGkiOiJkYzEyMTRiMTI5M2U0NmI4OWY1OWI5ZDI4ZDdjYjg1OCIsImRqIjowLCJpaSI6IjE4MGIyYzc0YTdjZjRjMjJiMzE2ZjE0OTJiNGFmMWJmIiwiZG0iOjMsImZjIjoxMTI5NjMzNDAzLCJmbCI6ODY0NDc0Njg1LCJpcCI6IjIwLjY0LjIyMC44NiIsImt3IjoiYmlfMTA0X2Fsa29zLHNvcnRpbmc9YWxrb3N0b2luZGV4YWxnb2xpYXByZCIsIm1rIjoiYmlfMTA0X2Fsa29zIiwibnciOjExODIxLCJwYyI6NTAwMDAsIm9wIjo1MDAwMCwibXAiOjUwMDAwLCJlYyI6NTAwMDAsImdtIjowLCJlcCI6bnVsbCwicHIiOjI1ODY2NywicnQiOjIsInJzIjo1MDAsInNhIjoiOTYiLCJzYiI6ImktMGM1MGZkNzAzODJhOWZiNjQiLCJzcCI6MTcxMTI3MCwic3QiOjEzMDYyNzMsInVrIjoiR0ExLjEuMTgzNjAzNjA5OC4xNzk3NTcxMTQ1Iiwiem4iOjM4NzcxOSwidHMiOjE3OTc1NzExNDY2NzksInBuIjoiMzg3NzE5IiwiZ2MiOnRydWUsImdDIjp0cnVlLCJncyI6Im5vbmUiLCJkYyI6MSwidHoiOiJBbWVyaWNhL0JvZ290YSIsImFnIjoxLCJwcnAiOnsicHJvZHVjdElkIjoiaXRlbWRiOi8vMTE4MjEvMTM1LzE5NTk1MDg1MzU2OCIsInByb2R1Y3RNYWluQ2F0ZWdvcnlJZCI6IlBvcnTDoXRpbGVzIExhcHRvcHMgeSBDb252ZXJ0aWJsZXMgMiBlbiAxIn0sInBpZCI6Iml0ZW1kYjovLzExODIxLzEzNS8xOTU5NTA4NTM1NjgiLCJhY2wiOjMwLCJhY20iOiJTYW1lQnJhbmQiLCJhdmwiOjEsImF2bSI6IlNhbWVCcmFuZCIsImF0biI6eyJrIjp7InQiOiJTYW1lQ2F0ZWdvcnlCcmFuZCIsImwiOjMwfSwiaSI6W3sicCI6IjE5NTk1MDg1MzU2OCIsInQiOiJTYW1lUHJvZHVjdCJ9LHsidCI6IlNhbWVDYXRlZ29yeUJyYW5kIiwiYyI6IlBvcnTDoXRpbGVzIExhcHRvcHMgeSBDb252ZXJ0aWJsZXMgMiBlbiAxIiwiYiI6IkFQUExFIn0seyJ0IjoiU2FtZUJyYW5kIiwiYiI6IkFQUExFIn1dfSwidiI6eyJ0IjoiU2FtZUJyYW5kIiwibCI6MX19LCJ1ciI6bnVsbH0&s=gJMrYiVQZnSirDGzy5KJE8OPpo0&url=https://www.alkosto.com/macbook-neo-chip-a18-pro-cpu-6-nucleos-gpu-5-nucleos-ram/p/195950853568",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "HP",
    "modelo": "Victus 15",
    "procesadorNombre": "AMD Ryzen 7 7445HS",
    "ram": 16,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3888000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/156842404/portatil-gamer-hp-victus-15-ryzen-7-7445hs-ram-16gb-ssd-512gb-rtx-4050-6gb/156842405",
    "usos": [
      "Juegos",
      "Diseño"
    ]
  },
  {
    "marca": "ASUS",
    "modelo": "Vivobook 15.6",
    "procesadorNombre": "Intel Core 5 Serie 3",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 3999050,
    "tienda": "Alkosto",
    "url": "https://prd-ads.alkst.co/r?e=eyJ2IjoiMS4xNCIsImF2Ijo2MTU5NzQ0LCJhdCI6MTEzMDQsImJ0IjowLCJjbSI6NjU5Mjc0OTk1LCJjaCI6NjU0MjQsImNrIjp7fSwiY3IiOjk1MjgxNTAwNSwiZGkiOiI4M2FjYjU4NzJhZWY0MmY1OTQxMTM2MWZkMDlhMDAwYiIsImRqIjozLCJpaSI6IjU1ODQzOGQwZDdhNzQ2NDRhNzViOTA5OWE3NWE1MjQzIiwiZG0iOjMsImZjIjoxMTI5MjQ0Nzk4LCJmbCI6ODY0Mzk2MjI5LCJpcCI6IjIwLjY0LjIyMC44NiIsImt3IjoiYmlfMTA0X2Fsa29zLHNvcnRpbmc9YWxrb3N0b2luZGV4YWxnb2xpYXByZCIsIm1rIjoiYmlfMTA0X2Fsa29zIiwibnciOjExODIxLCJwYyI6MCwib3AiOjAsIm1wIjowLCJlYyI6MCwiZ20iOjAsImVwIjpudWxsLCJwciI6MjU4NjY4LCJydCI6MSwicnMiOjUwMCwic2EiOiI5NiIsInNiIjoiaS0wYzUwZmQ3MDM4MmE5ZmI2NCIsInNwIjoxNzExMjcwLCJzdCI6MTMwNjI3MywidWsiOiJHQTEuMS4xODM2MDM2MDk4LjE3OTc1NzExNDUiLCJ6biI6MzM0MjI1LCJ0cyI6MTc5NzU3MTE0NjY3OCwicG4iOiIzMzQyMjUiLCJnYyI6dHJ1ZSwiZ0MiOnRydWUsImdzIjoibm9uZSIsImRjIjoxLCJ0eiI6IkFtZXJpY2EvQm9bogRhIiwiYWciOjEsInBycCI6eyJwcm9kdWN0SWQiOiJpdGVtZGI6Ly8xMTgyMS8xMzUvNDcxMTYzNjYyNTYzMCIsInByb2R1Y3RNYWluQ2F0ZWdvcnlJZCI6IlBvcnTDoXRpbGVzIExhcHRvcHMgeSBDb252ZXJ0aWJsZXMgMiBlbiAxIn0sInBpZCI6Iml0ZW1kYjovLzExODIxLzEzNS80NzExNjM2NjI1NjMwIiwiYXRuIjp7ImkiOlt7InQiOiJTYW1lQ2F0ZWdvcnlCcmFuZCIsImMiOiJQb3J0w6F0aWxlcyBMYXB0b3BzIHkgQ29udmVydGlibGVzIDIgZW4gMSIsImIiOiJBU1VTIn0seyJwIjoiNDcxMTYzNjYyNTYzMCIsInQiOiJTYW1lUHJvZHVjdCJ9LHsidCI6IlNhbWVCcmFuZCIsImIiOiJBU1VTIn1dfSwidXIiOm51bGx9&s=YPA8LEA9ZGUYy7kml2cb6g8cI4w&url=https://www.alkosto.com/computador-portatil-asus-vivobook-156-pulgadas-x1504ma/p/4711636625630",
    "usos": [
      "Estudiar",
      "Oficina"
    ]
  },
  {
    "marca": "HP",
    "modelo": "15",
    "procesadorNombre": "AMD Ryzen 7",
    "ram": 8,
    "disco": 512,
    "tipo": "SSD",
    "precio": 4149000,
    "tienda": "Ktronix",
    "url": "https://prd-ads.alkst.co/r?e=eyJ2IjoiMS4xNCIsImF2Ijo2MTY5MzkzLCJhdCI6MTEzMDQsImJ0IjowLCJjbSI6NjU5Mjc0ODE3LCJjaCI6NjU0MjQsImNrIjp7fSwiY3IiOjk1MjgxNTAxMywiZGkiOiJhYTk4YzFiNmI5Zjg0MmExOGJlMmM5NzkwNzVmODlkOSIsImRqIjowLCJpaSI6IjRmZDZkNjFkMDNiYzRjZTFiYWY3M2I4ZjkxZTYwN2VjIiwiZG0iOjMsImZjIjoxMTI5MjQ0ODA2LCJmbCI6ODY0Mzk2NDAzLCJpcCI6IjIwLjY0LjIyMC44NiIsImt3IjoiYmlfMTA0X2t0cm9uLHNvcnRpbmc9a3Ryb25peGluZGV4YWxnb2xpYXByZCIsIm1rIjoiYmlfMTA0X2t0cm9uIiwibnciOjExODIxLCJwYyI6MCwib3AiOjAsIm1wIjowLCJlYyI6MCwiZ20iOjAsImVwIjpudWxsLCJwciI6MjU4NjY4LCJydCI6MSwicnMiOjUwMCwic2EiOiI5NiIsInNiIjoiaS0wOTJhZDMwZDEzZTIzYmIxNCIsInNwIjoxNjE2NjEzLCJzdCI6MTMwNjI3NCwidWsiOiJHQTEuMS4xMzQ2MjIwMjYuMTc5NzU3MTE1MCIsInpuIjozMzM0OTUsInRzIjoxNzk3NTcxMTUwOTU5LCJwbiI6IjMzMzQ5NSIsImdjIjp0cnVlLCJnQyI6dHJ1ZSwiZ3MiOiJub25lIiwiZGMiOjEsInR6IjoiQW1lcmljYS9Cb2dvdGEiLCJhZyI6MSwicHJwIjp7InByb2R1Y3RJZCI6Iml0ZW1kYjovLzExODIxLzEzNS8xOTk2NDI0NTg3MzQiLCJwcm9kdWN0TWFpbkNhdGVnb3J5SWQiOiJQb3J0w6F0aWxlcyBMYXB0b3BzIHkgQ29udmVydGlibGVzIDIgZW4gMSJ9LCJwaWQiOiJpdGVtZGI6Ly8xMTgyMS8xMzUvMTk5NjQyNDU4NzM0IiwiYXRuIjp7ImkiOlt7InQiOiJTYW1lQnJhbmQiLCJiIjoiSFAifSx7InAiOiIxOTk2NDI0NTg3MzQiLCJ0IjoiU2FtZVByb2R1Y3QifSx7InQiOiJTYW1lQ2F0ZWdvcnlCcmFuZCIsImMiOiJQb3J0w6F0aWxlcyBMYXB0b3BzIHkgQ29udmVydGlibGVzIDIgZW4gMSIsImIiOiJIUCJ9XX0sInVyIjpudWxsfQ&s=BoUJk7inVOdwZgQbD3txfKt5Jl0&url=https://www.ktronix.com/computador-portatil-hp-15-pulgadas-fc0287la-amd-ryzen-7/p/199642458734",
    "usos": [
      "Estudiar",
      "Oficina",
      "Diseño"
    ]
  },
  {
    "marca": "GIGABYTE",
    "modelo": "Gaming A16",
    "procesadorNombre": "Intel Core i7 13620H",
    "ram": 16,
    "disco": 1000,
    "tipo": "SSD",
    "precio": 4752000,
    "tienda": "Falabella",
    "url": "https://www.falabella.com.co/falabella-co/product/158757958/portatil-gamer-gigabyte-gaming-a16-core-i7-13620h-ram-16gb-ssd-1tb-rtx-5060-8gb/158757962",
    "usos": [
      "Juegos",
      "Diseño",
      "Oficina"
    ]
  }
];
