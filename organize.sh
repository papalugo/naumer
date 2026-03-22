#!/bin/bash
mkdir -p public/images/banners public/images/highlights public/images/others
mv public/banner-1.webp public/images/banners/ 2>/dev/null || true
mv public/banner-2.webp public/images/banners/ 2>/dev/null || true
mv public/banner-3.webp public/images/banners/ 2>/dev/null || true
mv public/banner-4.webp public/images/banners/ 2>/dev/null || true
mv public/logo-inline.svg public/images/others/ 2>/dev/null || true
echo "Organization move complete"
