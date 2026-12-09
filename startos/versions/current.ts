import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.0:0',
  releaseNotes: {
    en_US: `Updated StartOS Registry to 1.7.0.

**Before updating**

- Package privacy is now set per published version instead of per package. Updating deletes every version of a package marked private; keep those s9pk files so you can republish them as private versions with an updated start-cli.

**Security**

- Removing a whole package requires a registry admin. A signer can remove only versions within their authorized range.

**Changes**

- Admins keep a labeled directory of reader keys that private versions can be shared with.
- Clients whose clock is wrong can still connect, and a refused client is told why.
- Registry and package text can be served in the visitor's language, with a configurable fallback language.

**Fixes**

- A public registry behind an HTTPS reverse proxy opens correctly in the marketplace.

[Full release notes](https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0)`,
    es_ES: `Actualiza StartOS Registry a 1.7.0.

**Antes de actualizar**

- La privacidad de los paquetes ahora se define por versión publicada en lugar de por paquete. Al actualizar se eliminan todas las versiones de un paquete marcado como privado; conserve esos archivos s9pk para volver a publicarlos como versiones privadas con un start-cli actualizado.

**Seguridad**

- Eliminar un paquete completo requiere un administrador del registro. Un firmante solo puede eliminar versiones dentro de su rango autorizado.

**Cambios**

- Los administradores mantienen un directorio etiquetado de claves de lectores con las que compartir versiones privadas.
- Los clientes con el reloj desajustado pueden conectarse igualmente, y a un cliente rechazado se le indica el motivo.
- Los textos del registro y de los paquetes pueden servirse en el idioma del visitante, con un idioma de respaldo configurable.

**Correcciones**

- Un registro público detrás de un proxy inverso HTTPS se abre correctamente en el marketplace.

[Notas completas de la versión](https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0)`,
    de_DE: `Aktualisiert StartOS Registry auf 1.7.0.

**Vor dem Update**

- Die Privatsphäre von Paketen wird jetzt pro veröffentlichter Version statt pro Paket festgelegt. Das Update löscht alle Versionen eines als privat markierten Pakets; behalten Sie diese s9pk-Dateien, um sie mit einem aktuellen start-cli als private Versionen erneut zu veröffentlichen.

**Sicherheit**

- Das Entfernen eines ganzen Pakets erfordert einen Registry-Administrator. Ein Unterzeichner kann nur Versionen innerhalb seines autorisierten Bereichs entfernen.

**Änderungen**

- Administratoren pflegen ein beschriftetes Verzeichnis von Leser-Schlüsseln, mit denen private Versionen geteilt werden können.
- Clients mit falsch gehender Uhr können sich trotzdem verbinden, und ein abgewiesener Client erfährt den Grund.
- Texte der Registry und der Pakete können in der Sprache des Besuchers ausgeliefert werden, mit einer einstellbaren Ersatzsprache.

**Fehlerbehebungen**

- Eine öffentliche Registry hinter einem HTTPS-Reverse-Proxy öffnet sich im Marketplace korrekt.

[Vollständige Versionshinweise](https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0)`,
    pl_PL: `Aktualizuje StartOS Registry do wersji 1.7.0.

**Przed aktualizacją**

- Prywatność pakietów ustawia się teraz dla każdej opublikowanej wersji zamiast dla całego pakietu. Aktualizacja usuwa wszystkie wersje pakietu oznaczonego jako prywatny; zachowaj te pliki s9pk, aby ponownie opublikować je jako wersje prywatne za pomocą zaktualizowanego start-cli.

**Bezpieczeństwo**

- Usunięcie całego pakietu wymaga administratora rejestru. Sygnatariusz może usuwać tylko wersje w swoim autoryzowanym zakresie.

**Zmiany**

- Administratorzy prowadzą opisany katalog kluczy czytelników, którym można udostępniać wersje prywatne.
- Klienci z nieprawidłowo ustawionym zegarem mogą się nadal połączyć, a odrzucony klient dowiaduje się, dlaczego.
- Teksty rejestru i pakietów mogą być wyświetlane w języku odwiedzającego, z konfigurowalnym językiem zapasowym.

**Poprawki**

- Publiczny rejestr za odwrotnym proxy HTTPS otwiera się poprawnie w marketplace.

[Pełne informacje o wydaniu](https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0)`,
    fr_FR: `Met à jour StartOS Registry vers la version 1.7.0.

**Avant la mise à jour**

- La confidentialité des paquets se définit désormais par version publiée plutôt que par paquet. La mise à jour supprime toutes les versions d’un paquet marqué privé ; conservez ces fichiers s9pk pour les republier comme versions privées avec un start-cli à jour.

**Sécurité**

- Supprimer un paquet entier requiert un administrateur du registre. Un signataire ne peut supprimer que les versions de sa plage autorisée.

**Changements**

- Les administrateurs tiennent un annuaire étiqueté de clés de lecteurs avec lesquelles partager des versions privées.
- Les clients dont l’horloge est décalée peuvent quand même se connecter, et un client refusé en connaît la raison.
- Les textes du registre et des paquets peuvent être servis dans la langue du visiteur, avec une langue de repli configurable.

**Corrections**

- Un registre public derrière un proxy inverse HTTPS s’ouvre correctement dans le marketplace.

[Notes de version complètes](https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
