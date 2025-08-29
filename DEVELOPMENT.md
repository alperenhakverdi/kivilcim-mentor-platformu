# 🛠️ Geliştirici Rehberi

Bu dokümanda Kıvılcım Mentor Platformu'nun teknik detayları, geliştirme standartları ve best practice'leri bulunmaktadır.

---

## 🏗️ Mimari Overview

### Teknoloji Stack Detayları
```typescript
// Framework & Language
Next.js 15.5.2 (App Router)
React 19.1.0
TypeScript 5.x (strict mode)

// UI & Styling
Chakra UI v2.8.2
Framer Motion v12.23.12
React Icons v5.5.0
@fontsource/inter

// Backend Services
Firebase Auth v12.1.0
Firebase Firestore
Google Gemini API v0.24.1

// Form Management
React Hook Form v7.62.0
Yup validation

// Development
ESLint v9
TypeScript strict mode
```

### Proje Yapısı Detayları

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── matching/      # AI matching endpoints
│   │   └── requests/      # Request management
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── profile/           # Profile pages
│
├── components/            # React components
│   ├── auth/             # Login, Register, RoleSelection
│   ├── common/           # ProtectedRoute, shared components
│   ├── dashboard/        # MenteeDashboard, MentorDashboard
│   ├── layout/           # Navbar, Sidebar, layouts
│   ├── matching/         # MentorCard, MentorSuggestions
│   ├── profile/          # Profile forms ve display
│   └── providers/        # ChakraProvider, context providers
│
├── services/             # Business logic
│   ├── firebase.ts      # Firebase configuration
│   ├── gemini.ts         # AI matching service
│   ├── matching.ts       # Mentor-mentee matching
│   ├── requests.ts       # Request management
│   └── notifications.ts  # Notification handling
│
├── hooks/                # Custom hooks
│   └── useAuth.tsx       # Authentication hook
│
├── types/                # TypeScript definitions
│   └── index.ts          # Tüm tip tanımları
│
├── constants/            # Configuration
│   └── index.ts          # Sabitler ve configuration
│
└── styles/               # Styling
    └── theme.ts          # Chakra UI custom theme
```

---

## 🚀 Development Setup

### Gereksinimler
- **Node.js**: v18.17.0 veya üzeri
- **npm**: v9.6.7 veya üzeri
- **Firebase Account**: Authentication ve Firestore için
- **Gemini API Key**: AI matching için

### Kurulum Adımları

1. **Environment Setup**
```bash
# .env.local dosyasını oluşturun ve aşağıdaki değişkenleri ekleyin:

# Firebase Configuration  
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdefgh

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key
```

2. **Firebase Setup**
```bash
# Firebase Console'dan proje oluşturun
# Authentication > Sign-in method > Email/Password aktif edin
# Firestore Database oluşturun
```

3. **Development Server**
```bash
npm run dev
# http://localhost:3000
```

---

## 📝 Coding Standards

### TypeScript Kuralları
```typescript
// ✅ Strict typing kullanın
interface UserProfile {
  uid: string;
  email: string;
  role: 'mentor' | 'mentee';
  profileCompleted: boolean;
}

// ❌ Any kullanmayın
const userData: any = {};

// ✅ Union types tercih edin
type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled';
```

### React Component Patterns
```tsx
// ✅ Functional components + hooks
const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  
  // Custom hook kullanımı
  const { user } = useAuth();
  
  return (
    <form onSubmit={handleSubmit}>
      {/* component content */}
    </form>
  );
};

// ✅ Props interface tanımı
interface ProfileFormProps {
  onSubmit: (data: ProfileData) => void;
  loading?: boolean;
}
```

### Service Layer Pattern
```typescript
// services/example.ts
class ExampleService {
  async getData(id: string): Promise<DataType> {
    try {
      // Firebase/API calls
      return data;
    } catch (error) {
      console.error('Service error:', error);
      throw error;
    }
  }
}

export const exampleService = new ExampleService();
```

---

## 🎨 Styling Guidelines

### Chakra UI Usage
```tsx
// ✅ Chakra components tercih edin
import { Button, Card, CardBody, Text } from '@chakra-ui/react';

const Component = () => (
  <Card>
    <CardBody>
      <Text fontSize="md" color="gray.600">Content</Text>
      <Button colorScheme="blue" size="md">Action</Button>
    </CardBody>
  </Card>
);

// ✅ Theme colors kullanın
<Button colorScheme="navy">Primary Action</Button>
<Text color="teal.500">Accent Text</Text>
```

### Responsive Design
```tsx
// ✅ Chakra breakpoints kullanın
<Box
  w={{ base: "full", md: "md" }}
  p={{ base: 4, md: 6 }}
  fontSize={{ base: "sm", md: "md" }}
>
  Content
</Box>
```

---

## 🔧 State Management

### Authentication State
```tsx
// useAuth hook kullanımı
const { user, loading, signIn, signOut } = useAuth();

// Protected routes
<ProtectedRoute>
  <DashboardContent />
</ProtectedRoute>
```

### Form State
```tsx
// React Hook Form + Yup validation
const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required()
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(schema)
});
```

---

## 🧪 Testing Guidelines

### Test Setup (Önerilen)
```bash
# Test dependencies (henüz kurulu değil)
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

### Component Test Example
```tsx
// __tests__/components/auth/LoginForm.test.tsx
import { render, screen } from '@testing-library/react';
import { LoginForm } from '@/components/auth/LoginForm';

describe('LoginForm', () => {
  it('renders login form fields', () => {
    render(<LoginForm />);
    
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });
});
```

---

## 🔍 Debugging

### Common Issues

1. **Firebase Connection**
```bash
# Console'da Firebase init hatası varsa:
# .env.local dosyasındaki değişkenleri kontrol edin
# Firebase console'dan doğru config'i alın
```

2. **Gemini API Errors**
```typescript
// services/gemini.ts'da fallback mekanizması var
// API fail olursa basit algoritma devreye girer
```

3. **Build Errors**
```bash
# TypeScript errors
npm run lint

# Next.js build
npm run build
```

---

## 🚀 Deployment

### Vercel Deployment
```bash
# Environment variables Vercel'e ekleyin
# Otomatik deploy için GitHub connect edin
```

### Firebase Hosting (Alternative)
```bash
npm install -g firebase-tools
firebase init hosting
npm run build
firebase deploy
```

---

## 📊 Performance

### Optimization Checklist
- [ ] React.memo for expensive components
- [ ] useMemo for heavy calculations  
- [ ] useCallback for event handlers
- [ ] Dynamic imports for large components
- [ ] Image optimization with Next.js Image

### Bundle Analysis
```bash
# Bundle analyzer kurulumu
npm install --save-dev @next/bundle-analyzer

# package.json'a eklenen script
npm run analyze
```

---

## 🔐 Security

### Best Practices
- ✅ Firebase Rules düzgün configure edilmiş
- ✅ Environment variables kullanılıyor
- ✅ API routes authentication kontrolü (TODO)
- ✅ XSS koruması için input validation

### Security Checklist
- [ ] API endpoints authentication
- [ ] Input sanitization
- [ ] CORS configuration
- [ ] Rate limiting implementation

---

## 📚 Resources

### Documentation Links
- [Next.js App Router](https://nextjs.org/docs/app)
- [Chakra UI Components](https://chakra-ui.com/docs/components)
- [Firebase Web SDK](https://firebase.google.com/docs/web/setup)
- [Gemini API](https://ai.google.dev/docs)

### Useful Commands
```bash
# Code quality
npm run lint                 # ESLint check
npm run lint:fix            # Auto-fix linting issues

# Build
npm run build               # Production build
npm run start               # Production server

# Development
npm run dev                 # Development server with hot reload
```

---

**🎯 Bu proje orta ölçekli bir MVP olarak tasarlanmıştır. Over-engineering yapmaktan kaçının ve pratik çözümleri tercih edin.**