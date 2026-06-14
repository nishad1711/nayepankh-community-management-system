# NayePankh — Frontend

A React + Vite frontend for the NayePankh Community Management System,
talking to the Spring Boot API at `http://localhost:8080/api/v1`.

## Run it

```bash
cd nayepankh-frontend
npm install
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:5173`).

## How sign-in works

Your `SecurityConfig` requires HTTP Basic auth on every request
(`anyRequest().authenticated()`). The login page asks for a username and
password, sends them as a `Basic` auth header against
`GET /beneficiaries/all` to confirm they're valid, and — if accepted —
stores them in `localStorage` so every later request (via the shared
`src/api/axios.js` instance) is authenticated automatically.

To sign in, use a row that exists in your `users` table (the `role` column
becomes the Spring Security role). If the table is empty, insert one, e.g.:

```sql
INSERT INTO users (username, password, role)
VALUES ('admin', '<bcrypt-hash>', 'ADMIN');
```

The password must be a BCrypt hash, since `SecurityConfig` registers a
`BCryptPasswordEncoder`. You can generate one quickly with:

```bash
python3 - <<'PY'
import bcrypt
print(bcrypt.hashpw(b"yourpassword", bcrypt.gensalt()).decode())
PY
```

## Important: enable CORS on the backend

Right now `SecurityConfig` doesn't configure CORS, so the browser will block
requests from `http://localhost:5173` to `http://localhost:8080`. Add a CORS
configuration, e.g.:

```java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(request -> {
                var config = new org.springframework.web.cors.CorsConfiguration();
                config.setAllowedOrigins(java.util.List.of("http://localhost:5173"));
                config.setAllowedMethods(java.util.List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
                config.setAllowedHeaders(java.util.List.of("*"));
                return config;
            }))
            .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults());

    return http.build();
}
```

## Enum values to double-check

Two pages use `<select>` dropdowns for enum fields whose definitions weren't
included in the upload. Update these lists to match your enums exactly
(values are case-sensitive):

- `src/pages/Beneficiaries.jsx` → `NEED_TYPES` (matches `NeedType`)
- `src/pages/Drives.jsx` → `CATEGORIES` (matches `DriveCategory`)

## Project structure

```
src/
  api/axios.js          # axios instance + Basic-auth header injection
  context/AuthContext.jsx
  components/
    Sidebar.jsx, Layout.jsx, Modal.jsx, Icons.jsx
  pages/
    Login.jsx, Dashboard.jsx, Beneficiaries.jsx,
    Volunteers.jsx, Drives.jsx, Distributions.jsx, Reports.jsx
```

## Pages

- **Dashboard** — cards built from `GET /reports/summary`.
- **Beneficiaries** — list, add, edit, delete (`/beneficiaries/*`).
- **Volunteers** — list, add, edit, delete (`/volunteers/*`).
- **Drives** — list, add, edit, delete (`/drives/*`).
- **Distributions** — list, log new, delete (`/distributions/*`). Creating
  one requires at least one beneficiary and one drive to exist, since the
  backend's create endpoint takes `beneficiaryId` and `driveId` as query
  parameters.
- **Reports** — full breakdown of `GET /reports/summary`.

## A note on `application.properties`

The database credentials in the properties file you shared are plaintext.
Consider moving the password to an environment variable
(`spring.datasource.password=${DB_PASSWORD}`) and keeping
`application.properties` out of version control if this repo is ever
pushed somewhere shared.
