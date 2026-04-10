<template>
    <main>
        <div class="container mb-4">
            <ul class="nav mb-3 align-items-center">
                <i class="bi bi-house fs-5 me-2"></i>
                <li class="nav-item me-2">
                    <small class="">Đặt tour</small>
                </li>
            </ul>
        </div>
        <div class="container mb-3">
            <h1 class="fw-bold text-primary-emphasis mb-4">Tổng Quan Về Chuyến Đi</h1>
            <div class="row">
                <div class="col-md-7">
                    <div class="mb-3 me-2">
                        <h4 class="fw-bold mb-3 mt-3 ms-2">Thông Tin Liên Lạc</h4>
                        <div class="row p-3 ms-1 mb-3 bg-secondary-subtle">
                            <div class="col-md-6 mb-3">
                                <label for="" class="form-label fw-medium">Họ và tên</label>
                                <input type="text" class="form-control" placeholder="Nhập Họ Và Tên">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="" class="form-label fw-medium">Email</label>
                                <input type="text" class="form-control" placeholder="sample@example.com">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="" class="form-label fw-medium">Số điện thoại</label>
                                <input type="text" class="form-control" placeholder="Nhập Số điện thoại liên hệ">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="" class="form-label fw-medium">Địa chỉ</label>
                                <input type="text" class="form-control" placeholder="Nhập địa chỉ liên hệ">
                            </div>
                        </div>
                    </div>
                    <div class="mb-3 me-2">
                        <h4 class="fw-bold mb-3 mt-3 ms-2">Hành Khách</h4>
                        <div class="row ms-1 mb-3">
                            <div class="col-md-5 d-flex align-items-center justify-content-between border mb-3 p-2 me-5">
                                <div>
                                    <sp an class="fw-medium">Người lớn</sp>
                                </div>
                                <div class="d-flex align-items-center">
                                    <i class="bi bi-dash-square fs-3 me-3"></i>
                                    <input type="text" style="width: 50px;" class="form-control me-3 text-center" value="01">
                                    <i class="bi bi-plus-square fs-3"></i>
                                </div>
                            </div>
                            <div class="col-md-5 d-flex align-items-center justify-content-between border mb-3 p-2 me-5">
                                <div>
                                    <span class="fw-medium d-block">Trẻ em</span>
                                    <small>(Từ 5 đến dưới 10 tuổi)</small>
                                </div>
                                <div class="d-flex align-items-center">
                                    <i class="bi bi-dash-square fs-3 me-3"></i>
                                    <input type="text" style="width: 50px;" class="form-control me-3 text-center" value="0">
                                    <i class="bi bi-plus-square fs-3"></i>
                                </div>
                            </div>
                            <div class="col-md-5 d-flex align-items-center justify-content-between border mb-3 p-2 me-5">
                                <div>
                                    <span class="fw-medium d-block">Em bé</span>
                                    <small>(Dưới 6 tuổi)</small>
                                </div>
                                <div class="d-flex align-items-center">
                                    <i class="bi bi-dash-square fs-3 me-3"></i>
                                    <input type="text" style="width: 50px;" class="form-control me-3 text-center" value="0">
                                    <i class="bi bi-plus-square fs-3"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-3 me-2">
                        <h4 class="fw-bold mb-3 mt-3 ms-2">Thông Tin Khách Hàng</h4>
                        <strong class="ms-2">Quý khách có ghi chú lưu ý gì, hãy nói với chúng tôi!</strong>
                        <div class="row ms-1 mb-3 bg-secondary-subtle p-3 mt-2">
                            <div class="col-md-4 d-flex align-items-left justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Hút thuốc
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-center justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Phòng tầng cao  
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-right justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Trẻ em hiếu động
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-left justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Ăn chay
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-center justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Có người khuyết tật
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-right justify-content-between border mb-3 p-2">
                                <div class="form-check">
                                    <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                    <label class="form-check-label" for="flexCheckDefault">
                                        Phụ nữ có thai
                                    </label>
                                </div>
                            </div>
                            <div class="mb-3">
                                <textarea class="form-control" id="exampleFormControlTextarea1" rows="3" placeholder="Ghi chú thêm"></textarea>
                            </div>
                        </div>
                        <div class="row bg-secondary-subtle p-3 ms-1">
                            <small>Bằng cách nhấp chuột vào nút "ĐỒNG Ý" dưới đây, Khách hàng đồng ý rằng các Điều kiện điều khoản này sẽ được áp dụng. 
                                Vui lòng đọc kỹ Điều kiện điều khoản trước khi lựa chọn sử dụng dịch vụ của Lửa Việt Tours.
                            </small>
                            <div class="form-check d-flex justify-content-center mt-2">
                                <input class="form-check-input me-2" type="checkbox" value="" id="flexCheckDefault">
                                <label class="form-check-label" for="flexCheckDefault">
                                    <small>Tôi đã đọc và đồng ý với</small>
                                    <a href="">Điều khoản thanh toán</a>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="mb-3 me-2 mt-5">
                        <h4 class="fw-bold mb-3 mt-3 ms-2">Phương Thức Thanh Toán</h4>
                        <div class="row ms-1 mb-3 mt-3">
                            <div class="accordion accordion-flush" id="accordionFlushExample">
                                <div class="accordion-item">
                                    <h2 class="accordion-header"> 
                                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                                            Thanh toán tại văn phòng Lửa Việt
                                        </button>
                                    </h2>
                                    <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                                        <div class="accordion-body">
                                            <div class="row">
                                                <div class="col-md-6 ">
                                                    <small>Thanh toán trực tiếp tại</small>
                                                    <small class="d-block fw-bold">Văn phòng HCM</small>
                                                    <div>
                                                        <i class="bi bi-geo-alt"></i>
                                                        <small>677 Trần Hưng Đạo, Phường 1, Quận 5, TP. HCM</small>
                                                    </div>
                                                    <div class="">
                                                        <i class="bi bi-calendar-date"></i>
                                                        <small>Từ thứ hai - Sáng thứ 7</small>
                                                        <small class="d-block">(Sáng 8:00 - 11:30 - Chiều 13:30 - 17:30)</small>
                                                    </div>
                                                </div>
                                                <div class="col-md-6 ">
                                                    <small class="d-block fw-bold mt-4">Văn phòng Hà Nội</small>
                                                    <div>
                                                        <i class="bi bi-geo-alt"></i>
                                                        <small>Tầng 3, Toà nhà Dolphin Plaza, số 28 Trần Bình, Phường Mỹ Đình 2, Quận Nam Từ Liêm, TP. Hà Nội</small>
                                                    </div>
                                                    <div class="">
                                                        <i class="bi bi-calendar-date"></i>
                                                        <small>Từ thứ hai - Sáng thứ 7</small>
                                                        <small class="d-block">(Sáng 8:00 - 11:30 - Chiều 13:30 - 17:30)</small>
                                                    </div>
                                                </div>
                                                <div class="col-md-6 ">
                                                    <small class="d-block fw-bold mt-4">Văn phòng Cần Thơ</small>
                                                    <div>
                                                        <i class="bi bi-geo-alt"></i>
                                                        <small>ố 09 Cách Mạng Tháng Tám, Phường Thới Bình, Quận Ninh Kiều, TP. Cần Thơ</small>
                                                    </div>
                                                    <div class="">
                                                        <i class="bi bi-calendar-date"></i>
                                                        <small>Từ thứ hai - Sáng thứ 7</small>
                                                        <small class="d-block">(Sáng 8:00 - 11:30 - Chiều 13:30 - 17:30)</small>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion accordion-flush" id="accordionFlushExample">
                                <div class="accordion-item">
                                    <h2 class="accordion-header"> 
                                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                                            Thu tiền tại nhà
                                        </button>
                                    </h2>
                                </div>
                            </div>
                            <div class="accordion accordion-flush" id="accordionFlushExample">
                                <div class="accordion-item">
                                    <h2 class="accordion-header"> 
                                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                                            Chuyển khoản
                                        </button>
                                    </h2>
                                </div>
                            </div>
                            <div class="accordion accordion-flush" id="accordionFlushExample">
                                <div class="accordion-item">
                                    <h2 class="accordion-header"> 
                                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFour" aria-expanded="false" aria-controls="flush-collapseFour">
                                            Thanh toán online
                                        </button>
                                    </h2>
                                </div>
                            </div>
                        </div>  
                    </div>
                </div>
                <div class="col-md-4 me-3">
                    <div class="border shadow p-4">
                        <div class="">
                            <div class="d-flex text-truncate">
                                <i class="bi bi-ticket-perforated me-2"></i>
                                <span class="">Mã tour:</span>
                                <p class="fw-bold ms-2">CHAUAUT5652</p>
                            </div>
                            <h4 class="fw-medium mb-3 text-truncate">KHÁM PHÁ CÔN ĐẢO HUYỀN BÍ</h4>
                            <div>
                                <small>28-09-2024</small>
                                <i class="bi bi-arrow-right-short"></i>
                                <small>29-09-2024</small>
                            </div>
                        </div><hr>
                        <div class="">
                            <div class="mb-3 d-flex justify-content-between">
                                <small class="fw-medium">Người lớn:</small>
                                <span class="fw-bold fs-6">1x1.990.000 <em>VNĐ</em></span>
                            </div>
                            <div class="mb-3 d-flex justify-content-between">
                                <small class="fw-medium">Trẻ em:</small>
                                <span class="fw-bold fs-6">0 <em>VNĐ</em></span>
                            </div>
                            <div class="mb-3 d-flex justify-content-between">
                                <small class="fw-medium">Em bé:</small>
                                <span class="fw-bold fs-6">0 <em>VNĐ</em></span>
                            </div>
                            <div class="mb-3 d-flex justify-content-between">
                                <small class="fw-bold text-danger fs-6">Tổng cộng:</small>
                                <span class="fw-bold text-danger fs-6">1.990.000 <em>VNĐ</em></span>
                            </div>
                            <div class="">
                                <button class="btn btn-danger btn-lg w-100"> 
                                    ĐẶT NGAY
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div> 
    </main>
</template>