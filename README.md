# SORO METS – piiridega kaart ja märkepunktid

See on SORO METS kohaliku salvestusega veebirakenduse versioon.

## Avamine

1. Paki ZIP-fail lahti.
2. Ava `index.html` veebibrauseris või laadi kogu kausta sisu GitHub Pagesi.
3. Ava menüüst **Metsakaart**.

## Kaardifunktsioonid

- OpenStreetMapi aluskaart.
- Katastriüksuste piiride WMS-kiht Maa- ja Ruumiameti/kataster teenusest (`maaamet:ky_kehtiv`).
- Metsaregistri eraldiste WMS-kiht Keskkonnaagentuuri Metsaregistri GeoServerist (`metsaregister:eraldis`).
- Kaardile klõpsates saab lisada oma punkti.
- Punktile saab määrata nime, kategooria, kinnistu, koordinaadid, märkmed ja foto.
- Punkte saab muuta, kustutada ning kaardil uuesti üles leida.
- Punktid kuuluvad rakenduse JSON-varukoopia sisse.

## Andmete salvestamine

Kinnistud, eraldised, tööde kirjed ja kaardipunktid salvestatakse brauseri `localStorage`-isse. Andmed ei sünkrooni automaatselt eri seadmete vahel. Tee regulaarselt varukoopia menüüst **Andmed ja seaded**.

## Kaardiandmete allikad

- Katastriüksuste WMS: https://gsavalik.envir.ee/geoserver/kataster/wms
- Metsaregistri WMS/WFS: https://gsavalik.envir.ee/geoserver/metsaregister/ows
- OpenStreetMap: https://www.openstreetmap.org/copyright

Kaardikihid vajavad internetiühendust. Riiklikud kaarditeenused võivad ajutiselt olla maas või muuta teenuse seadeid.
