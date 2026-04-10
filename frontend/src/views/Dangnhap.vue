<script setup lang="ts">
    import { ref } from 'vue';
    import brycpt from 'bcryptjs';
    import { userLogin } from '@/stores/user';
    import { useRouter } from 'vue-router';
    import { isAuthenticated } from '../stores/user';


    const email = ref('');
    const password = ref('');
    const router = useRouter();

    const login = async() => {
        // alert(email.value + password.value);
        const users = await fetch(`http://localhost:3000/user?email=${email.value}`)
                        .then(response=>response.json());
        
        // console.log(users);
        if(users.length === 0) {
            alert('Người dùng không tồn tại');
            return;
        }
        const user = users[0];
        // console.log(user);
        const isPasswordValid = await brycpt.compare(password.value, user.password);
        console.log(isPasswordValid);
        
        if(isPasswordValid) {
            alert("Đăng nhập thành công");
            userLogin(user.email);
            console.log(isAuthenticated);
            router.push('/');
        }else {
            alert("Đăng nhập thất bại")
        }
    }

</script>

<template>
    <main>
        <div class="container">
            <div class="card mb-3">
                <div class="row g-0 d-flex align-items-center">
                    <div class="col-lg-4 d-none d-lg-flex">
                        <img src="https://mdbootstrap.com/img/new/ecommerce/vertical/004.jpg" alt="Trendy Pants and Shoes"
                        class="w-100 rounded-t-5 rounded-tr-lg-0 rounded-bl-lg-5" />
                    </div>
                    <div class="col-lg-6">
                        <div class="card-body py-5 px-md-5">
                            <h2 class="fw-bold mb-5 text-center">ĐĂNG NHẬP</h2>
                            <form @submit.prevent="login">
                                <!-- Email input -->
                                <div class="form-floating mb-3">
                                    <input type="email" class="form-control" v-model="email" id="email" placeholder="name@example.com">
                                    <label for="floatingInput">Email</label>
                                    <!-- <p class="text-danger p-1">{{ errors.email }}</p> -->
                                </div>
                                
                                <!-- Password input -->
                                <div class="form-floating mb-3">
                                    <input type="password" class="form-control" v-model="password" id="password" placeholder="Nhập mật khẩu">
                                    <label for="floatingPassword">Mật khẩu</label>
                                    <!-- <p class="text-danger p-1">{{ errors.password }}</p> -->
                                </div>
                                <!-- 2 column grid layout for inline styling -->
                                <div class="row mb-4 mt-3">
                                    <div class="col-6 d-flex justify-content-start">
                                        <!-- Checkbox -->
                                        <div class="form-check">
                                            <input class="form-check-input" type="checkbox" value="" id="form2Example31" />
                                            <label class="form-check-label" for="form2Example31"> Lưu mật khẩu </label>
                                        </div>
                                    </div>

                                    <div class="col-6 d-flex justify-content-end">
                                        <!-- Simple link -->
                                        <a href="#" class="nav-link">Quên mật khẩu?</a>
                                    </div>
                                </div>

                                <!-- Submit button -->
                                <div class="row d-flex justify-content-center">
                                    <button type="submit" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4 mt-3">
                                        ĐĂNG NHẬP
                                    </button>
                                </div>

                                <div class="text-center">
                                    <!-- chuyển sang trang đăng kí -->
                                    <p>Bạn chưa có tài khoản. Đăng ký <RouterLink to="/dang-ki">tại đây</RouterLink>.</p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

 <!-- <form class="col-md-7 m-auto mt-3 mb-4 border border-info shadow-lg"
            id="frmlogin" action="#" method="post">
            <div class="ms-4 me-4">
                <h2 class="text-success text-center mt-3">ĐĂNG NHẬP</h2>
                <div class="mb-3">
                    <label for="" class="form-label">Email:</label>
                    <input type="email" name="email" class="form-control border-info shadow-none">
                </div>
                <div class="mb-3">
                    <label for="" class="form-label">Mật khẩu:</label>
                    <input type="password" name="matkhau" class="form-control border-info shadow-none">
                </div>
                <div class="mb-3 mt-3 d-flex justify-content-center">
                    <button class="btn btn-outline-success btn-lg" type="submit">Đăng nhập</button>   
                </div>
            </div>
        </form> -->