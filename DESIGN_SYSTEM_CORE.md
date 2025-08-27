# 🎨 Kıvılcım Design System - Core Foundation

*Bu dosya proje boyunca değişmeyecek temel design kurallarını içerir*

---

## 🎯 Design Philosophy

**"Minimal, Güvenilir, Profesyonel"**
- **Minimal**: Gereksiz element yok, her şey bir amaca hizmet eder
- **Güvenilir**: Tutarlı renkler, tipografi, spacing
- **Profesyonel**: Kadın profesyonellere yönelik, ciddi ve modern

---

## 🎨 Core Color System

### Primary Colors (Ana Renkler) - DEĞİŞMEZ
```scss
navy.500: '#0f4c75'    // 🔵 PRIMARY - Ana marka rengi (butonlar, başlıklar)
teal.500: '#26b9ad'    // 🟢 ACCENT - Vurgu rengi (ikonlar, linkler, başarı)
gray.600: '#4b5563'    // ⚫ TEXT - Ana metin rengi
cream.50: '#fefdfb'    // ⚪ BACKGROUND - Ana arka plan
```

### Semantic Colors (Anlam Renkleri) - DEĞİŞMEZ
```scss
success.500: '#10b981' // ✅ Başarı durumları
warning.500: '#f59e0b' // ⚠️ Uyarı durumları  
error.500: '#ef4444'   // ❌ Hata durumları
purple.500: '#8b5cf6'  // 💎 Premium/özel özellikler
```

### Usage Rules (Kullanım Kuralları)
1. **Navy**: Primary actionlar (ana butonlar, header'lar)
2. **Teal**: Secondary actionlar (ikonlar, linkler, badges)
3. **Gray**: Text hierarchy (600=ana metin, 500=ikincil, 400=placeholder)
4. **Cream**: Background variations (50=ana, 100=kart içleri)

---

## 🔤 Typography System

### Font Family - DEĞİŞMEZ
```css
font-family: 'Inter', system-ui, sans-serif
```

### Font Scale (Sabit Hiyerarşi)
```scss
xs: 12px    // Micro text (timestamps, metadata)
sm: 14px    // Small text (labels, captions)  
md: 16px    // ⭐ BODY TEXT (standart içerik)
lg: 18px    // Large body (kart açıklamaları)
xl: 20px    // Subheadings (alt başlıklar)
2xl: 24px   // Card titles (kart başlıkları)
3xl: 30px   // Section titles (bölüm başlıkları)
4xl: 36px   // Page titles (sayfa başlıkları)  
5xl: 48px   // Hero titles mobile
6xl: 60px   // Hero titles desktop
```

### Font Weight Rules
```scss
normal: 400   // Sadece uzun metinler için
medium: 500   // ⭐ STANDART (body text, labels)
semibold: 600 // ⭐ EMPHASIS (subheadings, important)  
bold: 700     // ⭐ STRONG (headlines, titles)
```

---

## 📏 Spacing System

### Space Scale - DEĞİŞMEZ
```scss
1: 4px    // Çok küçük (icon-text arası)
2: 8px    // Küçük (related elements)
3: 12px   // 
4: 16px   // ⭐ STANDART (genel spacing)
6: 24px   // ⭐ MEDIUM (component arası)
8: 32px   // ⭐ LARGE (section arası)
12: 48px  // XL (major sections)
16: 64px  // XXL (page sections)
```

### Usage Rules
- **Component içi**: 3, 4, 6
- **Component arası**: 6, 8  
- **Section arası**: 8, 12, 16
- **Container padding**: 4 (mobile), 8 (desktop)

---

## 🔘 Component Rules

### Button System
```jsx
// Primary Action
bg="navy.500" color="white" size="md" borderRadius="xl"

// Secondary Action  
variant="outline" borderColor="navy.300" color="navy.600"

// Tertiary Action
variant="ghost" color="gray.600"
```

### Card System  
```jsx
// Standard Card
bg="white" borderRadius="2xl" boxShadow="sm" border="1px" borderColor="gray.100"

// Elevated Card (önemli içerik)
variant="elevated" boxShadow="lg"

// Gradient Card (stats, premium)
variant="gradient" bgGradient="linear(135deg, navy.500, teal.500)"
```

### Icon Rules
- **Size**: 20px (normal), 24px (büyük), 16px (küçük)
- **Color**: teal.500 (accent), gray.500 (normal), navy.500 (primary)
- **Style**: Line + fill kombination (modern)

---

## 📱 Responsive Rules

### Breakpoints - DEĞİŞMEZ
```scss
base: 0px      // Mobile (320px+)
sm: 480px      // Large mobile  
md: 768px      // Tablet
lg: 992px      // Desktop
xl: 1280px     // Large desktop
```

### Layout Rules
```jsx
// Container genişlikleri
maxW={{ base: "100%", sm: "480px", md: "768px", lg: "1200px", xl: "1400px" }}

// Padding pattern
px={{ base: 4, md: 8 }}  
py={{ base: 4, md: 8 }}

// Grid pattern  
columns={{ base: 1, sm: 2, lg: 3, xl: 4 }}
spacing={{ base: 4, md: 6, lg: 8 }}
```

---

## 🚫 YAPILMAYACAKLAR

### ❌ Renk Kuralları
- Hardcoded hex kodları kullanma: `color="#0f4c75"` ❌
- Random gradientler: `bgGradient="linear(pink, purple)"` ❌  
- Çok fazla farklı renk: Sadece core palette kullan ✅

### ❌ Typography Kuralları
- Arbitrary font sizes: `fontSize="17px"` ❌
- Çok fazla font weight: Max 3-4 farklı weight ✅
- Inconsistent line heights: Hep `lineHeight="tall"` ✅

### ❌ Spacing Kuralları  
- Custom spacing: `margin="23px"` ❌
- Inline styles: `style={{margin: '10px'}}` ❌
- Inconsistent patterns: Hep aynı responsive pattern ✅

---

## ✅ EKLEME KURALLARI

### Yeni Renk Ekleme
1. **Sadece gerektiğinde** yeni renk ekle
2. **Core palette**'e uygun olsun (navy, teal, gray ailesi)
3. **Semantic meaning** olsun (success, warning, error)
4. **25, 50, 100, 200, ..., 900, 950** tüm tonlarını ekle

### Yeni Component Ekleme
1. **Existing patterns**'i takip et
2. **Core colors** kullan
3. **Standard spacing** kullan  
4. **Responsive** olsun
5. **Hover/focus states** ekle

### Yeni Typography Ekleme
1. **Mevcut hierarchy**'ye uy
2. **Semantic HTML** kullan (h1, h2, p)
3. **Line height** tutarlı olsun
4. **Color hierarchy** koru (navy.800 > gray.700 > gray.600)

---

Bu kurallar **değişmez**. Her yeni ekleme bu foundation'a uymalı! 🎯