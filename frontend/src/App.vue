<script setup lang="ts">
    import { RouterLink, RouterView } from 'vue-router'
    import { isAuthenticated } from './stores/user'

</script>

<template>
        <header>
            <nav class="navbar navbar-expand-lg">
                <div class="container-fluid align-items-center justify-content-center">
                    <a class="navbar-brand p-0 ms-5" href="#">
                        <img src="https://www.luavietours.com/assets/img/common/logo.jpg" alt="Logo" width="155" height="45" class="d-inline-block align-text-top">
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto p-3 mb-2 mb-lg-0 d-flex justify-content-center w-100">
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/"><a class="nav-link active text-primary-emphasis fw-bold " aria-current="page" href="#">Trang chủ</a></RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/du-lich"><a class="nav-link active text-primary-emphasis fw-bold " aria-current="page" href="#">Du lịch</a></RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/dat-tour"> <a class="nav-link active text-primary-emphasis fw-bold " aria-current="page" href="#">Đặt tour</a></RouterLink>
                            </li>
                           
                             
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/tin-tuc"><a class="nav-link text-primary-emphasis fw-bold " href="#">Tin Tức</a></RouterLink>
                                
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/lien-he"><a class="nav-link text-primary-emphasis fw-bold " href="#">Liên hệ</a></RouterLink>
                            </li>
                            <!-- <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/dang-ki"><a class="nav-link text-primary-emphasis fw-bold " href="#">Đăng kí</a></RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link text-white" to="/dang-nhap"><a class="nav-link text-primary-emphasis fw-bold " href="#">Đăng nhập</a></RouterLink>
                            </li> -->
                        </ul>
                        <div class="navbar-nav me-auto mb-lg-0 p-3 d-flex align-items-center">
                            <li class="">
                                <form class="d-flex" role="search">
                                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
                                    <button class="btn btn-outline-success" type="submit"><i class="bi bi-search"></i></button>
                                </form>
                            </li>
                            <li class="ms-3">
                                <button class="btn btn-outline-info">
                                    <!-- <RouterLink to="/dang-nhap">
                                        <i class="bi bi-person-circle fs-3"></i>
                                    </RouterLink> -->
                                    <RouterLink v-if="!isAuthenticated" to="dang-nhap">
                                        <i class="bi bi-person-circle"></i>
                                    </RouterLink>
                                    <RouterLink v-else to="/thong-tin">
                                        <i class="bi bi-box-arrow-right"></i>
                                    </RouterLink>
                                </button>
                            </li>
                        </div>
                            <!-- <div class="d-flex algin-items-center justify-content-center p-3 mt-2">
                                <div class="me-3 mb-3">
                                    <button class="btn btn-outline-warning">
                                        <i class="bi bi-search"></i>
                                    </button>
                                </div>
                                <div class="me-3">
                                    <button class="btn btn-outline-warning">
                                        <i class="bi bi-person-circle"></i>
                                    </button>
                                </div>
                            </div>  -->
                    </div> 
                </div>
            </nav>
        </header>
        <RouterView />
        <footer class="container-fluid bg-primary p-0">
            <div class="container">
                <div class="row">
                    <div class="col-6 col-md-4 col-lg-4  text-truncate mb-3">
                        <ul class="nav">
                            <li class="nav-item">
                                <h4 class="text-white mb-3 mt-3">Liên hệ</h4>
                                <ul class="nav d-block mb-3">
                                    <li class="nav-item ">
                                        <h6 class="text-white">Văn phòng chính</h6>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">677 Trần Hưng Đạo, Phường 1, Quận 5, TP. HCM</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">1900 6420</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">info@luaviettours.com</small>
                                    </li>
                                </ul>
                                <ul class="nav d-block mb-3">
                                    <li class="nav-item ">
                                        <h6 class="text-white">Văn phòng Hà Nội</h6>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Tầng 3, Tòa nhà Dolphin Plaza, số 28 Trần Bình, Phường Mỹ Đình 2, Quận Nam Từ Liêm, TP. Hà Nội</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">1900 6420</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">info@luaviettours.com</small>
                                    </li>
                                </ul>
                                <ul class="nav d-block">
                                    <li class="nav-item ">
                                        <h6 class="text-white">Văn phòng Cần Thơ</h6>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Số 09 Cách Mạng Tháng Tám, Phường Thới Bình, Quận Ninh Kiều, TP. Cần Thơ</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">1900 6420</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">info@luaviettours.com</small>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>

                    <div class="col-6 col-md-4 col-lg-4 text-truncate">
                        <ul class="nav">
                            <li class="nav-item me-5">
                                <h4 class="text-white mb-3 mt-3">Thông tin</h4>
                                <ul class="nav d-block mb-3">
                                    <li class="nav-item">
                                        <small class="text-white">Giới thiệu</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Tổ chức sự kiện</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Cho thuê xe</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Tin tức</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Tuyển dụng</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Vé máy bay</small>
                                    </li>
                                </ul>
                            </li>
                            <li class="nav-item">
                                <h4 class="text-white mb-3 mt-3">Chính sách và quy định</h4>
                                <ul class="nav d-block mb-3">
                                    <li class="nav-item">
                                        <small class="text-white">Điều kiện và Điều khoản sử dụng trang Web</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Chính sách Bảo mật thông tin Khách hàng</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Chính sách xử lý Dữ liệu Cá nhân</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Điều khoản Hợp đồng dịch vụ</small>
                                    </li>
                                    <li class="nav-item">
                                        <small class="text-white">Các Phương thức Thanh toán</small>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>

                    <div class="col-12 col-md-4 col-lg-4 text-truncate">
                        <ul class="nav">
                            <li class="nav-item">
                                <h4 class="text-white mb-3 mt-3">Newsletter</h4>
                                <label for="" class="form-label text-white">Email của quý khách:</label>
                                <div class="d-flex">
                                    <input type="text" class="form-control form-control-sm">
                                    <button class="btn btn-danger">
                                        Gửi
                                    </button>
                                </div>
                            </li>
                            <li class="nav-item">
                                <h4 class="text-white mb-3 mt-3">Mạng xã hội</h4> 
                                <div class="fs-3 d-flex align-items-center justify-content-between">
                                    <i class="bi bi-facebook me-2"></i>
                                    <i class="bi bi-instagram me-2"></i>
                                    <i class="bi bi-linkedin me-2"></i>
                                    <i class="bi bi-youtube me-2"></i>
                                    <button class="btn btn-danger ms-4">
                                        1900 6420
                                    </button>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
               
            </div>
            <p class="bg-black text-white text-center ">Copyright © Phát triển bởi Nguyễn Ngọc Khuyến</p>
        </footer>
</template>

