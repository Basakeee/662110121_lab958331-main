// เปิด Tooltip Bootstrap
document.addEventListener('DOMContentLoaded', function () {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// ปุ่ม Contact กดแล้วโหลดก่อนค่อยโชว์ข้อมูล
document.getElementById('contactBtn').addEventListener('click', function () {
    let btn = this;
    btn.disabled = true;
    btn.innerHTML = "Loading...";

    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = "View Contact";
        alert("ติดต่อได้ที่: chiradet_don@cmu.ac.th");
    }, 1500);
});
