# Job Portal Ready - Spring Boot

## Run
- Java 17+
- Maven

Build and run:
```
mvn clean package
mvn spring-boot:run
```

H2 console: http://localhost:8080/h2-console (JDBC URL: jdbc:h2:mem:jobdb, user: sa, no password)

## Pre-created users (via CommandLineRunner)
- admin: admin@portal.com / admin123 (ROLE_ADMIN)
- employer: employer@portal.com / employer123 (ROLE_EMPLOYER)
- employee: employee@portal.com / employee123 (ROLE_USER)

Use HTTP Basic Auth for protected endpoints (username = email, password).

## Endpoints and Postman bodies

### Register
POST /api/auth/register
Body (JSON)
{
  "name":"Alice",
  "email":"alice@x.com",
  "password":"pass123",
  "role":"ROLE_USER"
}

### Login
POST /api/auth/login
Body (JSON)
{
  "email":"admin@portal.com",
  "password":"admin123"
}

### Create Job (requires auth - employer or admin)
POST /api/jobs
Auth: Basic Auth (employer@portal.com / employer123)
Body:
{
  "title":"Java Dev",
  "description":"Spring Boot dev",
  "location":"Bangalore",
  "skills":"Java,Spring",
  "salary":30000,
  "employerId":2
}

### Get all jobs
GET /api/jobs

### Update job
PUT /api/jobs/{id}
Auth: Basic Auth
Body: same as create

### Delete job
DELETE /api/jobs/{id}
Auth: Basic Auth

### Admin - get users
GET /api/admin/users
Auth: Basic Auth (admin@portal.com / admin123)
