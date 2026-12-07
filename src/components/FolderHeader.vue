<script setup lang="ts">
import type { Folder } from '@/utils/types';
import { folderOutline } from "ionicons/icons";
import { IonListHeader, IonLabel, IonIcon, actionSheetController } from '@ionic/vue';
import { deleteFolderAndMaybeGoals } from '@/utils/goals';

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
  
  if (data.action === "delete") {
    deleteFolderAndMaybeGoals(props.folder.id);
  }
}
</script>

<template>
  <IonListHeader @click="showActionSheet">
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
