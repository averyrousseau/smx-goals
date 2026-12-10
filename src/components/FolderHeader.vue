<script setup lang="ts">
import type { Folder } from '@/utils/types';
import { folderOutline, folderOpenOutline } from "ionicons/icons";
import { IonListHeader, IonLabel, IonIcon, actionSheetController, alertController } from '@ionic/vue';
import { deleteFolderAndMaybeGoals, updateFolderName, updateFolderState } from '@/utils/goals';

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
        text: props.folder.collapsed ? "Expand" : "Collapse",
        data: { action: "toggle collapse" }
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
  } else if (data?.action === "toggle collapse") {
    updateFolderState(props.folder.id, !props.folder.collapsed);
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
        text: "Submit",
        cssClass: "submit-btn"
      }
    ]
  });
  
  alert.addEventListener("keypress", (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      const submitBtn = alert.querySelector<HTMLElement>(".submit-btn");
      submitBtn?.click();
    }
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
      <IonIcon :icon="folder.collapsed ? folderOutline : folderOpenOutline" />
      {{ folder.name }}
      <template v-if="folder.collapsed"> ...</template>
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
