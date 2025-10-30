import { defineDisplay } from "@directus/extensions-sdk";
import DisplayComponent from "./display.vue";

export default defineDisplay({
  id: "display-program-mail-btn",
  name: "ProgramMailing",
  icon: "contact_mail",
  description: "Affiche le bouton d'envoi de mail aux contacts d'un programme",
  component: DisplayComponent,
  options: null,
  types: ['number', 'float', 'integer', 'bigInteger', 'decimal']
});
