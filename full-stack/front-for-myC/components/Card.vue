<template>
    <v-card>
        <v-card-title>{{ name }}</v-card-title>
        <v-card-title>{{ email }}</v-card-title>
        <v-card-title>{{ phone }}</v-card-title>
    </v-card>
</template>

<script>
    export default {
        props: ['name', 'email', 'phone'],
    }
</script>

<style lang="scss" scoped>

</style>