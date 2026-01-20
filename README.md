# 📚 Sistema de Gestión de Biblioteca - SPA

Aplicación de página única (SPA) para la gestión de reservas de libros en una biblioteca pública.

## 👨‍💻 Datos del Desarrollador

- **Nombre:** [Daniela García]
- **Clan:** [Hamilton]
- **Correo:** [danigq000@gmail.com]

## 🚀 Instrucciones de Ejecución

### Requisitos Previos

- Node.js instalado (v14 o superior)
- npm (viene con Node.js)

### Instalación

1. Clonar el repositorio:
```bash
git clone [URL_DEL_REPOSITORIO]
cd biblioteca-spa
Instalar json-server globalmente:

bash
npm install -g json-server
Iniciar el servidor backend (json-server):

bash
json-server --watch db.json --port 3000
Abrir el archivo index.html con Live Server (extensión de VS Code) o cualquier servidor local.

Importante: No abrir directamente el archivo HTML en el navegador debido a las restricciones CORS de los módulos ES6.

🎯 Funcionalidades
Sistema de Autenticación
Registro de usuarios con roles (Bibliotecario/Visitante)

Inicio de sesión con validación

Persistencia de sesión con localStorage

Protección de rutas según rol y autenticación

Para Visitantes
✅ Consultar catálogo de libros

✅ Verificar disponibilidad

✅ Reservar libros disponibles

✅ Ver sus propias reservas

✅ Cancelar reservas

Para Bibliotecarios
✅ CRUD completo de libros (Crear, Editar, Eliminar)

✅ Ver todas las reservas del sistema

✅ Gestionar disponibilidad de libros

📂 Estructura del Proyecto
text
biblioteca-spa/
├── index.html                  # Punto de entrada
├── styles.css                  # Estilos globales
├── db.json                     # Base de datos JSON
└── src/
    ├── app.js                  # Inicializador principal
    ├── components/             # Componentes reutilizables
    │   ├── Navbar.js
    │   ├── Footer.js
    │   ├── BookCard.js
    │   └── Modal.js
    ├── views/                  # Vistas/Páginas
    │   ├── login.js
    │   ├── register.js
    │   ├── dashboard.js
    │   ├── createBook.js
    │   ├── editBook.js
    │   ├── reservations.js
    │   └── notFound.js
    ├── router/                 # Sistema de enrutamiento
    │   └── router.js
    ├── state/                  # Gestión de estado
    │   └── store.js
    └── services/               # Servicios API
        ├── authService.js
        └── apiService.js
🔄 Flujo de la Aplicación
Carga Inicial:

Se carga index.html

Se ejecuta app.js (módulo ES6)

Se inicializa el Store (recupera sesión de localStorage)

Se monta el Navbar y Footer

Se inicia el Router

Autenticación:

Usuario entra a /login o /register

Al autenticarse, se guarda en localStorage y Store

Se redirige a /dashboard

Navbar se actualiza con info del usuario

Navegación:

Router escucha cambios en el hash (#/ruta)

Guardian valida permisos antes de renderizar

Si no tiene permisos → /not-found

Si tiene permisos → renderiza vista correspondiente

Operaciones CRUD:

Todas las vistas usan apiService.js

Peticiones HTTP a json-server (puerto 3000)

Respuestas sincronizan con el Store

UI se actualiza reactivamente

🔐 Usuarios de Prueba
Bibliotecario
Email: admin@biblioteca.com

Password: admin123

Visitante
Email: visitante@ejemplo.com

Password: visitante123

🛣️ Rutas Disponibles
/ o /login - Inicio de sesión

/register - Registro de usuarios

/dashboard - Dashboard principal (protegida)

/dashboard/books/create - Crear libro (solo bibliotecarios)

/dashboard/books/edit?id=X - Editar libro (solo bibliotecarios)

/dashboard/reservations - Ver reservas (protegida)

/not-found - Página de acceso denegado

🎨 Tecnologías Utilizadas
Frontend: HTML5, CSS3, JavaScript ES6+ (Vanilla)

Backend Mock: json-server

Estilos: Bootstrap 5 + CSS personalizado

Iconos: Bootstrap Icons

Arquitectura: SPA con módulos ES6

📦 Endpoints API (json-server)
GET /users - Listar usuarios

POST /users - Crear usuario

GET /books - Listar libros

GET /books/:id - Obtener libro

POST /books - Crear libro

PUT /books/:id - Actualizar libro

DELETE /books/:id - Eliminar libro

GET /reservations - Listar reservas

POST /reservations - Crear reserva

DELETE /reservations/:id - Eliminar reserva

✨ Características Técnicas
✅ SPA 100% funcional sin frameworks

✅ Modularización con ES6 Modules

✅ Router con guardián de rutas

✅ Store centralizado para estado global

✅ Persistencia con localStorage

✅ Diseño responsive con Bootstrap

✅ Animaciones y transiciones suaves

✅ Componentes reutilizables

✅ Separación de responsabilidades

✅ Código limpio y bien documentado


## 📮 **postman_collection.json**

```json
{
  "info": {
    "name": "Biblioteca SPA API",
    "description": "Colección de pruebas para el backend de Biblioteca Virtual",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Users",
      "item": [
        {
          "name": "Get All Users",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/users",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["users"]
            }
          }
        },
        {
          "name": "Get User by Email",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/users?email=admin@biblioteca.com",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["users"],
              "query": [
                {
                  "key": "email",
                  "value": "admin@biblioteca.com"
                }
              ]
            }
          }
        },
        {
          "name": "Login (Get User by Email and Password)",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/users?email=admin@biblioteca.com&password=admin123",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["users"],
              "query": [
                {
                  "key": "email",
                  "value": "admin@biblioteca.com"
                },
                {
                  "key": "password",
                  "value": "admin123"
                }
              ]
            }
          }
        },
        {
          "name": "Create User",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Nuevo Usuario\",\n  \"email\": \"nuevo@ejemplo.com\",\n  \"password\": \"password123\",\n  \"role\": \"visitante\"\n}"
            },
            "url": {
              "raw": "http://localhost:3000/users",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["users"]
            }
          }
        }
      ]
    },
    {
      "name": "Books",
      "item": [
        {
          "name": "Get All Books",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/books",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books"]
            }
          }
        },
        {
          "name": "Get Book by ID",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/books/1",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books", "1"]
            }
          }
        },
        {
          "name": "Get Available Books",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/books?available=true",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books"],
              "query": [
                {
                  "key": "available",
                  "value": "true"
                }
              ]
            }
          }
        },
        {
          "name": "Create Book",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"Nuevo Libro\",\n  \"author\": \"Autor Ejemplo\",\n  \"isbn\": \"978-1234567890\",\n  \"category\": \"Ficción\",\n  \"available\": true,\n  \"stock\": 5,\n  \"description\": \"Descripción del nuevo libro\",\n  \"image\": \"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400\"\n}"
            },
            "url": {
              "raw": "http://localhost:3000/books",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books"]
            }
          }
        },
        {
          "name": "Update Book",
          "request": {
            "method": "PUT",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"Libro Actualizado\",\n  \"author\": \"Autor Actualizado\",\n  \"isbn\": \"978-1234567890\",\n  \"category\": \"Ficción\",\n  \"available\": true,\n  \"stock\": 3,\n  \"description\": \"Descripción actualizada\",\n  \"image\": \"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400\"\n}"
            },
            "url": {
              "raw": "http://localhost:3000/books/1",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books", "1"]
            }
          }
        },
        {
          "name": "Delete Book",
          "request": {
            "method": "DELETE",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/books/1",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["books", "1"]
            }
          }
        }
      ]
    },
    {
      "name": "Reservations",
      "item": [
        {
          "name": "Get All Reservations",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/reservations",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["reservations"]
            }
          }
        },
        {
          "name": "Get Reservations by User",
          "request": {
            "method": "GET",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/reservations?userId=2",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["reservations"],
              "query": [
                {
                  "key": "userId",
                  "value": "2"
                }
              ]
            }
          }
        },
        {
          "name": "Create Reservation",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"bookId\": 1,\n  \"userId\": 2,\n  \"userName\": \"Usuario Visitante\",\n  \"bookTitle\": \"Cien años de soledad\",\n  \"date\": \"2026-01-20\",\n  \"status\": \"activa\"\n}"
            },
            "url": {
              "raw": "http://localhost:3000/reservations",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["reservations"]
            }
          }
        },
        {
          "name": "Delete Reservation",
          "request": {
            "method": "DELETE",
            "header": [],
            "url": {
              "raw": "http://localhost:3000/reservations/1",
              "protocol": "http",
              "host": ["localhost"],
              "port": "3000",
              "path": ["reservations", "1"]
            }
          }
        }
      ]
    }
  ]
}


🎯 Pasos para ejecutar el proyecto
Crea una carpeta llamada biblioteca-spa

Copia todos los archivos en la estructura indicada

Ejecuta en terminal:

bash
npm install -g json-server
json-server --watch db.json --port 3000
Abre index.html con Live Server de VS Code

Inicia sesión con las credenciales de prueba

​
