# Scuola Facile

Agenda scolastica installabile (PWA).

## Pubblicazione su GitHub Pages
1. Crea un repository (es. `scuola-facile`) e carica **tutti** i file di questa cartella, mantenendo la cartella `icons/`.
2. Repository → Settings → Pages → Source: *Deploy from a branch* → branch `main`, cartella `/ (root)` → Save.
3. Dopo circa un minuto l'app è su `https://TUO-UTENTE.github.io/scuola-facile/`.
4. **Firebase:** Console → Authentication → Settings → Domini autorizzati → aggiungi `TUO-UTENTE.github.io`. Senza questo passaggio il login non funziona.

## Installazione sul telefono
- Android (Chrome): menu ⋮ → *Installa app*.
- iPhone (Safari): Condividi → *Aggiungi alla schermata Home*.

## Aggiornamenti
Dopo ogni modifica a `index.html` cambia il nome della cache in `sw.js` (`V`), per esempio `scuola-facile-v2-1`.
