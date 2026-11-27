# LAB 1

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 1.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu cách thiết lập môi trường để phát triển ứng dụng React.

Tạo và chạy ứng dụng ReactJS đầu tiên.

Làm quen với JSX và cách render nội dung cơ bản.

Biết cách tích hợp Bootstrap vào dự án ReactJS.


## NỘI DUNG



### PHẦN I: Thiết lập môi trường phát triển



#### Bài 1 ( 2 điểm ): Cài đặt Nodejs


Vào trang: https://nodejs.org, Và tải bản nodejs mới nhất, sau đó cài đặt vào máy

- Kiểm tra version node hiện hành: Mở terminal-> nhập lệnh node -v

- Cài đặt extension “ES7+ React/Redux/React-Native snippets”


#### Bài 2 ( 2 điểm ):  Cài đặt và khởi tạo dự án ReactJS với Vite


Cài đặt vitejs và khởi tạo dự án

Bước 1: Mở terminal, chạy lệnh sau để tạo dự án React:

npm create vite@latest my-react-app -- --template react

Bước 2: Di chuyển vào thư mục dự án và cài đặt các gói cần thiết:

cd my-react-app

npm install

Bước 3: Chạy ứng dụng:

npm run dev

Bước 4:

Mở trình duyệt và truy cập địa chỉ:

http://localhost:5173

Tạo và mở file src/labs/lab-1/Bai2.jsx và chỉnh sửa nội dung để hiển thị lời chào:

function Bai2() {

return (

<div>

<h1>Hello, React!</h1>

<p>Chào mừng đến với ứng dụng React đầu tiên của bạn.</p>

</div>

);

}

export default Bai2;

Khai báo Bai2.jsx ngoài src/App.jsx

import Bai2 from "./Labs/Labs-1/Bai2";

function App() {

return (

<div>

<Bai2 />

</div>

);

}

export default App;

Chạy ứng dụng: npm run dev


### PHẦN II: Styling trong reactjs



#### Bài 3 ( 3 điểm ): Styling với CSS Module (3 điểm)


Yêu cầu:

Tạo giao diện gồm:

Tiêu đề “chào mừng đến với Lab styling”

Một đoạn văn sử dụng css Module để tạo kiểu dáng riêng biệt cho từng component”

Sử dụng css module để:

Định dạng tiêu đề : màu xanh, cỡ chữ 2em.

Định dạng đoạn văn: màu xám, cỡ chữ 1.2em và căn lề giữa.

Thực hiện:

Tạo file src/labs/lab-1/Bai3.jsx

import styles from "./Bai3.module.css";

function Bai3() {

return (

<div>

<h1 className={styles.title}>Chào mừng đến với Lab Styling</h1>

<p className={styles.description}>

Sử dụng CSS Module để tạo kiểu dáng riêng biệt cho từng component.

</p>

</div>

);

}

export default Bai3;

Tạo file CSS Module src/labs/Bai3.module.css:

.title {

color: blue;

font-size: 2em;

text-align: center;

}

.description {

color: gray;

font-size: 1.2em;

text-align: center;

}

Sử dụng Bai3.jsx trong App.jsx:

import Bai3 from "./Labs/Labs-1/Bai3";

function App() {

return (

<div>

<Bai3 />

</div>

);

}

export default App;


#### Bài 4 ( 3 điểm ): Styling với Bootstrap và React-Bootstrap (3 điểm)


Yêu cầu:

Tạo giao diện gồm:

Một tiêu đề "Bootstrap Styling".

Một danh sách card hiển thị thông tin sản phẩm (3 sản phẩm).

Sử dụng Bootstrap:

Sử dụng các component Container, Row, và Col để căn chỉnh.

Sử dụng component Card để hiển thị sản phẩm.

Tích hợp React-Bootstrap để tạo nút bấm "Xem chi tiết".

Thực hiện:

Tạo component src/labs/lab-1/Bai4.jsx với nội dung sau:

import { Button, Card, Row, Col, Container } from "react-bootstrap";

function Bai4() {

return (

<Container>

<Row className="justify-content-center">

<Col md={4} className="mb-4">

<Card>

<Card.Img variant="top" src="https://picsum.photos/id/1/300/300" />

<Card.Body>

<Card.Title>Sản phẩm 1</Card.Title>

<Card.Text>Đây là mô tả cho sản phẩm 1.</Card.Text>

<Card.Text>Giá: 100 VND</Card.Text>

<Button variant="primary">Xem chi tiết</Button>

</Card.Body>

</Card>

</Col>

<Col md={4} className="mb-4">

<Card>

<Card.Img variant="top" src="https://picsum.photos/id/2/300/300" />

<Card.Body>

<Card.Title>Sản phẩm 2</Card.Title>

<Card.Text>Đây là mô tả cho sản phẩm 2.</Card.Text>

<Card.Text>Giá: 200 VND</Card.Text>

<Button variant="primary">Xem chi tiết</Button>

</Card.Body>

</Card>

</Col>

<Col md={4} className="mb-4">

<Card>

<Card.Img variant="top" src="https://picsum.photos/id/3/300/300" />

<Card.Body>

<Card.Title>Sản phẩm 3</Card.Title>

<Card.Text>Đây là mô tả cho sản phẩm 3.</Card.Text>

<Card.Text>Giá: 300 VND</Card.Text>

<Button variant="primary">Xem chi tiết</Button>

</Card.Body>

</Card>

</Col>

</Row>

</Container>

);

}

export default Bai4;

Sử dụng Bai4.jsx trong src/App.jsx

import Bai4 from "./Labs/Labs-1/Bai4";

function App() {

return (

<div>

<Bai4 />

</div>

);

}

export default App;


#### Bài 5: Giảng viên cho thêm


** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---