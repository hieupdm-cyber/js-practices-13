# 1. Nếu vế trái của && là số 0, kết quả trả về là 0. Tại sao?

Vì && sử dụng cơ chế short-circuit: 0 là giá trị falsy nên JavaScript dừng đánh giá và trả về chính giá trị 0, không kiểm tra vế phải.

# 2. Nested Ternary có phải lựa chọn tốt không? Khi nào nên dừng lại?

Không nên lạm dụng vì làm code khó đọc và bảo trì. Nên dừng khi có từ 2–3 tầng điều kiện lồng nhau hoặc logic trở nên khó hiểu; lúc đó nên dùng if...else hoặc tách thành function riêng.