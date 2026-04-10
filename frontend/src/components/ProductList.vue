<!-- Định nghĩa 1 component con có thể nhận dữ liệu truyền vào là title và products -->
<script setup lang="ts">
    import type { Product } from '../stores/Product';

    defineProps<{
        title: string,
        products: Product[],
    }>();
</script>

<template>
    <h1 class="text-primary-emphasis d-flex align-items-center justify-content-center mb-4"> {{ title }}</h1>
    <!-- <div class="row mb-3">
        <div class="col-md-3" v-for="product in products" :key="product.id">
            <div class="card md-4">
                <img :src="product.image" alt="" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title"> {{ product.name }} </h5>
                    <p class="card-text"> {{ product.price.toLocaleString() }} VNĐ</p>
                    <button class="btn btn-outline-primary">Xem chi tiết</button>
                </div>
            </div>
        </div>
    </div> -->

    <div class="row">
        <div class="col-6 col-sm-6 col-md-6 col-lg-3 position-relative align-items-center justify-content-center mb-3"  v-for="product in products" :key="product.id">
            <div class="position-relative">
                <div class="ratio ratio-4x3">
                    <img :src="product.image" alt="Châu Âu 9N8Đ" class="img-fluid w-100 zoom-img">                            
                </div>
                <div class="position-absolute bottom-0 start-0 text-danger bg-primary text-white p-2 w-40 d-flex align-items-center justify-content-center mb-2">
                    <i class="bi bi-star"></i>
                    <span class="ms-2 fw-bold"> {{ product.standard }}</span>
                </div>
            </div>
            
            <h6><small class="text-body-secondary">Thời lượng: {{ product.duration }}</small></h6>
            <h4 class="text-truncate">{{ product.name }}</h4>

            <div class="d-flex text-truncate">
                <i class="bi bi-ticket-perforated me-1"></i>
                <span class="">Mã tour: </span>
                <p class="fw-bold ms-2">{{ product.tour_code }}</p>
            </div>

            <div class="d-flex text-truncate">
                <i class="bi bi-geo-alt me-1"></i>
                <span class="">Nơi khởi hành:</span>
                <p class="fw-bold ms-2">{{ product.departure }}</p>
            </div>

            <div class="d-flex text-truncate">
                <i class="bi bi-airplane-engines me-1"></i>
                <span class="">Hãng bay:</span>
                <p class="fw-bold ms-2">{{ product.airline }}</p>
            </div>

            <div class="d-block text-truncate">
                <span class="me-2" >Ngày đi:</span>
                <span class="badge text-bg-info me-2 mb-2" v-for="(date, index) in product.departure_dates" :key="index" > {{ date }} </span>

                <!-- <span class="badge text-bg-info me-2 mb-2">09/10</span>
                <span class="badge text-bg-info me-2 mb-2">30/10</span>
                <span class="badge text-bg-info me-2 mb-2">15/11</span>
                <span class="badge text-bg-info me-2 mb-2">05/12</span>
                <span class="badge text-bg-info me-2">22/12</span> -->
            </div>

            <div class="text-danger fw-bold"><h4>{{ product.price.toLocaleString() }} <em>VNĐ</em></h4></div>
        </div>
    </div>

</template>