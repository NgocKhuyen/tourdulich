<template>
    <main>
        <div class="container mb-4">
        <ul class="nav mb-3 align-items-center">
            <i class="bi bi-house fs-5 me-2"></i>
            <li class="nav-item me-2">
                <small class="">Liên hệ</small>
            </li>
        </ul>
    </div>

    <div class="container">
        <div class="row">
            <div class="col-md-5">
                <h1 class="fw-bold text-primary-emphasis mb-3 mt-4">Liên Hệ</h1>
                <p>Nếu bạn có bất kỳ yêu cầu hoặc thắc mắc nào, đừng ngần ngại, hãy liên hệ với chúng tôi.</p>
                <div class="mb-2">
                    <div class="">
                        <h4 class="fw-bold"><span class="text-danger">|</span> Văn Phòng Chính</h4>
                    </div>
                    <div class="p-2"> 
                        <div class="mb-2">
                            <i class="bi bi-geo-alt"></i>
                            <small>677 Trần Hưng Đạo, Phường 1, Quận 5, TP. HCM</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-telephone"></i>
                            <small>1900 6420</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-envelope"></i>
                            <small>info@luavietours.com</small>
                        </div>
                    </div>
                </div>
                <div class="mb-2">
                    <div class="">
                        <h4 class="fw-bold"><span class="text-danger">|</span> Văn Phòng Hà Nội</h4>
                    </div>
                    <div class="p-2"> 
                        <div class="mb-2">
                            <i class="bi bi-geo-alt"></i>
                            <small>Tầng 3, Toà nhà Dolphin Plaza, số 28 Trần Bình, Phường Mỹ Đình 2, Quận Nam Từ Liêm, TP. Hà Nội</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-telephone"></i>
                            <small>1900 6420</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-envelope"></i>
                            <small>info@luavietours.com</small>
                        </div>
                    </div>
                </div>
                <div class="mb-2">
                    <div class="">
                        <h4 class="fw-bold"><span class="text-danger">|</span> Chi Nhánh Cần Thơ</h4>
                    </div>
                    <div class="p-2"> 
                        <div class="mb-2">
                            <i class="bi bi-geo-alt"></i>
                            <small>Số 09 Cách Mạng Tháng Tám, Phường Thới Bình, Quận Ninh Kiều, TP. Cần Thơ</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-telephone"></i>
                            <small>1900 6420</small>
                        </div>
                        <div  class="mb-2">
                            <i class="bi bi-envelope"></i>
                            <small>mekong.bsm@luavietours.com</small>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-7">
                <div class="embed-responsive embed-responsive-16by9" style="height: 667px;">
                    <iframe 
                      class="embed-responsive-item w-100 h-100 img-fluid" 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9301.16933088598!2d106.67296956301738!3d10.757117630936738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f10dd8155b1%3A0x5c5208c7def9a688!2zQ8O0bmcgdHkgVE5ISCBEdSBM4buLY2ggTOG7rWEgVmnhu4d0!5e0!3m2!1svi!2s!4v1684728750200!5m2!1svi!2s"
                      loading="lazy">
                    </iframe>
                  </div>
            </div>
        </div>
    </div>
    <div class="container-fluid mt-5 mb-3">
        <div class="row">
            <div class="p-0 position-relative">
                <img src="https://www.luavietours.com/assets/img/lien-he/img_1.jpg" alt="" class="img-fluid w-100">
                <div class="container position-absolute top-100 start-50 translate-middle bg-white">
                    <div class="bg-white p-4 w-100">
                        <h2 class="text-primary-emphasis fw-bold text-center">Form Liên Hệ</h2>
                        <div class="row g-3 align-items-center justify-content-center mt-5">
                            <div class="col-md-2">
                                <label for="name" class="form-labe fw-bold">Họ tên<span class="text-danger fw-bold">*</span></label>
                            </div>
                            <div class="col-md-6">
                                <input type="text" id="name" class="form-control" placeholder="Nhập Họ và Tên">
                            </div>
                        </div>
                        <div class="row g-3 align-items-center justify-content-center mt-2">
                            <div class="col-md-2">
                                <label for="name" class="form-labe fw-bold">Địa chỉ<span class="text-danger fw-bold">*</span></label>
                            </div>
                            <div class="col-md-6">
                                <input type="text" id="name" class="form-control" placeholder="Nhập địa chỉ liên hệ">
                            </div>
                        </div>
                        <div class="row g-3 align-items-center justify-content-center mt-2">
                            <div class="col-md-2">
                                <label for="name" class="form-labe fw-bold">Số điện thoại<span class="text-danger fw-bold">*</span></label>
                            </div>
                            <div class="col-md-6">
                                <input type="text" id="name" class="form-control" placeholder="Nhập số điện thoại">
                            </div>
                        </div>
                        <div class="row g-3 align-items-center justify-content-center mt-2">
                            <div class="col-md-2">
                                <label for="name" class="form-labe fw-bold">Email<span class="text-danger fw-bold">*</span></label>
                            </div>
                            <div class="col-md-6">
                                <input type="text" id="name" class="form-control" placeholder="sample@gmail.com">
                            </div>
                        </div>
                        <div class="row g-3 align-items-top justify-content-center mt-2">
                            <div class="col-md-2">
                                <label for="name" class="form-labe fw-bold">Nội dung liên hệ<span class="text-danger fw-bold">*</span></label>
                            </div>
                            <div class="col-md-6">
                                <textarea type="text" id="name" class="form-control" rows="3"></textarea>
                            </div>
                        </div>
                        <div class="row justify-content-center p-3 mt-5">
                            <button class="btn btn-danger w-25">
                                Xác Nhận
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="p-5"></div>
    <div class="p-5"></div>
    <div class="p-5"></div>
    </main>
</template>