<script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import ProductList from '../components/ProductList.vue'; 
    import type { Product } from '../stores/Product.ts';

    const hotProducts = ref<Product[]>([]); // 1 mảng kiểu dữ diệu product
    const category1Products = ref<Product[]>([]);
    const category2Products = ref<Product[]>([]);
    const category3Products = ref<Product[]>([]);

    // Đổ dữ liệu
    onMounted(async () => {
        hotProducts.value = await fetch('http://localhost:3000/products?hot=1')
                            .then(response => response.json());
        category1Products.value = await fetch('http://localhost:3000/products?category=1')
                            .then(response => response.json());
        category2Products.value = await fetch('http://localhost:3000/products?category=2')
                            .then(response => response.json());
        category3Products.value = await fetch('http://localhost:3000/products?category=3')
                            .then(response => response.json());
        // console.log(hotProducts);
        // console.log(category1Products);
        // console.log(category2Products);
        console.log(category3Products);
    })
</script>

<template>
    <main>
            <div class="container-fluid mb-5 p-0">
                <div id="carouselExampleSlidesOnly" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner position-relative ">
                        <div class="carousel-item active">
                            <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/08/chau-au-banner-pc.png" class="img-fluid" alt="">
                        </div>
                        <div class="carousel-item">
                            <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/07/nhat-ban-mua-thu-pc.png" class="img-fluid" alt="">
                        </div>
                        <div class="carousel-item">
                            <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/07/banner-han-quoc-pc.jpg" class="img-fluid" alt="">
                        </div>
                    </div>
                    <!-- d-none d-sm-none d-md-block -->
                    <div class="d-none d-sm-none d-md-block container position-absolute top-100 start-50 translate-middle bg-primary">
                        <div class="row mb-3 mt-3">
                            <div class="col-6 col-sm-6 col-md-4 col-lg-3 d-flex align-items-center">
                                <div class="form-check me-3">
                                    <input type="radio" name="tour" class="form-check-input" id="tour-inland" value="0">
                                    <label for="tour-inland" class="form-check-label fw-bold text-white fs-6">Tour trong nước</label>
                                </div>
                            </div>
                            <div class="col-6 col-sm-6 col-md-4 col-lg-3 d-flex align-items-center">
                                <div class="form-check">
                                    <input type="radio" name="tour" class="form-check-input" id="tour-abroad" value="1">
                                    <label for="tour-abroad" class="form-check-label fw-bold text-white fs-6">Tour nước ngoài</label>
                                </div>
                            </div>
                        </div>
                        <div class="row mb-4">
                            <div class="col-12 col-sm-12 col-lg-3 mb-2">
                                <div class="d-flex bg-white align-items-center p-2 border rounded">
                                    <i class="bi bi-geo-alt fs-6 me-3"></i>
                                    <div>
                                        <span class="text-primary-emphasis d-none d-sm-none d-md-none d-lg-block">Điểm đi</span>
                                        <select class="form-select form-select-sm mt-1" aria-label="Điểm đi">    
                                            <option selected>HÀ NỘI</option>
                                            <option value="1">TP HỒ CHÍ MINH</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div class="d-none d-sm-none d-md-none d-lg-flex col-sm-12 col-md-1 mb-2 d-flex align-items-center justify-content-center">
                                <i class="bi bi-arrow-left-right fs-3"></i>
                            </div>
                            <div class="col-12 col-sm-12 col-lg-3 mb-2">
                                <div class="d-flex bg-white align-items-center p-2 border rounded">
                                    <i class="bi bi-geo-alt fs-6 me-3"></i>
                                    <div>
                                        <span class="text-primary-emphasis d-none d-sm-none d-md-none d-lg-block">Điểm đến</span>
                                        <select class="form-select form-select-sm mt-1" aria-label="Điểm đến">    
                                            <option selected>Chọn điểm đến</option>
                                            <option value="1">Bỉ</option>
                                            <option value="2">Pháp</option>
                                            <option value="3">Đức</option>
                                            <option value="4">Ý</option>
                                            <option value="5">Nga</option>
                                            <option value="6">Nhật Bản</option>
                                            <option value="7">Hàn Quốc</option>
                                            <option value="8">Malaysia</option>
                                            <option value="9">Singapore</option>
                                            <option value="10">Canada</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                
                            <div class="col-12 col-sm-12 col-lg-2 mb-2">
                                <div class="d-flex bg-white align-items-center p-2 border rounded">
                                    <i class="bi bi-calendar-date fs-6 me-3"></i>
                                    <div>
                                        <span class="text-primary-emphasis d-none d-sm-none d-md-none d-lg-block">Ngày đi</span>
                                        <select class="form-select form-select-sm mt-1" aria-label="Ngày đi">    
                                            <option selected>Chọn ngày đi</option>
                                            <option value="1">Ngày 1</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                
                            <div class="col-12 col-sm-12 col-lg-2 mb-2">
                                <div class="d-flex bg-white align-items-center p-2 border rounded">
                                    <i class="bi bi-calendar-date fs-6 me-3"></i>
                                    <div>
                                        <span class="text-primary-emphasis d-none d-sm-none d-md-none d-lg-block">Số ngày</span>
                                        <select class="form-select form-select-sm mt-1" aria-label="Số ngày">    
                                            <option selected>Tất cả</option>
                                            <option value="1">1-3 ngày</option>
                                            <option value="2">4-7 ngày</option>
                                            <option value="3">8-13 ngày</option>
                                            <option value="4">Trên 14 ngày</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                
                            <div class="col-12 col-sm-12 col-lg-1 d-flex align-items-center justify-content-center">
                                <button class="btn btn-danger w-100">
                                <i class="bi bi-search"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="container pt-3">
                <h1 class="text-primary-emphasis d-flex align-items-center justify-content-center pt-5 mb-4">Ưu Đãi Đặc Biệt</h1>
                <div class="row">
                    <div class="col-6 col-md-3 mb-3">
                        <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/09/z4672065447201_15996911cc0bd1ab4d441841609535e7.jpg" class="img-fluid" alt="">
                    </div>
                    <div class="col-6 col-md-3 mb-3">
                        <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/09/z4672065387587_77637c051588dbc334e9052d80242ade.jpg" class="img-fluid" alt="">
                    </div>
                    <div class="col-6 col-md-3">
                        <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/09/z4672065405446_ba15b29ff7cd252c42fb80cb4ce94925.jpg" class="img-fluid" alt="">
                    </div>
                    <div class="col-6 col-md-3">
                        <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/03/mien-phi-xe-dua-don-tan-nha-750x460.jpg" class="img-fluid" alt="">
                    </div>
                </div>
            </div>

            <div class="container">
                <ProductList title="Tour Nổi Bật" :products="hotProducts"/>
                <ProductList title="Du Lịch Nước Ngoài" :products="category1Products"/>
                <ProductList title="Du Lịch Trong Nước" :products="category2Products"/>
                <ProductList title="Tour Cao Cấp" :products="category3Products"/>
                <div class="row d-flex justify-content-center align-items-center mt-3">
                    <button class="btn btn-danger text-white fw-bold p-2 w-25">
                        Xem Thêm
                    </button>
                </div>
            </div>
            
            <div class="container pt-5">
                <h1 class="text-primary-emphasis d-flex align-items-center justify-content-center mb-4">Điểm Đến Yêu Thích</h1>
                <div class="row">
                    <div class="col-md-6 mb-3 position-relative">
                        <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/10/beautiful-shot-golden-gate-bridge_181624-3381.jpg" class="img-fluid w-100 h-100" alt="">
                        <div class="position-absolute bottom-0 mb-3 text-white">
                            <i class="bi bi-airplane-engines me-2 ms-5 fs-4"></i>
                            <span class="fs-4"><strong>Châu Mỹ</strong></span>
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <div class="row ">
                            <div class="col-6 col-md-6 position-relative mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/06/favorite2.jpg" class="img-fluid w-100 h-100" alt="">
                                <div class="position-absolute bottom-0 mb-3 text-white ms-4">
                                    <i class="bi bi-airplane-engines me-2 fs-4"></i>
                                    <span class="fs-4"><strong>Châu Úc</strong></span>
                                </div>
                            </div>
                            <div class="col-6 col-md-6 position-relative mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/06/favorite3.jpg" class="img-fluid w-100 h-100" alt="" >
                                <div class="position-absolute bottom-0 mb-3 text-white ms-4">
                                    <i class="bi bi-airplane-engines me-2 fs-4"></i>
                                    <span class="fs-4"><strong>Châu Âu</strong></span>
                                </div>
                            </div>
                        </div>
                        <div class="row ">
                            <div class="col-md-12 position-relative">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/06/lau-dai-osaka-mua-thu.jpg" class="img-fluid w-100 h-100" alt="" >
                                <div class="position-absolute bottom-0 mb-3 text-white ms-5">
                                    <i class="bi bi-airplane-engines me-2 ms-5 fs-4"></i>
                                    <span class="fs-4"><strong>Nhật Bản</strong></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="container-fluid pt-5 mb-5">
                <div class="container">
                    <h1 class="text-primary-emphasis d-flex align-items-center justify-content-center mb-4">Tin tức sự kiện</h1>
                    <div class="row">
                        <div class="col-6 col-sm-6 col-md-3">
                            <div class="card mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/09/am-thuc-trung-quoc.jpg" class="card-img-top img-fluid" alt="">
                                <div class="card-body">
                                    <h6 class="card-text me-2"><small class="text-body-secondary fw-light">22-09-2024</small></h6>
                                    <h5 class="card-title fw-medium text-truncate">ẨM THỰC TRUNG QUỐC</h5>
                                    <p class="card-text text-truncate">Ẩm thực Trung Quốc từ lâu đã ghi dấu ấn khắp thế giới không chỉ bởi hương vị độc đáo mà...</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-6 col-sm-6 col-md-3">
                            <div class="card mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/09/ban-do-nhat-ban.jpg" class="card-img-top img-fluid" alt="">
                                <div class="card-body">
                                <h6 class="card-text me-2"><small class="text-body-secondary fw-light">18-09-2024</small></h6>
                                <h5 class="card-title fw-medium text-truncate">BẢN ĐỒ NHẬT BẢN – KHÁM PHÁ CÁC THÀNH PHỐ VÀ ĐỊA DANH NỔI TIẾNG TẠI XỨ SỞ PHÙ TANG</h5>
                                <p class="card-text text-truncate">Nhật Bản không chỉ nổi tiếng với nền văn hóa truyền thống lâu đời, mà còn là một điểm đến hấp dẫn với những cảnh quan thiên nhiên tuyệt đẹp và các thành phố sôi động. Bản đồ Nhật Bản sẽ là một công cụ hữu ích giúp du khách dễ dàng định hướng vị trí địa lý và các địa danh nổi tiếng chính xác. Hãy ...</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-6 col-sm-6 col-md-3">
                            <div class="card mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/09/hokkaido-mua-thu.jpg" class="card-img-top img-fluid" alt="">
                                <div class="card-body">
                                <h6 class="card-text me-2"><small class="text-body-secondary fw-light">15-09-2024</small></h6>
                                <h5 class="card-title fw-medium text-truncate">HOKKAIDO: CHẠM TAY VÀO SẮC VÀNG ĐẦU TIÊN CỦA MÙA THU NHẬT BẢN</h5>
                                <p class="card-text text-truncate">Hokkaido - một hòn đảo tọa lạc tại phía Bắc Nhật Bản mang theo những sắc vàng rực rỡ đầu tiên đến đất nước Mặt Trời mọc khi mùa thu ghé qua. Đặt chân đến Hokkaido mùa thu, du khách không chỉ được ngắm nhìn cảnh sắc thu tuyệt mỹ, mà còn cảm nhận được sự chuyển mình vào những khoảnh khắc giao mùa đ...</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-6 col-sm-6 col-md-3">
                            <div class="card mb-3">
                                <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/09/tay-au-gom-nhung-nuoc-nao.jpg" class="card-img-top img-fluid" alt="">
                                <div class="card-body">
                                <h6 class="card-text me-2"><small class="text-body-secondary fw-light">11-09-2024</small></h6>
                                <h5 class="card-title fw-medium text-truncate">TÂY ÂU GỒM NHỮNG NƯỚC NÀO? HÀNH TRÌNH KHÁM PHÁ NỀN VĂN HÓA ĐẶC SẮC CỦA TỪNG QUỐC GIA</h5>
                                <p class="card-text text-truncate">Tây Âu, một trong những khu vực phát triển nổi tiếng thế giới với nhiều cảnh quan thiên nhiên hùng vĩ và là cái nôi của nhiều nền văn hóa đa sắc màu. Hành trình khám phá Tây Âu là dịp để du khách trải nghiệm sự giao thoa giữa truyền thống và hiện đại, từ những con phố cổ kính đến những trung tâm ...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="row d-flex justify-content-center align-items-center mt-3">
                        <button class="btn btn-danger text-white fw-bold p-2 w-25">
                            Xem Thêm
                        </button>
                    </div>
                </div>
            </div>
    </main>
</template>
