export const metadata = { title: "Riêng tư và điều khoản | Nihongo" };

// Chỉ viết đúng những gì web đang làm; thêm tính năng thu thập dữ liệu thì phải sửa trang này.
export default function LegalPage() {
  return (
    <div className="legal">
      <h1>Chính sách riêng tư và điều khoản</h1>
      <p className="alert">Khung nội dung, chưa phải văn bản pháp lý. Cần người có chuyên môn pháp lý viết và duyệt trước khi ra mắt hoặc thu phí.</p>
      <nav className="chips" aria-label="Mục trên trang">
        <a className="chip" href="#rieng-tu">Chính sách riêng tư</a>
        <a className="chip" href="#dieu-khoan">Điều khoản sử dụng</a>
        <a className="chip" href="#jlpt">Tuyên bố về JLPT</a>
      </nav>
      <section className="panel" id="rieng-tu">
        <h2>Dữ liệu web đang lưu</h2>
        <p>Tiến độ học, tùy chọn và sơ đồ mindmap nằm trên trình duyệt của bạn (localStorage). Xóa dữ liệu trình duyệt thì mất.</p>
        <p>Khi đăng nhập, web đặt một cookie phiên. Hiện chỉ có đăng nhập thử bằng tài khoản mẫu, chưa nối Google.</p>
        <h2>Bản ghi âm luyện phát âm</h2>
        <p>Bản ghi chỉ nằm trong trang đang mở để bạn nghe lại, không gửi đi và không được lưu.</p>
      </section>
      <section className="panel" id="dieu-khoan">
        <h2>Điều khoản sử dụng</h2>
        <p>Chưa soạn. Nội dung học hiện là bản nháp, chưa được người biết tiếng Nhật duyệt. Web chưa thu phí.</p>
      </section>
      <section className="panel" id="jlpt">
        <h2>Tuyên bố về JLPT</h2>
        <p>Nội dung và đề luyện tập được tự biên soạn, không liên kết với JLPT hay đơn vị tổ chức kỳ thi.</p>
      </section>
    </div>
  );
}
