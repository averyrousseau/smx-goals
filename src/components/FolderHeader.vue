<script setup lang="ts">
import type { Folder } from '@/utils/types';
import { folderOutline } from "ionicons/icons";
import { IonListHeader, IonLabel, IonIcon, actionSheetController, alertController } from '@ionic/vue';
import { deleteFolderAndMaybeGoals, updateFolderName } from '@/utils/goals';

const props = defineProps<{
  folder: Folder
}>();

async function showActionSheet() {
  const actionSheet = await actionSheetController.create({
    header: `Folder: ${props.folder.name}`,
    buttons: [
      {
        text: "Delete",
        role: "destructive",
        data: { action: "delete" }
      },
      {
        text: "Edit name",
        data: { action: "edit name" }
      },
      {
        text: "Cancel",
        role: "cancel",
        data: { action: "cancel" }
      }
    ]
  });
  
  actionSheet.present();
  const { data } = await actionSheet.onDidDismiss();
  
  if (data?.action === "delete") {
    deleteFolderAndMaybeGoals(props.folder.id);
  } else if (data?.action === "edit name") {
    showFolderNamePrompt();
  }
}

async function showFolderNamePrompt() {
  const alert = await alertController.create({
    header: "Enter new folder name",
    inputs: [
      {
        type: "text",
        value: props.folder.name,
        name: "name"
      }
    ],
    buttons: [
      {
        text: "Cancel",
        role: "cancel"
      },
      {
        text: "Submit"
      }
    ]
  });
  
  alert.present();
  const { data, role } = await alert.onDidDismiss();
  if (role === "cancel") return;
  
  updateFolderName(props.folder.id, data.values.name);
}
</script>

<template>
  <IonListHeader v-if="folder.id === -1">
    <IonLabel>{{ folder.name }}</IonLabel>
  </IonListHeader>
  <IonListHeader v-else @click="showActionSheet">
    <IonLabel>
      <IonIcon :icon="folderOutline" />
      {{ folder.name }}
    </IonLabel>
  </IonListHeader>
</template>

<style scoped>
ion-label {
  align-items: center;
  display: flex;
  gap: 8px;
}
</style>
