import { defineDisplay } from "@directus/extensions-sdk";
import DisplayComponent from "./display.vue";

export default defineDisplay({
  id: "display-contact-mail-btn",
  name: "ContactMailing",
  icon: "contact_mail",
  description: "Affiche le bouton d'envoi de mail à un contact",
  component: DisplayComponent,
  options: null,
  types: ['number', 'float', 'integer', 'bigInteger', 'decimal']
});
