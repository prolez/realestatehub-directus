<template>
  <value-null v-if="value === null" />
  <template v-else>
    <div class="ext-display-link__wrapper">
      <v-icon
        v-tooltip="`Envoyer`"
        class="ext-display-link__icon"
        name="contact_mail"
        @click.stop="sendMail(value)"
      />
    </div>
  </template>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useStores } from "@directus/extensions-sdk";

export default defineComponent({
  props: {
    value: Number
  },
  setup() {
    const { useNotificationsStore } = useStores();
    const notifStore = useNotificationsStore();

    return {
      sendMail
    }

    function sendMail(id) {
      if (!window.confirm('Êtes-vous sûre')) return;
      const xhr = new XMLHttpRequest();
      const url = 'https://admin.prdev.fr/mailer/program/' + id;
      xhr.open("GET", url);
      xhr.onloadend = function () {
        if (xhr.status < 400) {
          notifStore.add({
            title: "Envoyé!",
            type: "success",
          });
        } else {
          notifStore.add({
            title: "Erreur!",
            type: "error"
          });
        }
      };

      xhr.send();
    }
  }
});
</script>

<style>
.ext-display-link__wrapper {
  display: flex;
  line-height: 18px;
}
.ext-display-link__icon {
  --v-icon-size: 18px;
}
.ext-display-link__icon:hover {
  --v-icon-color: var(--primary);
}
</style>
