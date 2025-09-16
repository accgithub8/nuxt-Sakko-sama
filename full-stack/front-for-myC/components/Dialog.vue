<template>
    <div>
        <v-dialog v-model="visible" max-width="500px">
            <v-card>
                <v-card-title>
                    <h3>Edit Todo</h3>
                </v-card-title>
                <v-card-text>
                    <v-text-field v-model="editedTodo.name" label="Name"></v-text-field>
                    <v-text-field v-model="editedTodo.email" label="Email"></v-text-field>
                    <v-text-field v-model="editedTodo.phone" label="Phone"></v-text-field>
                </v-card-text>
                <v-card-actions>
                    <v-btn color="primary" @click="saveEditedTodo">Save</v-btn>
                    <v-btn color="error" @click="cancelEdit">Cancel</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
        <v-dialog v-model="visibleDelete" max-width="500px">
            <v-card>
                <v-card-title>
                    <h3>Confirmation to Delete</h3>
                </v-card-title>
                <v-card-text>
                    <h2>Are you sure? You want to delete</h2>
                </v-card-text>
                <v-card-actions>
                    <v-btn color="primary" @click="confirmToDelete">Confirm</v-btn>
                    <v-btn color="error" @click="cancelDelete">Cancel</v-btn>
                    <!-- <v-btn color="primary" @click="saveEditedTodo">Save</v-btn>
          <v-btn color="error" @click="cancelEdit">Cancel</v-btn> -->
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>
  
<script>
export default {
    props: ['visible', 'editedTodo', 'visibleDelete'],
    methods: {
        saveEditedTodo() {
            this.$emit('save-edited-todo');
        },
        cancelEdit() {
            this.$emit('cancel-edit');
        },
        confirmToDelete() {
            this.$emit('confirm-delete');
        },
        cancelDelete() {
            this.$emit('cancel-delete');
        }
    },
};
</script>
  