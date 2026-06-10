function createCart() {
    // Private data: bên ngoài không truy cập trực tiếp được
    let items = [];
    let discount = {
        type: null,
        value: 0
    };

    function formatMoney(amount) {
        return amount.toLocaleString("vi-VN") + "đ";
    }

    function getSubTotal() {
        return items.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);
    }

    function getDiscountAmount() {
        const subTotal = getSubTotal();

        if (discount.type === "percent") {
            return subTotal * discount.value;
        }

        if (discount.type === "fixed") {
            return discount.value;
        }

        return 0;
    }

    return {
        // Thêm sản phẩm, nếu đã có thì tăng quantity
        addItem(product, quantity = 1) {
            const existingItem = items.find(item => item.id === product.id);

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                items.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: quantity
                });
            }
        },

        // Xóa sản phẩm theo id
        removeItem(productId) {
            items = items.filter(item => item.id !== productId);
        },

        // Cập nhật số lượng
        updateQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
                return;
            }

            const item = items.find(item => item.id === productId);

            if (item) {
                item.quantity = newQuantity;
            }
        },

        // Tính tổng tiền sau giảm giá
        getTotal() {
            const subTotal = getSubTotal();
            const discountAmount = getDiscountAmount();

            return Math.max(subTotal - discountAmount, 0);
        },

        // Áp dụng mã giảm giá
        applyDiscount(code) {
            if (code === "SALE10") {
                discount = {
                    type: "percent",
                    value: 0.1
                };
            } else if (code === "SALE20") {
                discount = {
                    type: "percent",
                    value: 0.2
                };
            } else if (code === "FREESHIP") {
                discount = {
                    type: "fixed",
                    value: 30000
                };
            } else {
                discount = {
                    type: null,
                    value: 0
                };

                console.log("Mã giảm giá không hợp lệ");
            }
        },

        // In giỏ hàng dạng bảng
        printCart() {
            console.log("=== CART ===");

            if (items.length === 0) {
                console.log("Giỏ hàng đang trống");
                return;
            }

            const tableData = items.map((item, index) => ({
                "#": index + 1,
                "Sản phẩm": item.name,
                "SL": item.quantity,
                "Đơn giá": formatMoney(item.price),
                "Tổng": formatMoney(item.price * item.quantity)
            }));

            console.table(tableData);

            const subTotal = getSubTotal();
            const discountAmount = getDiscountAmount();
            const total = this.getTotal();

            console.log("Tạm tính:", formatMoney(subTotal));

            if (discountAmount > 0) {
                console.log("Giảm giá:", formatMoney(discountAmount));
            }

            console.log("Tổng cộng:", formatMoney(total));
        },

        // Lấy tổng số sản phẩm
        getItemCount() {
            return items.reduce((total, item) => {
                return total + item.quantity;
            }, 0);
        },

        // Xóa toàn bộ giỏ
        clearCart() {
            items = [];
            discount = {
                type: null,
                value: 0
            };
        }
    };
}