# MBTI Test Web App

A production-ready MBTI personality testing web application built with **Nuxt 3**, **Bootstrap 5**, and **TailwindCSS**.

---

## Features

- **48-question MBTI assessment** across 4 personality dimensions (E/I, S/N, T/F, J/P)
- **Paginated test experience** with progress bar, autosave to localStorage
- **Detailed result pages** for all 16 MBTI types
- **Collapsible sections**: Detailed Analysis and Advice (dos/don'ts) are collapsed by default
- **Dark mode** with system preference detection
- **Share result** via Web Share API or clipboard copy
- **Rate limiting** on submit endpoint (10 req/min per IP)
- **Server-side input validation** with Zod
- **i18n-ready** (EN/VI locale files prepared)
- **Fully responsive** for desktop/tablet/mobile

---

## Tech Stack

| Layer    	| Technology                                  	|
|--------------|-------------------------------------------------|
| Framework	| Nuxt 3 (SSR)                                	|
| UI       	| Bootstrap 5 + TailwindCSS                   	|
| Icons    	| Google Material Icons                       	|
| State    	| Pinia                                       	|
| Validation   | Zod                                         	|
| Data Fetch   | `useFetch` / `$fetch` (Nuxt built-in)       	|
| Testing  	| Vitest                                      	|
| Server   	| Nitro (built into Nuxt 3)                   	|

---

## Project Structure
