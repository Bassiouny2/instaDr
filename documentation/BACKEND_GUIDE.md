# InstaDr - Backend Integration Guide

## Overview
This frontend is built with **HTML5, Bootstrap 5, and Vanilla JS**. It is designed to be integrated into a **Laravel** application, specifically compatible with the **Vuexy** dashboard template structure.

## Integration Steps

### 1. Folder Structure
Move the frontend assets to your Laravel `public` directory:
- `assets/css` -> `public/assets/css`
- `assets/js` -> `public/assets/js`
- `assets/img` -> `public/assets/img`
- `vendor` -> `public/vendor`

### 2. Blade Layouts
Create a master layout file (e.g., `layouts/app.blade.php`) that includes the core CSS and JS files.

**Head Section:**
```html
<link id="bootstrap-css" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('assets/css/style.css') }}">
```

**Scripts Section:**
```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.0/vanilla-tilt.min.js"></script>
<script src="{{ asset('assets/js/main.js') }}"></script>
```

### 3. Localization (RTL Support)
The frontend uses a dynamic JS toggle for RTL. In Laravel, you should handle this via the session or user preference.

**Blade Implementation:**
```html
<html lang="{{ app()->getLocale() }}" dir="{{ app()->getLocale() == 'ar' ? 'rtl' : 'ltr' }}">
```

**CSS Loading:**
If `dir="rtl"`, load Bootstrap RTL:
```html
@if(app()->getLocale() == 'ar')
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css">
@else
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
@endif
```

### 4. Data Integration
The frontend currently uses `mockData.js` to simulate database calls. You should replace these with API calls to your Laravel backend.

**Example API Endpoint:**
`GET /api/pharmacies`

**JSON Response Format:**
```json
[
    {
        "id": 1,
        "name": "English Name",
        "nameAr": "Arabic Name",
        "city": "City",
        "rating": 4.5,
        "image": "url/to/image.jpg"
    }
]
```

### 5. Vuexy Compatibility
- This theme uses **Bootstrap 5**, which is compatible with Vuexy.
- The "Glassmorphism" effects are contained in `style.css` under `.glass-card`. You can apply this class to Vuexy cards to match the theme.
- Avoid conflicts by ensuring your Vuexy build does not overwrite the custom `style.css` variables.

## Key Classes
- `.glass-card`: Applies the blur and border effect.
- `.btn-primary-glass`: The main call-to-action button style.
- `.animate-float`: Adds the vertical floating animation.

### 6. Dynamic Content Management
To allow the admin to manage the logo and footer via the dashboard:

1.  **Settings Table**: Create a `settings` table in your database with `key` and `value` columns.
    - Keys: `site_logo`, `footer_description_en`, `footer_description_ar`, `social_facebook`, etc.
2.  **Global Provider**: Use a Laravel View Composer or Service Provider to share these settings with all views.
    ```php
    // AppServiceProvider.php
    View::share('settings', Setting::pluck('value', 'key')->all());
    ```
3.  **Blade Implementation**:
    ```html
    <!-- Logo -->
    <img src="{{ $settings['site_logo'] ?? 'default-logo.png' }}" alt="Logo">
    
    <!-- Footer Text -->
    <p>
        <span class="lang-en">{{ $settings['footer_description_en'] }}</span>
        <span class="lang-ar d-none">{{ $settings['footer_description_ar'] }}</span>
    </p>
    ```

## Contact
For any frontend issues, please refer to the `assets/css/style.css` file for variable definitions.
