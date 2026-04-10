<script setup lang="ts">
    import { onMounted, ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { userLogout } from '@/stores/user';
    import { email } from '@/stores/user';

    const user = ref<any>({});

    onMounted(async () => {
        const users = await fetch(`http://localhost:3000/user?email=${email.value}`)
                        .then(response=>response.json());
        if(users.length === 0) {
            alert('Người dùng không tồn tại');
            return;
        }
        user.value = users[0];
    });

    const router = useRouter();

    const handleLogout = () => {
        userLogout(),
        router.push('/dang-nhap')
    }
</script>

<template>
    <div class="container mb-3">
        <h3>Thông tin người dùng</h3>
        <div>
            <p>Tên: {{ user.name }}</p>
            <p>Số điện thoại: {{ user.phone }}</p>
            <p>Email: {{ user.email }}</p>
        </div>
        <button class="btn btn-outline-danger" @click="handleLogout">Đăng xuất</button>
    </div>
</template>