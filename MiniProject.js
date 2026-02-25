let names = ["Iphone 15", "Samsung S24", "Macbook M3", "Chuột Logitech", "Bàn phím cơ"];
let prices = [1200, 900, 2500, 80, 150];
let stocks = [10, 5, 3, 0, 15];
let isRunning = true;
while (isRunning) {
    let menu = `--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình
Nhập lựa chọn của bạn (1-7):`;
    let choice = prompt(menu);
    switch (choice) {
        case "1":
            const highValueProducts = names.filter((_, index) => prices[index] > 500);
            alert("Danh sách sản phẩm cao cấp:\n" + (highValueProducts.join(", ") || "Không có sản phẩm nào > 500"));
            break;
        case "2":
            const hasOutOfStock = stocks.some(stock => stock === 0);
            const isAllAbove100 = prices.every(price => price > 100);
            alert(`Trạng thái Logic:
- Có sản phẩm hết hàng: ${hasOutOfStock ? "Đúng (Có)" : "Sai (Không)"}
- Toàn bộ giá đảm bảo trên 100: ${isAllAbove100 ? "Đúng" : "Sai"}`);
            break;
        case "3":
            const totalValuation = prices.reduce((acc, currPrice, index) => {
                return acc + (currPrice * stocks[index]);
            }, 0);
            alert(`Tổng giá trị tài sản trong kho: ${totalValuation.toLocaleString()} USD`);
            break;
        case "4":
            prices = prices.map(price => price * 0.9);
            alert("Đã áp dụng giảm giá 10% cho toàn bộ sản phẩm!");
            break;
        case "5":
            let keyword = prompt("Nhập từ khóa tìm kiếm:").toLowerCase();
            let searchResult = "Kết quả tìm kiếm:\n";
            let found = false;
            names.forEach((name, index) => {
                if (name.toLowerCase().includes(keyword)) {
                    searchResult += `- ${name} | Giá: ${prices[index].toFixed(2)} | Kho: ${stocks[index]}\n`;
                    found = true;
                }
            });
            alert(found ? searchResult : "Không tìm thấy sản phẩm nào khớp với từ khóa.");
            break;
        case "6":
            const stockReport = names.map((name, index) => {
                const status = stocks[index] > 0 ? "Còn hàng" : "Hết hàng";
                return `${name} - ${status}`;
            });
            alert("Báo cáo trạng thái tồn kho:\n" + stockReport.join("\n"));
            break;
        case "7":
            alert("Đang đóng ứng dụng. Tạm biệt!");
            isRunning = false;
            break;
        default:
            alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
            break;
    }
}