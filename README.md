# Actividad2 - Registro con React + Bootstrap

Esta actividad implementa una mini web con rutas y dos formularios de registro:

- Register 1: formulario controlado con React (`useState`) + validaciones manuales.
- Register 2: formulario con React Hook Form + validaciones declarativas.

## Tecnologias

- React 18
- TypeScript
- React Router DOM
- React Hook Form
- Bootstrap 5
- react-scripts (Create React App)

## Estructura principal

- `src/App.tsx`: rutas y menu de navegacion.
- `src/Home.tsx`: pagina Home con texto de prueba.
- `src/About.tsx`: pagina About Us con texto de prueba.
- `src/RegisterForm.tsx`: Register 1 (validacion manual + envio API fake).
- `src/RegisterFormHook.tsx`: Register 2 (React Hook Form + envio API fake).
- `src/index.tsx`: punto de entrada.

## Requisitos de la actividad cubiertos

1. Formulario de registro con estos campos:
   - Nom, Cognoms, Email, Telefon
   - Data Naixement (DD/MM/YYYY)
   - Contrasenya (minimo 12 caracteres, numeros y especiales)
   - Verificacion de contrasenya
   - Adreca, Provincia, Poblacio (select), Codi Postal validado por provincia
   - Mensaje de confirmacion tras registro correcto

2. Envio a API fake:
   - Se envia mediante `fetch` a `https://jsonplaceholder.typicode.com/posts`

3. Segunda version con React Hook Form y Bootstrap:
   - Implementada en `src/RegisterFormHook.tsx`

4. Web con 4 paginas/rutas:
   - `/` -> Home
   - `/about` -> About Us
   - `/register1` -> formulario version 1
   - `/register2` -> formulario version 2

## Como ejecutar en desarrollo

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en local:

```bash
npm start
```

3. Abrir en navegador:

- http://localhost:3000

## Despliegue (build de produccion)

1. Generar build:

```bash
npm run build
```

2. Servir build de forma local (preview de despliegue):

```bash
npx serve -s build -l 4173
```

3. Abrir:

- http://localhost:4173

