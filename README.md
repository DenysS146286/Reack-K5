# Plany zajęć - SPA w React (część A)

## Uruchomienie

```
npm install
npm run server   # json-server na http://localhost:3001
npm run dev      # w drugim terminalu, aplikacja na http://localhost:5173
```

Konta testowe: `student / student` (użytkownik), `admin / admin` (administrator).

## Struktura

- `src/api` - wszystkie wywołania fetch (zajecia.js, terminy.js, auth.js, wiadomosci.js)
- `src/context` - AuthContext (zalogowany użytkownik)
- `src/components` - NavBar, ProtectedRoute, katalog kart (TerminyForm, TerminyList, TerminyItem, Stats), ZajeciaFields, ZajeciaModal
- `src/pages` - podstrony

## Mapowanie wymagań części A

- 4.1 Role: gość (Home/About/Contact/Zajęcia), użytkownik (Dashboard), admin (Panel admina - CRUD)
- 4.2 Strony: `/`, `/about`, `/contact`, `/zajecia`, `/zajecia/:id`, `/login`, `/dashboard`, `/admin`, `*` (404)
- 4.3 Routing: NavLink, ProtectedRoute (Navigate do /login), wyszukiwarka w `?q=`, trasa `/zajecia/:id`
- 4.4 Katalog kart: Dashboard - osobiste terminy użytkownika (kolokwia, egzaminy, projekty), egzamin wyróżniony, rozwijanie, dodawanie z walidacją, wykonane/niewykonane, usuwanie, filtry + statystyki

Dane: `zajecia` (plan, edytuje tylko admin), `terminy` (każdy użytkownik widzi tylko swoje, pole `userId`).
- 4.5 CRUD: Panel admina - tabela, jeden modal (create/edit/delete), GET/POST/PUT/DELETE, odświeżenie po operacji
