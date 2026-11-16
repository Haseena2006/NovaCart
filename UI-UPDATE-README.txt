NOVACART — PROFESSIONAL UI UPDATE
=================================

This package contains the updated NovaCart project source.

WHAT WAS UPDATED
----------------
1. Reworked the storefront homepage into an editorial, premium-style layout.
2. Added responsive category tiles, product sections, hero campaign area and promotional section.
3. Added the missing src/components/ProductImage.css file. ProductImage.jsx imported this file, but it was absent from the uploaded project. That missing stylesheet can prevent Vite from compiling the frontend.
4. Improved ProductImage.jsx:
   - Normalizes local /public/images and /images paths.
   - Uses the database imageUrl first.
   - Falls back to a matching local product image if the database image cannot load.
   - Supports product name/keyword and inline style props used by existing pages.
5. Updated global styles for the new visual direction and responsive layouts.
6. Refined the navbar announcement copy.

IMAGE ASSETS
------------
Existing images in frontend/public/images are retained.
Use paths such as:
  /images/prod-phone.jpg
  /images/hero-editorial.jpg
Do not include "public" in a browser URL.

HOW TO RUN ON WINDOWS
---------------------
1. Extract this project folder.
2. Copy your existing .env file from your previous NovaCart project into the extracted NovaCart root.
   The .env file is intentionally NOT included in this package for credential safety.
3. Open a terminal in NovaCart/frontend.
4. Run:
     npm install
     npm run dev
5. Open the URL printed by Vite (normally http://localhost:5173).
6. Start the Spring Boot backend separately from NovaCart/backend when your system has enough available memory:
     mvn spring-boot:run

IMPORTANT
---------
- This update preserves the existing backend, API calls, authentication contexts, database schema and seeded product data.
- Product and category content continues to come from the backend APIs; the homepage does not replace database products with hardcoded demo products.
- A full Vite build could not be completed in this Linux verification environment because the uploaded node_modules contains the Windows Rollup native binary, not the Linux binary. Updated JSX and CSS syntax were checked successfully, and all relative frontend imports resolve.
- After extracting on your Windows machine, run npm run build and share any terminal error if one appears.
