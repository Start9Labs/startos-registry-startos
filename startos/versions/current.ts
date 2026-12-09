import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

const upstreamReleaseUrl =
  'https://github.com/Start9Labs/start-technologies/releases/tag/start-registry%2Fv1.7.0'
const privatePublishingUrl =
  'https://github.com/Start9Labs/start-technologies/blob/start-registry/v1.7.0/projects/start-registry/README.md#private-packages'

export const current = VersionInfo.of({
  version: '1.7.0:0',
  releaseNotes: {
    en_US: `Updated StartOS Registry to 1.7.0.

**Before updating**

- **Back up the service before updating.** On its first start, each updated registry removes every version of previously private packages from its catalog and discards the old reader lists. The migration does not delete externally hosted files. Save every affected .s9pk and record each package’s allowed reader keys before updating.
- Privacy now applies to each .s9pk. Use start-cli 3.0.0 or later to [republish encrypted archives and grant access to their readers](${privatePublishingUrl}). StartOS 0.4.2.x clients cannot install the encrypted archives.

**Security**

- Removing a whole package requires a registry admin. A signer can remove only versions within their authorized range.

**Changes**

- Admins keep a labeled directory of reader keys that private versions can be shared with.
- Clients whose clock is wrong can still connect, and a refused client is told why.
- Registry and package text can be served in the visitor's language, with a configurable fallback language.

**Fixes**

- A public registry behind an HTTPS reverse proxy opens correctly in the marketplace.

[Full release notes](${upstreamReleaseUrl})`,
    es_ES: `Actualiza StartOS Registry a 1.7.0.

**Antes de actualizar**

- **Haga una copia de seguridad del servicio antes de actualizar.** En su primer arranque, cada registro actualizado quita de su catálogo todas las versiones de los paquetes que eran privados y descarta las listas antiguas de lectores. La migración no borra los archivos alojados externamente. Guarde cada .s9pk afectado y anote las claves de lector autorizadas para cada paquete antes de actualizar.
- La privacidad ahora se aplica a cada .s9pk. Use start-cli 3.0.0 o posterior para [volver a publicar los archivos cifrados y conceder acceso a sus lectores](${privatePublishingUrl}). Los clientes con StartOS 0.4.2.x no pueden instalar esos archivos cifrados.

**Seguridad**

- Eliminar un paquete completo requiere un administrador del registro. Un firmante solo puede eliminar versiones dentro de su rango autorizado.

**Cambios**

- Los administradores mantienen un directorio etiquetado de claves de lectores con las que compartir versiones privadas.
- Los clientes con el reloj desajustado pueden conectarse igualmente, y a un cliente rechazado se le indica el motivo.
- Los textos del registro y de los paquetes pueden servirse en el idioma del visitante, con un idioma de respaldo configurable.

**Correcciones**

- Un registro público detrás de un proxy inverso HTTPS se abre correctamente en el marketplace.

[Notas completas de la versión](${upstreamReleaseUrl})`,
    de_DE: `Aktualisiert StartOS Registry auf 1.7.0.

**Vor dem Update**

- **Erstellen Sie vor dem Update eine Sicherung des Dienstes.** Beim ersten Start entfernt jede aktualisierte Registry alle Versionen bisher privater Pakete aus ihrem Katalog und verwirft die bisherigen Leserlisten. Die Migration löscht keine extern gehosteten Dateien. Speichern Sie vor dem Update jede betroffene .s9pk-Datei und notieren Sie die berechtigten Leserschlüssel für jedes Paket.
- Die Sichtbarkeit wird jetzt pro .s9pk festgelegt. Verwenden Sie start-cli ab Version 3.0.0, um [Archive verschlüsselt neu zu veröffentlichen und ihren Lesern Zugriff zu gewähren](${privatePublishingUrl}). Clients mit StartOS 0.4.2.x können diese verschlüsselten Archive nicht installieren.

**Sicherheit**

- Das Entfernen eines ganzen Pakets erfordert einen Registry-Administrator. Ein Unterzeichner kann nur Versionen innerhalb seines autorisierten Bereichs entfernen.

**Änderungen**

- Administratoren pflegen ein beschriftetes Verzeichnis von Leser-Schlüsseln, mit denen private Versionen geteilt werden können.
- Clients mit falsch gehender Uhr können sich trotzdem verbinden, und ein abgewiesener Client erfährt den Grund.
- Texte der Registry und der Pakete können in der Sprache des Besuchers ausgeliefert werden, mit einer einstellbaren Ersatzsprache.

**Fehlerbehebungen**

- Eine öffentliche Registry hinter einem HTTPS-Reverse-Proxy öffnet sich im Marketplace korrekt.

[Vollständige Versionshinweise](${upstreamReleaseUrl})`,
    pl_PL: `Aktualizuje StartOS Registry do wersji 1.7.0.

**Przed aktualizacją**

- **Przed aktualizacją utwórz kopię zapasową usługi.** Przy pierwszym uruchomieniu każdy zaktualizowany rejestr usuwa z katalogu wszystkie wersje dotychczas prywatnych pakietów oraz ich dotychczasowe listy czytelników. Migracja nie usuwa plików przechowywanych na zewnętrznych serwerach. Przed aktualizacją zachowaj każdy plik .s9pk objęty zmianą i zapisz klucze uprawnionych czytelników każdego pakietu.
- Prywatność ustawia się teraz dla każdego pliku .s9pk. Użyj start-cli w wersji 3.0.0 lub nowszej, aby [ponownie opublikować zaszyfrowane pliki i przyznać dostęp czytelnikom](${privatePublishingUrl}). Klienci z systemem StartOS 0.4.2.x nie mogą instalować tych zaszyfrowanych plików.

**Bezpieczeństwo**

- Usunięcie całego pakietu wymaga administratora rejestru. Sygnatariusz może usuwać tylko wersje w swoim autoryzowanym zakresie.

**Zmiany**

- Administratorzy prowadzą opisany katalog kluczy czytelników, którym można udostępniać wersje prywatne.
- Klienci z nieprawidłowo ustawionym zegarem mogą się nadal połączyć, a odrzucony klient dowiaduje się, dlaczego.
- Teksty rejestru i pakietów mogą być wyświetlane w języku odwiedzającego, z konfigurowalnym językiem zapasowym.

**Poprawki**

- Publiczny rejestr za odwrotnym proxy HTTPS otwiera się poprawnie w marketplace.

[Pełne informacje o wydaniu](${upstreamReleaseUrl})`,
    fr_FR: `Met à jour StartOS Registry vers la version 1.7.0.

**Avant la mise à jour**

- **Sauvegardez le service avant la mise à jour.** À son premier démarrage, chaque registre mis à jour retire de son catalogue toutes les versions des paquets auparavant privés et supprime les anciennes listes de lecteurs. La migration ne supprime pas les fichiers hébergés à l’extérieur du registre. Conservez chaque fichier .s9pk concerné et notez les clés des lecteurs autorisés pour chaque paquet avant la mise à jour.
- La confidentialité se définit désormais pour chaque fichier .s9pk. Utilisez start-cli 3.0.0 ou une version ultérieure pour [republier les archives chiffrées et autoriser leurs lecteurs](${privatePublishingUrl}). Les clients sous StartOS 0.4.2.x ne peuvent pas installer ces archives chiffrées.

**Sécurité**

- Supprimer un paquet entier requiert un administrateur du registre. Un signataire ne peut supprimer que les versions de sa plage autorisée.

**Changements**

- Les administrateurs tiennent un annuaire étiqueté de clés de lecteurs avec lesquelles partager des versions privées.
- Les clients dont l’horloge est décalée peuvent quand même se connecter, et un client refusé en connaît la raison.
- Les textes du registre et des paquets peuvent être servis dans la langue du visiteur, avec une langue de repli configurable.

**Corrections**

- Un registre public derrière un proxy inverse HTTPS s’ouvre correctement dans le marketplace.

[Notes de version complètes](${upstreamReleaseUrl})`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
