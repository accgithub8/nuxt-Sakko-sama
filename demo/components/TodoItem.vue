<!-- <template>
    <li @click="handleClicked">
        Please say something {{ item.text }}
    </li>
</template>

<script>
// import { VTabItem } from 'vuetify/lib';
export default {
    props: ["item"],
    mounted() {
        // console.log(this.item);
        // console.log(JSON.stringify(this.item));
        // console.warn(JSON.stringify(this.item));
        // console.error(JSON.stringify(this.item));
    },
    methods: {
        handleClicked() {
            console.log(JSON.stringify(this.item));
        },
    },
}
</script>

<style lang="scss" scoped></style> -->

<template>
    <li>
        {{ item.text }}
    </li>
</template>

<script>
export default {
    props: ["item"]
}
</script>

<style lang="scss" scoped></style>