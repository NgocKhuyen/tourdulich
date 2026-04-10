<script setup lang="ts"> 
    import { ref, onMounted, computed } from 'vue'
    import type { Product } from '../stores/Product'

    const products = ref<Product[]>([]);
    const keyword = ref('');
    const sort = ref('');

    onMounted(async() => {
        products.value = await fetch("http://localhost:3000/products")
                                .then(response => response.json());
        // console.log(products);
    })

    const filteredAndSortedProducts = computed(() => { // Giám sát sự thay đổi
        // Tìm kiếm ( lọc )
        let filteredProducts = products.value.filter(product =>
            product.name.toLowerCase().includes(keyword.value.toLowerCase())
        );
        if (sort.value == "asc") {
            filteredProducts.sort((a, b)=>a.price -b.price);
        }else {
            filteredProducts.sort((a, b)=>b.price -a.price);
        } 
        console.log(filteredProducts);
        return filteredProducts;
        
    });
</script>

<template>
    <main>
        <div class="container mb-4">
            <ul class="nav mb-3 align-items-center">
                <i class="bi bi-house fs-5 me-2"></i>
                <li class="nav-item me-2">
                    <small class="">Du lịch trong nước</small>
                </li>
            </ul>
        </div>
        <div class="container mb-5 mt-5 ">
            <div class="row">
                <div class="d-none d-sm-none d-md-block col-md-3 p-4 bg-body-tertiary">
                    <div class="mb-3">
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1">
                            <label class="form-check-label text-primary-emphasis fw-bold" for="flexRadioDefault1">
                                Tour nước ngoài
                            </label>
                        </div>
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked>
                            <label class="form-check-label text-primary-emphasis fw-bold" for="flexRadioDefault2">
                                Tour trong nước
                            </label>
                        </div>
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked>
                            <label class="form-check-label text-primary-emphasis fw-bold" for="flexRadioDefault2">
                                Tour cao cấp
                            </label>
                        </div>
                    </div>
                    <div class="mb-3 mt-4">
                        <h6 class="text-primary-emphasis fw-bold mb-2">Điểm đi</h6>
                        <select class="form-control w-100">
                            <option value="">Chọn điểm đi</option>
                            <option value="">Hà Nội</option>
                            <option value="">Thành Phố Hồ Chí Minh</option>
                        </select>
                    </div>
                    <div class="mb-4 mt-4">
                        <h6 class="text-primary-emphasis fw-bold mb-2">Điểm đến</h6>
                        <select class="form-control w-100">
                            <option value="">Chọn điểm đến</option>
                            <option value="">Huế</option>
                            <option value="">Đà Nẵng</option>
                            <option value="">Hội An</option>
                            <option value="">Quảng Bình</option>
                            <option value="">Tây Nguyên</option>
                            <option value="">Quảng Trị</option>
                            <option value="">Nghệ An</option>
                            <option value="">Hạ Long</option>
                            <option value="">Tây Bắc</option>
                            <option value="">Sapa</option>
                        </select>
                    </div>
                    <hr>
                    <div class="accordion mb-3" id="accordionExample">
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                    <h6 class="text-primary-emphasis fw-bold mb-2">Số ngày</h6>
                                </button>
                            </h2>
                            <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                <div class="accordion-body">
                                    <div class="row">      
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            1-3 ngày
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            4-7 ngày
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            8-14 ngày
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            Trên 14 ngày
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="accordion mb-3" id="accordionExample">
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="true" aria-controls="collapseTwo">
                                    <h6 class="text-primary-emphasis fw-bold mb-2">Số người</h6>
                                </button>
                            </h2>
                            <div id="collapseTwo" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                <div class="accordion-body">
                                    <div class="row">
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            1 người
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            2 người
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            3-5 người
                                        </button>
                                        <button class="col-md-6 btn btn-outline-secondary mb-2">
                                            5+ người
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-3 mt-3">
                        <h6 class="text-primary-emphasis fw-bold mb-2">Dòng tour</h6>
                        <select class="form-control w-100">
                            <option value="">Chọn dòng tour</option>
                            <option value="">Tiết kiệm</option>
                            <option value="">Tiêu chuẩn</option>
                            <option value="">Cao cấp</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <h6 class="text-primary-emphasis fw-bold mb-2">Ngân sách</h6>
                        <input type="range" class="form-range" min="0" max="10" id="customRange1">
                        <small>7triệu - 200triệu</small>
                    </div>
                    <div class="mb-3">
                        <h6 class="text-primary-emphasis fw-bold mb-2">Hiển thị những chuyến đi</h6>
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="checkbox" name="flexcheckboxDefault" id="flexcheckboxDefault1">
                            <label class="form-check-label text-primary-emphasis fw-bold" for="flexcheckboxDefault1">
                                khuyến mãi
                            </label>
                        </div>
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="checkbox" name="flexcheckboxDefault" id="flexcheckboxDefault2" checked>
                            <label class="form-check-label text-primary-emphasis fw-bold" for="flexRadioDefault2">
                                Còn chỗ
                            </label>
                        </div>
                    </div>
                </div>
               
                <div class="container col-md-9 col-lg-9">
                    <div class="row d-flex justify-content-between p-2 align-items-center">
                        <div class="col-md-8">
                            <h1 class="fw-bold text-primary-emphasis mb-4">Du lịch trong nước</h1>
                        </div>
                    </div>
                    
                    <div class="row d-flex justify-content-between">
                        <!-- Tìm kiếm -->
                        <div class="col-md-5">
                            <form class="d-flex" role="search">
                                <input class="form-control me-2" v-model="keyword" type="search" placeholder="Nhập sản phẩm cần tìm?" aria-label="Search">
                                <button class="btn btn-outline-success" type="submit">Tìm</button>
                            </form>
                        </div>
                        <!-- Sắp xếp -->
                        <div class="col-md-3">
                            <select v-model="sort" class="form-control" >
                                <option value="" disabled selected>Sắp xếp theo giá</option>
                                <option value="asc">Giá tăng dần</option>
                                <option value="desc">Giá giảm dần</option>
                            </select>
                        </div>
                    </div>
                    <div class="row mt-3">
                        <div class="col-6 col-sm-6 col-md-6 col-lg-4 position-relative align-items-center justify-content-center mb-3" v-for="product in filteredAndSortedProducts" :key="product.id">
                            <div class="position-relative">
                                <div class="ratio ratio-4x3">
                                    <img :src="product.image" class="img-fluid w-100 zoom-img">                            
                                </div>
                                <div class="position-absolute d-flex align-items-center justify-content-center bottom-0 start-0 text-danger mb-2 bg-success text-white p-2 w-40">
                                    <i class="bi bi-hand-thumbs-up"></i>
                                    <span class="ms-2 fw-bold">{{ product.standard }}</span>
                                </div>
                            </div>
                            <h6 class=""><small class="text-body-secondary">Thời lượng: {{ product.duration }}</small></h6>
                            <h5 class="fw-medium">{{ product.name }}</h5>
                            <div class="d-flex text-truncate" >
                                <i class="bi bi-ticket-perforated me-1"></i>
                                <span class="">Mã tour:</span>
                                <p class="fw-bold ms-2 m-0">{{ product.tour_code }}</p>
                            </div>
                            <div class="d-flex text-truncate" >
                                <i class="bi bi-geo-alt me-1"></i>
                                <span class="">Nơi khởi hành:</span>
                                <p class="fw-bold ms-2 m-0">{{ product.departure }}</p>
                            </div>
                            <div class="d-block">
                                <span class="me-2" >Ngày đi:</span>
                                <span class="badge text-bg-info me-2 mb-2" v-for="(date, index) in product.departure_dates" :key="index" > {{ date }} </span>
                            </div>
                            <div class="text-danger fw-bold"> {{ product.price.toLocaleString() }} <em>VNĐ</em></div>
                        </div>

                        <div class="container pt-5">
                            <h1 class="text-primary-emphasis d-flex align-items-center justify-content-center mb-4">Điểm Đến Yêu Thích</h1>
                            <div class="row">
                                <div class="col-6 col-md-3 mb-3 position-relative">
                                    <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/10/beautiful-shot-golden-gate-bridge_181624-3381.jpg" class="img-fluid w-100 h-100" alt="">
                                    <div class="position-absolute bottom-0 mb-3 text-white">
                                        <i class="bi bi-airplane-engines me-2 ms-3 fs-5"></i>
                                        <span class="fs-5"><strong>Châu Mỹ</strong></span>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3 mb-3 position-relative">
                                    <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/06/favorite2.jpg" class="img-fluid w-100" alt="">
                                    <div class="position-absolute bottom-0 mb-3 text-white">
                                        <i class="bi bi-airplane-engines me-2 ms-3 fs-5"></i>
                                        <span class="fs-5"><strong>Châu Úc</strong></span>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3 mb-3 position-relative">
                                    <img src="https://www.luavietours.com/wp/wp-content/uploads/2023/06/favorite3.jpg" class="img-fluid w-100 h-100" alt="">
                                    <div class="position-absolute bottom-0 mb-3 text-white">
                                        <i class="bi bi-airplane-engines me-2 ms-3 fs-5"></i>
                                        <span class="fs-5"><strong>Châu Âu</strong></span>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3 mb-3 position-relative">
                                    <img src="https://www.luavietours.com/wp/wp-content/uploads/2024/06/lau-dai-osaka-mua-thu.jpg" class="img-fluid w-100 h-100" alt="">
                                    <div class="position-absolute bottom-0 mb-3 text-white">
                                        <i class="bi bi-airplane-engines me-2 ms-3 fs-5"></i>
                                        <span class="fs-5"><strong>Nhật Bản</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>
