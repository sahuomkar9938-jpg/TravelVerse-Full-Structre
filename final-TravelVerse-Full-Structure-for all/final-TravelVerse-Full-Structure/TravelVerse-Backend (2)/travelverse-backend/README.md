# TravelVerse Backend

Spring Boot REST API for the TravelVerse travel booking platform.

## Stack

- **Java 17** + **Spring Boot 3.2**
- **Spring Security** + **JWT** (stateless auth)
- **Spring Data JPA** + **H2** (dev) / **MySQL** (production)
- **Lombok** for boilerplate reduction

## Quick Start (H2 in-memory — no setup needed)

```bash
cd travelverse-backend
./mvnw spring-boot:run
```

Server starts on **http://localhost:8080**

> H2 Console: http://localhost:8080/h2-console  
> JDBC URL: `jdbc:h2:mem:travelversedb`  User: `sa`  Password: *(empty)*

---

## Production (MySQL)

1. Create database:
   ```sql
   CREATE DATABASE travelversedb CHARACTER SET utf8mb4;
   ```

2. Update `src/main/resources/application-mysql.properties` with your credentials.

3. Run with MySQL profile:
   ```bash
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=mysql
   ```

---

## Default Credentials (seeded on first run)

| Role  | Email                     | Password  |
|-------|---------------------------|-----------|
| Admin | admin@travelverse.com     | admin123  |
| User  | user@travelverse.com      | user123   |

---

## API Reference

### Auth — `/api/auth`

| Method | Path              | Auth | Description     |
|--------|-------------------|------|-----------------|
| POST   | `/auth/register`  | No   | Register user   |
| POST   | `/auth/login`     | No   | Login → JWT     |

**Register body:**
```json
{ "fullName": "John Doe", "email": "john@example.com", "password": "secret123" }
```

**Login body / response:**
```json
// Request
{ "email": "user@travelverse.com", "password": "user123" }

// Response
{
  "success": true,
  "data": {
    "token": "eyJ...",
    "userId": 2,
    "fullName": "Demo User",
    "email": "user@travelverse.com",
    "role": "USER"
  }
}
```

All protected endpoints need:
```
Authorization: Bearer <token>
```

---

### Hotels — `/api/hotels`

| Method | Path               | Auth  | Description        |
|--------|--------------------|-------|--------------------|
| GET    | `/hotels`          | No    | List all hotels    |
| GET    | `/hotels/{id}`     | No    | Hotel by ID        |
| GET    | `/hotels/featured` | No    | Featured hotels    |
| GET    | `/hotels/city/{c}` | No    | Hotels by city     |
| POST   | `/hotels`          | Admin | Create hotel       |
| PUT    | `/hotels/{id}`     | Admin | Update hotel       |
| DELETE | `/hotels/{id}`     | Admin | Delete hotel       |

---

### Flights — `/api/flights`

| Method | Path                        | Auth  | Description           |
|--------|-----------------------------|-------|-----------------------|
| GET    | `/flights`                  | No    | List all flights      |
| GET    | `/flights/{id}`             | No    | Flight by ID          |
| GET    | `/flights/featured`         | No    | Featured flights      |
| GET    | `/flights/search?from=&to=` | No    | Search by route       |
| POST   | `/flights`                  | Admin | Create flight         |
| PUT    | `/flights/{id}`             | Admin | Update flight         |
| DELETE | `/flights/{id}`             | Admin | Delete flight         |

---

### Packages — `/api/packages`

| Method | Path                        | Auth  | Description        |
|--------|-----------------------------|-------|--------------------|
| GET    | `/packages`                 | No    | List all packages  |
| GET    | `/packages/{id}`            | No    | Package by ID      |
| GET    | `/packages/featured`        | No    | Featured packages  |
| GET    | `/packages/category/{cat}`  | No    | By category        |
| POST   | `/packages`                 | Admin | Create package     |
| PUT    | `/packages/{id}`            | Admin | Update package     |
| DELETE | `/packages/{id}`            | Admin | Delete package     |

---

### Destinations — `/api/destinations`

| Method | Path                     | Auth  | Description          |
|--------|--------------------------|-------|----------------------|
| GET    | `/destinations`          | No    | List all             |
| GET    | `/destinations/{id}`     | No    | By ID                |
| GET    | `/destinations/featured` | No    | Featured             |
| POST   | `/destinations`          | Admin | Create               |
| PUT    | `/destinations/{id}`     | Admin | Update               |
| DELETE | `/destinations/{id}`     | Admin | Delete               |

---

### Bookings — `/api/bookings`

| Method | Path                       | Auth  | Description              |
|--------|----------------------------|-------|--------------------------|
| POST   | `/bookings`                | User  | Create booking           |
| GET    | `/bookings`                | User  | My bookings              |
| GET    | `/bookings/{id}`           | User  | Single booking           |
| PATCH  | `/bookings/{id}/cancel`    | User  | Cancel booking           |
| GET    | `/bookings/admin/all`      | Admin | All bookings             |
| PUT    | `/bookings/admin/{id}`     | Admin | Update booking           |
| DELETE | `/bookings/admin/{id}`     | Admin | Delete booking           |

**Create booking body:**
```json
{
  "bookingType": "Hotel",
  "hotelId": 1,
  "bookingTitle": "The Oberoi Udaivilas",
  "destination": "Udaipur",
  "travelDate": "2026-08-15",
  "travelers": 2,
  "amount": 24999,
  "taxes": 2999,
  "convenienceFee": 249,
  "paymentMethod": "upi",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210"
}
```

---

### Users — `/api/users`

| Method | Path              | Auth  | Description          |
|--------|-------------------|-------|----------------------|
| GET    | `/users/me`       | User  | My profile           |
| PUT    | `/users/me`       | User  | Update profile       |
| PUT    | `/users/me/password` | User | Change password   |
| GET    | `/users`          | Admin | All users            |
| DELETE | `/users/{id}`     | Admin | Delete user          |

---

## Connecting the Frontend

The frontend's `axiosConfig.js` already points to `http://localhost:8080`. After login, store the JWT:

```js
// On login success
localStorage.setItem("travelverseToken", response.data.token);
```

The axios interceptor in the frontend automatically attaches it to all requests.

---

## Project Structure

```
src/main/java/com/travelverse/
├── TravelVerseApplication.java
├── config/
│   ├── SecurityConfig.java
│   ├── GlobalExceptionHandler.java
│   └── DataSeeder.java
├── controller/
│   ├── AuthController.java
│   ├── HotelController.java
│   ├── FlightController.java
│   ├── PackageController.java
│   ├── DestinationController.java
│   ├── BookingController.java
│   └── UserController.java
├── dto/
│   ├── ApiResponse.java
│   ├── AuthResponse.java
│   ├── LoginRequest.java
│   ├── RegisterRequest.java
│   └── BookingRequest.java
├── entity/
│   ├── User.java
│   ├── Hotel.java
│   ├── Flight.java
│   ├── TravelPackage.java
│   ├── Destination.java
│   └── Booking.java
├── repository/
│   ├── UserRepository.java
│   ├── HotelRepository.java
│   ├── FlightRepository.java
│   ├── TravelPackageRepository.java
│   ├── DestinationRepository.java
│   └── BookingRepository.java
├── security/
│   ├── JwtUtils.java
│   ├── JwtAuthFilter.java
│   ├── UserDetailsImpl.java
│   └── UserDetailsServiceImpl.java
└── service/
    ├── AuthService.java
    └── BookingService.java
```
