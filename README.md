# Trabajo: CRUD de Usuarios (Backend)

Este proyecto consiste en una **API Backend modular y moderna** desarrollada para la gestión de usuarios.

---

## Tecnologías y Librerías Utilizadas

Para mantener el proyecto liviano, enfocado en la lógica del negocio y alineado con los requerimientos iniciales, se seleccionaron las siguientes tecnologías:

*   **Node.js**: Entorno de ejecución para JavaScript en el servidor (configurado de forma moderna con soporte nativo para **ECMAScript Modules** `import`/`export`).
*   **Express**: Framework para la gestión del servidor HTTP, enrutamiento y manejo de peticiones/respuestas.
*   **Nodemon**: Utilizada para el reinicio automático del servidor ante cualquier cambio en el código.

> **no se utilizó ningún ORM (como Prisma) ni base de datos externa**. Toda la persistencia y manipulación de datos se realiza **completamente en memoria** utilizando arrays y métodos nativos de JavaScript

---

## 📂 Arquitectura del Proyecto

El código está organizado bajo una estructura **modular por dominio** y subdividido en **capas de responsabilidad** (Patrón MSC / Repository):

*   **Rutas (`routes.js`)**: Centraliza y distribuye los endpoints de la aplicación.
*   **Controllers**: Reciben las peticiones HTTP, validan superficialmente los datos de entrada y envían las respuestas con sus respectivos estados HTTP (`200`, `201`, `400`, `404`).
*   **Services**: Cerebro del módulo. Aquí se procesan las reglas del negocio, el control de registros duplicados y la gestión de errores lógicos.
*   **Repositories**: Capa encargada del acceso exclusivo a los datos (en este caso, la administración del array en memoria).

---

## 🚀 Instrucciones para la Corrección

Para ejecutar y poder corregir el trabajo localmente en su entorno de evaluación, por favor siga estos pasos:

1. **Instalar Dependencias:**
   Abra la terminal en la raíz del proyecto y ejecute:
   ```bash
   npm install
   ```

2. **Iniciar el Servidor en Modo Desarrollo:**
   Para activar el servidor junto con **Nodemon**, ejecute el script configurado:
   ```bash
   npm run dev
   ```
   El servidor se levantará exitosamente en el puerto fijo: `http://localhost:3000`.
