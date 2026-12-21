# Tenute Lu Spada — sito 3D (proposta in locale)

Stato: **sito completo e funzionante in locale**. Non è pubblicato online (né GitHub né Vercel), come richiesto.

## Come vederlo
Apri PowerShell e incolla:

```powershell
cd "C:\Users\aperr\claude lu spada"; & "C:\Users\aperr\tools\node-v26.15.0-win-x64\node.exe" node_modules/next/dist/bin/next start -p 3000
```

Poi apri http://localhost:3000 nel browser. (Se hai modificato il codice, prima esegui `next build` allo stesso modo, sostituendo `start -p 3000` con `build`.)

## Cosa contiene
- **Apertura 3D**: la tenuta al tramonto (lago del Cillarese con uccelli in volo, filari ad alberello e a spalliera, masseria del '500 con terrazza, via Appia con i pini, mare). Scorrendo la pagina la camera attraversa 6 capitoli; all'ultimo compaiono 5 punti cliccabili con le schede dei luoghi. Si muove leggermente con il mouse.
- **Storia e filosofia**, **persone** (Dipietrangelo, Pizzolante Leuzzi, Demilito, Brandi).
- **Territorio**, **Vigneti** (15 ettari, 6 varietà).
- **Vini**: le 9 etichette in 3 linee; bottiglia 3D ruotabile con etichetta, oppure foto originale; link a schede tecniche e shop.
- **Produzione e sostenibilità**: 67.500 viti, 1.057 alberi, 600 t CO₂/anno, fotovoltaico.
- **Esperienze**: le 5 proposte con prezzi, Appia Wine Road, Adotta un filare, scuole e aziende.
- **Galleria** con ingrandimento, **Contatti e prenotazioni** (modulo che prepara l'email a info@tenuteluspada.it).

Tutti i testi vengono da tenuteluspada.it; nulla è inventato.

## Lingue
Italiano su http://localhost:3000, inglese su http://localhost:3000/en (selettore IT/EN nel menu). Testi in lib/content.ts, lib/content-en.ts, lib/i18n.ts.

## Sicurezza
- Nessun server, database o dato personale salvato: la prenotazione apre il programma di posta.
- Intestazioni di sicurezza (CSP restrittiva, anti-iframe, HSTS, nosniff, Permissions-Policy).
- Il sito carica solo file propri: font e immagini sono locali, nessun servizio esterno.
- Impostato come "non indicizzare" finché è una proposta.

## Tecnologie (tutte gratuite)
Next.js 15, React 19, Tailwind CSS 4, Three.js con React Three Fiber e Drei.

## Cosa manca / da decidere
1. **Foto**: 9 foto vere dal sito ufficiale (masseria, vigne, lago, bottiglie), senza volti di ospiti. Le bottiglie 3D usano le etichette reali ritagliate dalle foto ufficiali (public/img/wrap). Per una resa migliore servono gli originali ad alta risoluzione.
2. Prezzi dei vini: sul sito attuale sono visibili solo dopo il login, quindi non sono riportati (gradazione, cantina, profilo e abbinamenti invece ci sono).
3. La pagina "Adotta un filare" del sito attuale risulta inesistente (errore 404): verificare il link prima di pubblicare.
4. Pubblicato in prova (escluso da Google): https://tenute-lu-spada.vercel.app - codice su https://github.com/perrjno/tenute-lu-spada. Per aggiornamenti automatici a ogni push manca da installare l'integrazione GitHub di Vercel.
