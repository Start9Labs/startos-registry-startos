import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

const privatePublishingUrl =
  'https://github.com/Start9Labs/start-technologies/blob/start-registry/v1.7.0/projects/start-registry/README.md#private-packages'

export const current = VersionInfo.of({
  version: '1.7.0:2',
  releaseNotes: {
    en_US: `Other services on this server can make signed requests to the registry at its internal \`startos.internal\` address.

**Upgrading from before 1.7.0? Back up the service first.** On first start, the registry removes previously private versions from its catalog and discards their reader lists. Save the affected .s9pk files and record their allowed reader keys before updating. Use start-cli 3.0.0 or later to [republish the archives encrypted and grant access to their readers](${privatePublishingUrl}).`,
    es_ES: `Otros servicios de este servidor pueden enviar solicitudes firmadas al registro en su dirección interna \`startos.internal\`.

**Si actualiza desde una versión anterior a 1.7.0, haga primero una copia de seguridad del servicio.** En el primer arranque, el registro quita del catálogo las versiones que eran privadas y descarta sus listas de lectores. Antes de actualizar, guarde los archivos .s9pk afectados y anote las claves de lector autorizadas. Use start-cli 3.0.0 o posterior para [volver a publicar los archivos cifrados y conceder acceso a sus lectores](${privatePublishingUrl}).`,
    de_DE: `Andere Dienste auf diesem Server können signierte Anfragen an die Registry über ihre interne Adresse \`startos.internal\` senden.

**Beim Update von einer Version vor 1.7.0 zuerst den Dienst sichern.** Beim ersten Start entfernt die Registry bisher private Versionen aus dem Katalog und verwirft deren Leserlisten. Speichern Sie vor dem Update die betroffenen .s9pk-Dateien und notieren Sie die berechtigten Leserschlüssel. Verwenden Sie start-cli ab Version 3.0.0, um [die Archive verschlüsselt neu zu veröffentlichen und ihren Lesern Zugriff zu gewähren](${privatePublishingUrl}).`,
    pl_PL: `Inne usługi na tym serwerze mogą wysyłać podpisane żądania do rejestru pod jego wewnętrznym adresem \`startos.internal\`.

**Przy aktualizacji z wersji starszej niż 1.7.0 najpierw utwórz kopię zapasową usługi.** Przy pierwszym uruchomieniu rejestr usuwa z katalogu dotychczas prywatne wersje i odrzuca ich listy czytelników. Przed aktualizacją zachowaj pliki .s9pk objęte zmianą i zapisz klucze uprawnionych czytelników. Użyj start-cli w wersji 3.0.0 lub nowszej, aby [ponownie opublikować zaszyfrowane pliki i przyznać dostęp czytelnikom](${privatePublishingUrl}).`,
    fr_FR: `Les autres services de ce serveur peuvent envoyer des requêtes signées au registre à son adresse interne \`startos.internal\`.

**Si vous effectuez la mise à jour depuis une version antérieure à 1.7.0, sauvegardez d’abord le service.** Au premier démarrage, le registre retire du catalogue les versions auparavant privées et supprime leurs listes de lecteurs. Avant la mise à jour, conservez les fichiers .s9pk concernés et notez les clés des lecteurs autorisés. Utilisez start-cli 3.0.0 ou une version ultérieure pour [republier les archives chiffrées et autoriser leurs lecteurs](${privatePublishingUrl}).`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
