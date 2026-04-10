<script setup lang="ts">
    import  {useForm, useField} from 'vee-validate'
    import * as yup from 'yup'
    import bcrypt from 'bcryptjs'

    const schema = yup.object({
        name: yup.string()
                .required('Họ tên không được bỏ trống')
                .matches(/^[a-zA-Zà-ỹ\s]+$/, "Họ tên không được chứa kí tự đặc biệt"), ///^[a-zA-ZÀ-ỹ\s]+$/
        phone: yup.string() 
                .required("Số điện thoại không được bỏ trống")
                .matches(/^[0-9]{10}$/, "Số điện thoại không đúng định dạng"),
        email: yup.string().email("Email không hợp lệ")
                .required("Email không được bỏ trống"),
        password: yup.string()
                .min(8, "Mật khẩu có ít nhất 8 kí tự")
                .required("Mật khẩu không được bỏ trống")
                .matches(/[a-z]/, "Mật khẩu ít nhất 1 chữ viết thường")
                .matches(/[A-Z]/, "Mật khẩu ít nhất 1 chữ viết hoa")
                .matches(/[0-9]/, "Mật khẩu ít nhất 1 chữ số")
                .matches(/[^a-zA-Z0-9]/, "Mật khẩu ít nhất 1 kí tự đặc biệt"),
        confirmpassword: yup.string()
                .required("Mật khẩu không được bỏ trống")
                .oneOf([yup.ref('password')], "Mật khẩu không khớp")
    })

    const {handleSubmit, errors} = useForm({
        validationSchema: schema
    })

    const {value: name} = useField('name');
    const {value: phone} = useField('phone');
    const {value: email} = useField('email');
    const {value: password} = useField('password');
    const {value: confirmpassword} = useField('confirmpassword');

    const register = handleSubmit(async(values: any) => {
        const existingUsers = await fetch(`http://localhost:3000/user?email=${values.email}`)
                                .then(response => response.json());
        if(existingUsers.length > 0) {
            alert("Email đã tồn tại");
            return;
        }
        const hashedPassword = await bcrypt.hash(values.password, 10);
        const reponse = await fetch('http://localhost:3000/user', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: values.name,
                phone: values.phone,
                email: values.email,
                password: hashedPassword 
            })
        })
        if(reponse.ok) {
            alert("Đăng kí thành công!");
        }else {
            alert("Đăng kí thất bại. Xin thử lại");
        }
    })
</script>

<template>
    <main>
        <!-- <form @submit="register"  class="col-md-7 m-auto mt-3 mb-5 border border-info shadow-lg"
            id="frmregister">
            <div class="ms-4 me-4">
                <h2 class="text-success text-center mt-3">ĐĂNG KÍ</h2>
                <div class="mb-3">
                    <label for="" class="form-label">Họ tên:</label>
                    <input type="text" name="hoten" v-model="name" id="name" class="form-control border-info shadow-none">
                    <p class="text-danger">{{ errors.name }}</p>
                </div>
                <div class="mb-3">
                    <label for="" class="form-label">Số điện thoại:</label>
                    <input type="text" name="sodienthoai" v-model="phone" id="phone" class="form-control border-info shadow-none">
                    <p class="text-danger">{{ errors.phone }}</p>
                </div>
                <div class="mb-3">
                    <label for="" class="form-label">Email:</label>
                    <input type="email" name="email" v-model="email" id="email" class="form-control border-info shadow-none">
                    <p class="text-danger">{{ errors.email }}</p>
                </div>
                <div class="mb-3">
                    <label for="" class="form-label">Mật khẩu:</label>
                    <input type="password" name="matkhau" v-model="password" id="password" class="form-control border-info shadow-none">
                    <p class="text-danger">{{ errors.password }}</p>
                </div>
                <div class="mb-3">
                    <label for="" class="form-label">Nhập lại mật khẩu:</label>
                    <input type="password" name="matkhau" v-model="confirmpassword" id="confirmpassword" class="form-control border-info shadow-none">
                    <p class="text-danger">{{ errors.confirmpassword }}</p>
                </div>
                <div class="mb-3 mt-3 d-flex justify-content-center">
                    <button class="btn btn-outline-success btn-lg" type="submit">Đăng kí</button>   
                </div>
            </div>
        </form> -->
    
        <div class="container py-4">
            <div class="row g-0 align-items-center">
                <div class="col-lg-6 mb-5 mb-lg-0">
                <div class="card cascading-right bg-body-tertiary" style="
                    backdrop-filter: blur(30px);
                    ">
                    <div class="card-body p-5 shadow-5">
                    <h2 class="fw-bold mb-5 text-center">ĐĂNG KÍ</h2>
                    <form @submit="register">
                        <div class="form-floating mb-3">
                            <input type="text" class="form-control" v-model="name" id="name" placeholder="Nhập họ tên">
                            <label for="">Họ tên</label>
                            <p class="text-danger p-1">{{ errors.name }}</p>
                        </div>
                        <div class="form-floating mb-3">
                            <input type="text" class="form-control" v-model="phone" id="phone" placeholder="Nhập số điện thoại">
                            <label for="floatingPassword">Số điện thoại</label>
                            <p class="text-danger p-1">{{ errors.phone }}</p>
                        </div>
                        <div class="form-floating mb-3">
                            <input type="email" class="form-control" v-model="email" id="email" placeholder="name@example.com">
                            <label for="floatingInput">Email</label>
                            <p class="text-danger p-1">{{ errors.email }}</p>
                        </div>
                        <div class="form-floating mb-3">
                            <input type="password" class="form-control" v-model="password" id="password" placeholder="Nhập mật khẩu">
                            <label for="floatingPassword">Mật khẩu</label>
                            <p class="text-danger p-1">{{ errors.password }}</p>
                        </div>
                        <div class="form-floating mb-3">
                            <input type="password" class="form-control" v-model="confirmpassword" id="confirmpassword" placeholder="Nhập lại mật khẩu">
                            <label for="floatingPassword">Nhập lại mật khẩu</label>
                            <p class="text-danger p-1">{{ errors.confirmpassword }}</p>
                        </div>
                        <!-- Submit button -->
                        <div class="row d-flex justify-content-center">
                            <button type="submit" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4 mt-3">
                               ĐĂNG KÍ
                            </button>
                        </div>
                        <!-- Register buttons -->
                        <div class="text-center">
                            <p>Hoặc đăng kí bằng:</p>
                            <button  type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                <i class="bi bi-facebook"></i>
                            </button>
            
                            <button  type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                <i class="bi bi-google"></i>
                            </button>
            
                            <button  type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                <i class="bi bi-twitter"></i>
                            </button>
            
                            <button  type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                <i class="bi bi-github"></i>
                            </button>
                        </div>
                    </form>
                    </div>
                </div>
                </div>
        
                <div class="col-lg-6 mb-5 mb-lg-0">
                <img src="https://mdbootstrap.com/img/new/ecommerce/vertical/004.jpg" class="w-100 rounded-4 shadow-4"
                    alt="" />
                </div>
            </div>
        </div>
    </main>
</template>