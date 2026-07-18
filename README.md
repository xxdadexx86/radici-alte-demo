# Radici Alte — Demo e-commerce

Concept completo di un e-commerce dedicato alle eccellenze gastronomiche dell'Alto Piemonte. Include storytelling, catalogo filtrabile, carrello persistente, soglia per la spedizione gratuita, checkout responsive e pagamento simulato.

La demo comprende inoltre pagine dedicate a storia, produttori, spedizioni, FAQ e contatti, più un marketplace per rivenditori con candidatura e simulatore delle commissioni sul venduto.

Concept ideato da **Davide Loddi e Luigi Laterza**. Le immagini in `assets/products` sono mockup originali generati per questa demo. Il pacchetto ZIP completo resta disponibile localmente, ma non viene pubblicato perché supera il limite di 25 MiB per singolo asset di Cloudflare Workers.

## Demo locale

Il sito è statico e non richiede build. Aprire `index.html` nel browser oppure avviare un server locale:

```bash
python -m http.server 8080
```

## Pubblicazione su Cloudflare Pages

1. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Selezionare questo repository GitHub.
3. Framework preset: **None**.
4. Build command: lasciare vuoto.
5. Build output directory: `/`.
6. Salvare e avviare il deploy.

> Il checkout è dimostrativo: non raccoglie né trasmette dati e non effettua pagamenti reali. Prima del lancio commerciale andranno integrati backend, CMS/catalogo, Stripe/PayPal, gestione fiscale, privacy/cookie policy e condizioni di vendita.
