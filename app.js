function getUserDashboard(user) {
    // Display name
    const displayName = user?.profile?.name || "Guest";
    
    // Display avatar
    const avatarImg = user?.profile.avatar || "default-avatar.png";

    // 3. Display admin button
    const adminPanel = user?.isLoggedIn === true ? (user?.role === "ADMIN" ? "--- OPEN ADMIN PANEL ---" : "No Access") : "Please Login";

    // Display status
    const statusColor = user?.status === "active" ? "green" : "gray"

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

// Kết quả kiểm thử sau khi sửa
// ------------------------------------------
// Welcome, Hoàng
// Avatar: my-pic.jpg
// Status Color: green
// Action: --- OPEN ADMIN PANEL ---
// ------------------------------------------
// ------------------------------------------
// Welcome, Guest
// Avatar: default-avatar.png
// Status Color: gray
// Action: Please Login
// ------------------------------------------