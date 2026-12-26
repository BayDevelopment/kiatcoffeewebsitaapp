<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Primary SEO --}}
    <title>Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon</title>
    <meta name="description"
        content="Kiat Coffee adalah tempat nongkrong santai di Kota Cilegon untuk menikmati kopi, bersantai, dan menghabiskan waktu bersama teman dengan suasana nyaman.">
    <meta name="keywords"
        content="Kiat Coffee, Kiat Coffee Cilegon, Cafe Cilegon, Coffee Shop Cilegon, Tempat Nongkrong Cilegon, Kedai Kopi Cilegon, Cafe Hits Cilegon, Tempat Ngopi Cilegon, Kopi Cilegon">
    <meta name="author" content="Bayu Albar Ladici">
    <meta name="robots" content="index, follow">
    <meta name="googlebot" content="index, follow">
    <meta name="language" content="Indonesian">
    <meta name="geo.region" content="ID-BT">
    <meta name="geo.placename" content="Cilegon, Banten">

    {{-- Canonical URL --}}
    <link rel="canonical" href="{{ url('/') }}">

    {{-- Favicon / Website Icon --}}
    <link rel="icon" type="image/png" href="/contoh.png">
    <link rel="apple-touch-icon" href="/contoh.png">

    {{-- Open Graph / Facebook --}}
    <meta property="og:type" content="website">
    <meta property="og:locale" content="id_ID">
    <meta property="og:site_name" content="Kiat Coffee">
    <meta property="og:title" content="Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon">
    <meta property="og:description"
        content="Temukan pengalaman nongkrong dan menikmati kopi di Kiat Coffee, tempat bersantai dengan suasana nyaman di Kota Cilegon.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:image" content="{{ url('/contoh.png') }}">
    <meta property="og:image:alt" content="Kiat Coffee - Coffee Shop di Kota Cilegon">

    {{-- Twitter Card --}}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon">
    <meta name="twitter:description" content="Kiat Coffee, tempat nongkrong santai dan menikmati kopi di Kota Cilegon.">
    <meta name="twitter:image" content="{{ url('/contoh.png') }}">

    {{-- Theme Color --}}
    <meta name="theme-color" content="#ffffff">

    {{-- Structured Data: Local Business --}}
    <script type="application/ld+json">
        {
            "@@context": "https://schema.org",
            "@@type": "CafeOrCoffeeShop",
            "name": "Kiat Coffee",
            "description": "Kiat Coffee merupakan tempat nongkrong santai untuk menikmati kopi dan menghabiskan waktu bersama teman di Kota Cilegon, Banten.",
            "url": "{{ url('/') }}",
            "image": "{{ url('/contoh.png') }}",
            "address": {
                "@@type": "PostalAddress",
                "addressLocality": "Cilegon",
                "addressRegion": "Banten",
                "addressCountry": "ID"
            }
        }
    </script>

    {{-- Inline script to detect system dark mode preference --}}
    <script>
        (function() {
            const appearance = '{{ $appearance ?? 'system' }}';

            if (appearance === 'system') {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                if (prefersDark) {
                    document.documentElement.classList.add('dark');
                }
            }
        })();
    </script>

    {{-- Inline style --}}
    <style>
        html {
            background-color: oklch(1 0 0);
        }

        html.dark {
            background-color: oklch(0.145 0 0);
        }
    </style>

    @fonts

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])

    <x-inertia::head />
</head>

<body class="font-sans antialiased">
    <x-inertia::app />
</body>

</html>
