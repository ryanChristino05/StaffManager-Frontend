# 📱 StaffManagerApp - Gestion du Personnel et des Présences

## 🎯 Vue d'ensemble du projet

**StaffManagerApp** est une application React Native complète pour la gestion des employés, des services, et du système de pointage (check-in/check-out). L'application dispose de deux rôles principaux : **AdminRH** et **Employé**.

---

## 🏗️ Architecture Générale

```
StaffManagerApp
├── Backend (C# / ASP.NET Core)
│   └── API REST avec JWT Auth
├── Frontend (React Native)
│   ├── Navigation
│   ├── Screens (Écrans)
│   ├── APIs (Appels HTTP)
│   ├── Services (Logique métier)
│   ├── Context (État global)
│   └── Types (TypeScript)
```

---

## 🔐 Authentification

### Flux de connexion
1. L'utilisateur se connecte avec **email + password**
2. Le backend vérifie les identifiants et retourne un **token JWT**
3. Le token est stocké en **AsyncStorage** (stockage local)
4. À chaque requête, le token est envoyé dans le header `Authorization: Bearer <token>`

### Types d'utilisateurs
- **AdminRH** : Accès complet (gestion employés, services, présences)
- **Employe** : Accès limité (pointage, historique, changement mot de passe)

**Fichiers clés :**
- `src/context/AuthContext.tsx` - Gestion de l'authentification globale
- `src/api/auth.api.ts` - Appels API d'authentification
- `src/services/auth.service.ts` - Logique d'authentification

---

## 📊 Navigation

### Structure des navigateurs

```
MainNavigator
├── AuthNavigator (Si pas connecté)
│   ├── LoginScreen
│   └── ChangePasswordScreen (si MustChangePassword = true)
├── AdminNavigator (Si role = AdminRH)
│   ├── Dashboard Admin
│   ├── Employés (Stack)
│   │   ├── EmployeesScreen
│   │   └── EmployeeDetailScreen
│   ├── Services
│   └── Présences
└── EmployeeNavigator (Si role = Employe)
    ├── Dashboard Employé
    ├── Pointage (Check-in / Check-out)
    ├── Historique des Présences
    └── Changer le Mot de Passe
```

**Fichiers clés :**
- `src/navigation/MainNavigator.tsx` - Routeur principal
- `src/navigation/AdminNavigator.tsx` - Navigation Admin
- `src/navigation/EmployeeNavigator.tsx` - Navigation Employé

---

## 👤 Écrans Employé

### 1️⃣ Dashboard Employé (`DashboardEmployeeScreen.tsx`)
- 📧 Affiche l'email et le rôle de l'utilisateur
- 📈 Statistiques : nombre total de présences
- 📅 Dernière présence enregistrée
- 🔗 Liens rapides vers les autres sections

### 2️⃣ Pointage (`PointageScreen.tsx`)
- ✅ **Check-in** : Enregistrer l'arrivée
- ❌ **Check-out** : Enregistrer le départ
- 📍 Affiche l'état actuel (Check-in fait ✓, Check-out fait ✓, etc.)
- 🔄 Bouton Rafraîchir pour mettre à jour les données
- Utilise `createPresence()` et `checkOutPresence(id)` du backend

### 3️⃣ Historique des Présences (`PresenceHistoryScreen.tsx`)
- 📋 Liste déroulante de toutes les présences
- 🕐 Affiche Check-in et Check-out pour chaque jour
- 🟢 Badge "Complète" si check-out fait
- 🟠 Badge "En cours" si pas de check-out
- 🔄 Pull-to-refresh pour recharger

### 4️⃣ Changer le Mot de Passe (`ChangePasswordScreen.tsx`)
- 🔐 Formulaire de changement de mot de passe
- ✓ Validation : minimum 6 caractères
- ✓ Vérification que nouveau ≠ ancien
- ✓ Confirmation du mot de passe
- 👁️ Icônes pour afficher/masquer le mot de passe

---

## 👨‍💼 Écrans Admin

### 1️⃣ Dashboard Admin (`DashboardAdminScreen.tsx`)
- 📊 Vue d'ensemble de l'entreprise
- 👥 Nombre total d'employés
- 🏢 Nombre total de services
- 📍 Employés présents aujourd'hui
- 📍 Employés absents aujourd'hui

### 2️⃣ Employés (`EmployeesScreen.tsx`)
- 📋 Liste de tous les employés
- 🔍 Détails de chaque employé (nom, email, service, poste)
- ➕ Créer un nouvel employé
- ✏️ Modifier un employé
- 🗑️ Supprimer un employé
- 🔑 Réinitialiser le mot de passe (génère password temporaire)

### 3️⃣ Services (`ServicesScreen.tsx`)
- 📚 Liste des services
- ➕ Créer un service
- ✏️ Modifier un service
- 🗑️ Supprimer un service

### 4️⃣ Présences (`PresencesScreen.tsx`)
- 📊 Toutes les présences du système
- 🔎 Filtrer par employé, date, service
- 📊 Rapports sur les présences

---

## 🔌 API Backend

### Endpoints clés

#### 🔐 Authentification
```
POST   /auth/login                    - Connexion
POST   /auth/change-password          - Changer mot de passe
POST   /auth/admin/reset-password/:id - Admin réinitialise mot de passe
```

#### 👥 Employés
```
GET    /employees              - Tous les employés (Admin)
GET    /employees/:id          - Détail employé (Admin)
POST   /employees              - Créer employé (Admin)
PUT    /employees/:id          - Modifier employé (Admin)
DELETE /employees/:id          - Supprimer employé (Admin)
```

#### 🏢 Services
```
GET    /services               - Tous les services (Admin)
POST   /services               - Créer service (Admin)
PUT    /services/:id           - Modifier service (Admin)
DELETE /services/:id           - Supprimer service (Admin)
```

#### 📍 Présences
```
POST   /presences              - Check-in (Employé/Admin)
PUT    /presences/:id/checkout - Check-out (Employé/Admin)
GET    /presences              - Toutes les présences (Admin)
GET    /presences/today        - Présences du jour (Admin)
GET    /presences/me/today     - Ma présence du jour (Employé)
GET    /presences/me           - Mes présences (Employé)
DELETE /presences/:id          - Supprimer présence (Admin)
```

#### 📊 Admin Dashboard
```
GET    /admin/dashboard        - Statistiques du jour (Admin)
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
