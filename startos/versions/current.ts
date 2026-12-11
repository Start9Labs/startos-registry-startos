import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

const privatePublishingUrl =
  'https://github.com/Start9Labs/start-technologies/blob/start-registry/v1.7.0/projects/start-registry/README.md#private-packages'

export const current = VersionInfo.of({
  version: '1.7.0:1',
  releaseNotes: {
    en_US: `SDK maintenance release; no changes from 1.7.0:0 in the registry itself.

**Upgrading from before 1.7.0? Back up the service first.** On first start, the registry removes previously private versions from its catalog and discards their reader lists. Save the affected .s9pk files and record their allowed reader keys before updating. Use start-cli 3.0.0 or later to [republish the archives encrypted and grant access to their readers](${privatePublishingUrl}).`,
    es_ES: `Actualización de mantenimiento del SDK; el registro no cambia respecto a 1.7.0:0.

**Si actualiza desde una versión anterior a 1.7.0, haga primero una copia de seguridad del servicio.** En el primer arranque, el registro quita del catálogo las versiones que eran privadas y descarta sus listas de lectores. Antes de actualizar, guarde los archivos .s9pk afectados y anote las claves de lector autorizadas. Use start-cli 3.0.0 o posterior para [volver a publicar los archivos cifrados y conceder acceso a sus lectores](${privatePublishingUrl}).`,
    de_DE: `SDK-Wartungsversion; die Registry selbst bleibt gegenüber 1.7.0:0 unverändert.

**Beim Update von einer Version vor 1.7.0 zuerst den Dienst sichern.** Beim ersten Start entfernt die Registry bisher private Versionen aus ihrem Katalog und verwirft deren Leserlisten. Speichern Sie vor dem Update die betroffenen .s9pk-Dateien und notieren Sie die berechtigten Leserschlüssel. Verwenden Sie start-cli ab Version 3.0.0, um [die Archive verschlüsselt neu zu veröffentlichen und ihren Lesern Zugriff zu gewähren](${privatePublishingUrl}).`,
    pl_PL: `Wydanie konserwacyjne SDK; sam rejestr pozostaje bez zmian względem 1.7.0:0.

**Przy aktualizacji z wersji starszej niż 1.7.0 najpierw utwórz kopię zapasową usługi.** Przy pierwszym uruchomieniu rejestr usuwa z katalogu dotychczas prywatne wersje i odrzuca ich listy czytelników. Przed aktualizacją zachowaj pliki .s9pk objęte zmianą i zapisz klucze uprawnionych czytelników. Użyj start-cli w wersji 3.0.0 lub nowszej, aby [ponownie opublikować zaszyfrowane pliki i przyznać dostęp czytelnikom](${privatePublishingUrl}).`,
    fr_FR: `Version de maintenance du SDK ; le registre lui-même ne change pas par rapport à la version 1.7.0:0.

**Si vous effectuez la mise à jour depuis une version antérieure à 1.7.0, sauvegardez d’abord le service.** Au premier démarrage, le registre retire de son catalogue les versions auparavant privées et supprime leurs listes de lecteurs. Avant la mise à jour, conservez les fichiers .s9pk concernés et notez les clés des lecteurs autorisés. Utilisez start-cli 3.0.0 ou une version ultérieure pour [republier les archives chiffrées et autoriser leurs lecteurs](${privatePublishingUrl}).`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
