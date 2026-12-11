/**
 * HỆ THỐNG HIỂN THỊ THÔNG TIN NGƯỜI DÙNG (LEGACY CODE)
 * Cảnh báo: Đoạn mã này đang gây lỗi runtime khi dữ liệu người dùng thiếu sót.
 */
function getUserDashboard(user) {
    // 1. Xử lý hiển thị tên (Lỗi: Welcome, undefined)
    let displayName;
    if (user.profile != null) {
        if (user.profile.name != "") {
            displayName = user.profile.name;
        } else {
            displayName = "Guest";
        }
    } else {
        displayName = "Guest";
    }
    // 2. Xử lý hiển thị ảnh đại diện (Lỗi: Sập hệ thống nếu user.profile null)
    let avatarImg;
    if (user.profile.avatar != null) {
        avatarImg = user.profile.avatar;
    } else {
        avatarImg = "default-avatar.png";
    }
    // 3. Xử lý hiển thị nút quản trị (Rất rối rắm)
    let adminPanel = "";
    if (user.isLoggedIn == true) {
        if (user.role == "ADMIN") {
            adminPanel = "--- OPEN ADMIN PANEL ---";
        } else {
            adminPanel = "No Access";
        }
    } else {
        adminPanel = "Please Login";
    }
    // 4. Xử lý màu sắc hiển thị dựa trên trạng thái (Dùng if-else dài dòng)
    let statusColor;
    if (user.status == "active") {
        statusColor = "green";
    } else {
        statusColor = "gray";
    }
    console.log("------------------------------------------");
    console.log("Welcome, " + displayName);
    console.log("Avatar: " + avatarImg);
    console.log("Status Color: " + statusColor);
    console.log("Action: " + adminPanel);
    console.log("------------------------------------------");
}
// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
// Trường hợp 1: User đầy đủ thông tin (Chạy tốt)
const user1 = { isLoggedIn: true, role: "ADMIN", status: "active", profile: { name: "Hoàng", avatar: "my-pic.jpg" } };
getUserDashboard(user1);

// Trường hợp 2: Thiếu profile (Gây lỗi: Cannot read property 'avatar' of undefined)
const user2 = { isLoggedIn: true, role: "USER", status: "inactive" }; 
// getUserDashboard(user2); // Bỏ comment để thấy lỗi sập hệ thống

// Trường hợp 3: Tên là chuỗi rỗng hoặc status bị thiếu
const user3 = { isLoggedIn: false, role: "USER", profile: { name: "", avatar: null } };
getUserDashboard(user3);