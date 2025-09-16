<template>
    <div>
        <input class="my-input" type="text" name="username" v-model="username">
        <br>
        <input class="my-input" type="password" name="password" v-model="password">
        <br>
        <button class="my-input" @click="handleLoginClicked">Login</button>
    </div>
</template>

<script>
export default {
    data() {
        return {
            username: "Noah",
            password: "Lz7Ea9CFL7t"
        }
    },
    methods: {
        handleLoginClicked() {
            console.log("Component", this.username, this.password);
            this.$emit("Login-submitted", this.username, this.password);
        },
    },
}
</script>

<style lang="scss" scoped>
.my-input {
    border: 1px solid rgb(96, 96, 96);
}
</style>